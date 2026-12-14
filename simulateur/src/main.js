import './styles.css'
import { calculateSimulation } from './fiscal.js'
import { calculateProjectSimulation } from './project.js'
import { renderProjectResults } from './project-view.js'
import { documentationUrl, escapeHtml, formatEuros, formatPercent } from './format.js'
import { readSharedScenario, writeSharedScenario } from './share.js'
import {
  createDefaultState,
  createEmployee,
  deleteSavedScenario,
  loadSavedScenario,
  normalizeState,
  saveScenario,
} from './state.js'

const initialAnchor = window.location.hash && !window.location.hash.startsWith('#scenario=')
  ? window.location.hash.slice(1)
  : ''
let state = createDefaultState()
let activeModel = new URLSearchParams(window.location.search).get('vue') === 'projet' ? 'project' : 'current'
let renderFrame = null
let toastTimer = null

const companyForm = document.querySelector('#scenario-form')
const employeeList = document.querySelector('#employee-list')
const importFile = document.querySelector('#import-file')

function inputValue(input) {
  if (input.type === 'checkbox') return input.checked
  if (input.type === 'number') return Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : 0
  if (input.tagName === 'SELECT') return Number.isFinite(Number(input.value)) ? Number(input.value) : input.value
  return input.value
}

function showToast(message, error = false) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  toast.classList.toggle('toast-error', error)
  toast.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500)
}

async function copyShareLink() {
  try {
    writeSharedScenario(state)
    await navigator.clipboard.writeText(window.location.href)
    showToast('Lien copié. Il contient les montants de ce scénario.')
  } catch {
    const field = document.createElement('textarea')
    field.value = window.location.href
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.append(field)
    let copied = false
    try {
      field.select()
      copied = document.execCommand('copy')
    } catch {
      copied = false
    } finally {
      field.remove()
    }
    if (copied) showToast('Lien copié. Il contient les montants de ce scénario.')
    else showToast('Copiez l’adresse affichée dans la barre du navigateur.', true)
  }
}

function fillCompanyForm() {
  document.querySelectorAll('[data-company]').forEach((input) => {
    const value = state.company[input.dataset.company]
    if (input.type === 'checkbox') input.checked = value
    else input.value = value
  })
  document.querySelector('#company-cfeBase').disabled = state.company.cfeExempt
  document.querySelector('#company-cfeRate').disabled = state.company.cfeExempt
}

function fillProjectForm() {
  document.querySelectorAll('[data-project]').forEach((input) => {
    const value = state.project[input.dataset.project]
    if (input.type === 'checkbox') input.checked = value
    else input.value = value
  })
  document.querySelector('#project-localIsRate').disabled = !state.project.localIsEnabled
}

function renderModel() {
  const isProject = activeModel === 'project'
  document.body.dataset.model = activeModel
  document.querySelectorAll('[data-action="set-model"]').forEach((button) => {
    const selected = button.dataset.model === activeModel
    button.classList.toggle('is-active', selected)
    button.setAttribute('aria-pressed', String(selected))
  })
  document.querySelector('#model-eyebrow').textContent = isProject
    ? 'Simulateur TPE/PME · Avec le projet'
    : 'Simulateur TPE/PME · France 2026'
  document.querySelector('#hero-title').innerHTML = isProject
    ? 'Et avec<br /><span>le projet&nbsp;?</span>'
    : 'Où va vraiment<br /><span>votre argent&nbsp;?</span>'
  document.querySelector('#hero-description').textContent = isProject
    ? 'Visualisez la bascule vers la CSG unique, la revalorisation du brut et la fiscalité du projet, sans mélanger ces résultats avec le droit actuel.'
    : 'Du chiffre d’affaires au résultat, visualisez ce qui revient à vos salariés, à la protection sociale, à l’État et aux collectivités.'
  document.querySelector('#hero-note').innerHTML = isProject
    ? '<strong>Une maquette, pas une promesse de paie.</strong> Les hypothèses sont réglables et les éléments non définis restent explicitement exclus.'
    : '<strong>Un chiffre honnête, pas un total trompeur.</strong> Les dépenses de l’entreprise sont distinguées des sommes simplement collectées pour les salariés et les clients.'
  document.querySelector('#project-banner').hidden = !isProject
  document.querySelector('#project-inputs').hidden = !isProject
  document.querySelector('#current-method').hidden = isProject
  document.querySelector('#project-method').hidden = !isProject
  document.title = isProject
    ? 'Avec le projet — Simulateur TPE/PME'
    : 'Où va mon argent ? — Simulateur TPE/PME'
  fillProjectForm()
}

function employeeEditor(employee, index) {
  const id = escapeHtml(employee.id)
  const label = escapeHtml(employee.label)
  const letter = String.fromCharCode(65 + index % 26)
  return `
    <article class="employee-editor" data-employee-id="${id}">
      <div class="employee-editor-heading">
        <span class="employee-letter" aria-hidden="true">${letter}</span>
        <input class="employee-name" data-employee-field="label" value="${label}" aria-label="Nom ou étiquette du salarié ${index + 1}" maxlength="80" />
        <div class="employee-editor-actions">
          <button type="button" class="icon-button" data-action="duplicate-employee" title="Dupliquer ce salarié" aria-label="Dupliquer ${label}">Dupliquer</button>
          <button type="button" class="icon-button icon-delete" data-action="delete-employee" title="Supprimer ce salarié" aria-label="Supprimer ${label}">Supprimer</button>
        </div>
      </div>
      <div class="employee-fields">
        <div class="field">
          <label for="employee-gross-${index}">Brut mensuel</label>
          <div class="input-unit"><input id="employee-gross-${index}" data-employee-field="grossMonthly" type="number" min="0" step="50" inputmode="decimal" value="${employee.grossMonthly}" /><span>€</span></div>
        </div>
        <div class="field">
          <label for="employee-months-${index}">Mois employés</label>
          <div class="input-unit"><input id="employee-months-${index}" data-employee-field="months" type="number" min="0" max="12" step="1" inputmode="numeric" value="${employee.months}" /><span>mois</span></div>
        </div>
        <div class="field">
          <label for="employee-pas-${index}">Prélèvement à la source</label>
          <div class="input-unit"><input id="employee-pas-${index}" data-employee-field="pasRate" type="number" min="0" max="100" step="0.1" inputmode="decimal" value="${employee.pasRate}" /><span>%</span></div>
        </div>
        <div class="field">
          <label for="employee-other-${index}">Autres frais / mois</label>
          <div class="input-unit"><input id="employee-other-${index}" data-employee-field="otherMonthlyCost" type="number" min="0" step="50" inputmode="decimal" value="${employee.otherMonthlyCost}" /><span>€</span></div>
        </div>
        <label class="compact-check"><input data-employee-field="cadre" type="checkbox" ${employee.cadre ? 'checked' : ''} /> Statut cadre</label>
        <label class="compact-check"><input data-employee-field="partTime" type="checkbox" ${employee.partTime ? 'checked' : ''} /> Temps partiel</label>
        <div class="field part-time-field ${employee.partTime ? '' : 'hidden'}">
          <label for="employee-hours-${index}">Heures / semaine</label>
          <div class="input-unit"><input id="employee-hours-${index}" data-employee-field="hoursPerWeek" type="number" min="1" max="35" step="0.5" inputmode="decimal" value="${employee.hoursPerWeek}" /><span>h</span></div>
        </div>
      </div>
    </article>`
}

function renderEmployees() {
  employeeList.innerHTML = state.employees.length
    ? state.employees.map(employeeEditor).join('')
    : '<p class="empty-editor">Aucun salarié. Ajoutez une personne pour calculer le coût du travail.</p>'
}

function metricCard(label, value, detail, className = '') {
  return `<article class="metric-card ${className}"><p>${label}</p><strong>${formatEuros(value)}</strong><small>${detail}</small></article>`
}

function renderSummary(result) {
  const revenue = state.company.revenue
  const ratio = revenue > 0 ? result.totalRemitted / revenue * 100 : 0
  const payrollRatio = result.payroll.employerCostAnnual > 0
    ? (result.payroll.employeeContributionsAnnual + result.payroll.employerContributionsAnnual + result.payroll.salaryTaxAnnual) / result.payroll.employerCostAnnual * 100
    : 0
  document.querySelector('#summary-results').innerHTML = `
    <section class="summary-section" aria-labelledby="summary-title">
      <div class="summary-grid">
        <article class="primary-metric">
          <p class="metric-eyebrow">Le point de vue du patron</p>
          <h2 id="summary-title">Total reversé aux organismes<br />publics et sociaux</h2>
          <strong class="primary-value">${formatEuros(result.totalRemitted)}</strong>
          <p class="primary-ratio">${formatPercent(ratio)} du chiffre d’affaires HT</p>
          <div class="primary-split">
            <div><span>Reversements propres</span><strong>${formatEuros(result.directOwnRemittances)}</strong></div>
            <div><span>Collecté pour des tiers</span><strong>${formatEuros(result.thirdPartyRemittances)}</strong></div>
          </div>
          <a class="primary-link" href="#methodologie">Comprendre ce total <span aria-hidden="true">→</span></a>
        </article>
        <div class="metric-grid">
          ${metricCard('Net versé aux salariés', result.payroll.netAfterTaxAnnual, `${formatEuros(result.payroll.netBeforeTaxAnnual)} avant impôt`, 'metric-green')}
          ${metricCard('Charges & impôts propres', result.ownPublicCosts, 'Y compris la TVA non récupérable', 'metric-orange')}
          ${metricCard('Reste dans la société', result.afterTaxResult, 'Résultat comptable après IS', result.afterTaxResult >= 0 ? 'metric-blue' : 'metric-red')}
          ${metricCard('Coût total de l’équipe', result.payroll.employerCostAnnual, `${formatPercent(payrollRatio)} de cotisations et taxe sur salaires`, 'metric-neutral')}
        </div>
      </div>
      ${result.warnings.length ? `<div class="warning-list">${result.warnings.map((warning) => `<p>${escapeHtml(warning)}</p>`).join('')}</div>` : ''}
    </section>`
}

function renderDistribution(result) {
  const revenue = state.company.revenue
  const positiveRows = result.cashDistribution.filter((row) => row.amount > 0.005)
  const positiveTotal = positiveRows.reduce((sum, row) => sum + row.amount, 0)
  const publicRows = result.publicRows.filter((row) => Math.abs(row.amount) >= 0.005)
  document.querySelector('#distribution-results').innerHTML = `
    <section class="result-section" aria-labelledby="distribution-title">
      <div class="result-heading">
        <div><p class="section-kicker">La cascade annuelle</p><h2 id="distribution-title">La répartition de votre chiffre d’affaires</h2></div>
        <span class="heading-total">${formatEuros(revenue)} <small>HT</small></span>
      </div>
      <div class="distribution-bar" role="img" aria-label="Répartition du chiffre d’affaires : ${positiveRows.map((row) => `${row.label} ${formatEuros(row.amount)}`).join(', ')}">
        ${positiveRows.map((row) => `<span style="width:${positiveTotal > 0 ? row.amount / positiveTotal * 100 : 0}%;background:${row.color}" title="${row.label} : ${formatEuros(row.amount)}"></span>`).join('')}
      </div>
      <div class="distribution-list">
        ${result.cashDistribution.filter((row) => Math.abs(row.amount) >= 0.005).map((row) => `
          <div class="distribution-row">
            <span class="distribution-label"><i style="background:${row.color}"></i>${row.label}</span>
            <strong class="${row.amount < 0 ? 'negative' : ''}">${formatEuros(row.amount)}</strong>
            <span class="distribution-percent">${revenue > 0 ? formatPercent(row.amount / revenue * 100) : '—'}</span>
          </div>`).join('')}
      </div>
      <details class="public-details">
        <summary><span>Détail des reversements publics et sociaux</span><strong>${formatEuros(result.totalRemitted)}</strong></summary>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Poste</th><th>Bénéficiaire</th><th>Nature</th><th class="numeric">Annuel</th></tr></thead>
            <tbody>${publicRows.map((row) => `<tr><td>${row.label}</td><td>${row.recipient}</td><td><span class="kind-badge kind-${row.kind}">${row.kind === 'own' ? 'Charge propre' : 'Pour des tiers'}</span></td><td class="numeric">${formatEuros(row.amount)}</td></tr>`).join('')}</tbody>
            <tfoot><tr><td colspan="3">Total reversé</td><td class="numeric">${formatEuros(result.totalRemitted)}</td></tr></tfoot>
          </table>
        </div>
      </details>
    </section>`
}

function employeeResult(employee) {
  const costRows = [
    { label: 'Net salarié', amount: employee.netAfterTaxAnnual, color: '#1c7768' },
    { label: 'Prélèvement à la source', amount: employee.pasAnnual, color: '#F1D13F' },
    { label: 'Cotisations salariales', amount: employee.employeeContributionsAnnual, color: '#f7b7c4' },
    { label: 'Cotisations patronales', amount: employee.employerContributionsAnnual, color: '#e83f13' },
    { label: 'Taxe sur les salaires', amount: employee.salaryTaxAnnual, color: '#3c3cef' },
    { label: 'Frais annexes', amount: employee.otherCostsAnnual, color: '#48bef9' },
  ]
  const monthlyCost = employee.months > 0 ? employee.employerCostAnnual / employee.months : 0
  const socialRatio = employee.employerCostAnnual > 0
    ? (employee.employeeContributionsAnnual + employee.employerContributionsAnnual + employee.salaryTaxAnnual) / employee.employerCostAnnual * 100
    : 0
  return `
    <article class="employee-result">
      <div class="employee-result-heading">
        <div><span class="employee-result-tag">${employee.cadre ? 'Cadre' : 'Non-cadre'}${employee.partTime ? ' · Temps partiel' : ''}</span><h3>${escapeHtml(employee.label)}</h3><p>${formatEuros(employee.grossMonthly)} brut / mois · ${employee.months} mois</p></div>
        <div class="employee-cost"><span>Coût annuel employeur</span><strong>${formatEuros(employee.employerCostAnnual)}</strong><small>soit ${formatEuros(monthlyCost)} / mois employé</small></div>
      </div>
      <div class="employee-cost-bar" role="img" aria-label="Coût de ${escapeHtml(employee.label)} : ${costRows.map((row) => `${row.label} ${formatEuros(row.amount)}`).join(', ')}">
        ${costRows.filter((row) => row.amount > 0.005).map((row) => `<span style="width:${employee.employerCostAnnual > 0 ? row.amount / employee.employerCostAnnual * 100 : 0}%;background:${row.color}" title="${row.label} : ${formatEuros(row.amount)}"></span>`).join('')}
      </div>
      <div class="employee-stat-grid">
        <div><span>Net avant impôt</span><strong>${formatEuros(employee.netBeforeTaxAnnual)}</strong></div>
        <div><span>Net après impôt</span><strong>${formatEuros(employee.netAfterTaxAnnual)}</strong></div>
        <div><span>Cotisations salariales</span><strong>${formatEuros(employee.employeeContributionsAnnual)}</strong></div>
        <div><span>Cotisations patronales</span><strong>${formatEuros(employee.employerContributionsAnnual)}</strong></div>
        <div><span>Dont RGDU</span><strong class="relief">− ${formatEuros(employee.rgduAnnual)}</strong></div>
        <div><span>Part cotisations / coût</span><strong>${formatPercent(socialRatio)}</strong></div>
      </div>
      <details class="contribution-details">
        <summary>Voir le détail des cotisations <span>${employee.details.length} lignes</span></summary>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Cotisation</th><th>Famille</th><th>Part</th><th class="numeric">Annuel</th><th>Source</th></tr></thead>
            <tbody>${employee.details.map((detail) => `<tr><td>${detail.label}</td><td>${detail.category}</td><td>${detail.party === 'employer' ? 'Employeur' : 'Salarié'}</td><td class="numeric ${detail.annual < 0 ? 'negative' : ''}">${formatEuros(detail.annual)}</td><td><a class="source-link" href="${documentationUrl(detail.rule)}" target="_blank" rel="noreferrer" aria-label="Documentation pour ${detail.label}">Règle</a></td></tr>`).join('')}</tbody>
          </table>
        </div>
      </details>
    </article>`
}

function renderPayroll(result) {
  document.querySelector('#payroll-results').innerHTML = `
    <section class="result-section" id="salaries" aria-labelledby="payroll-title">
      <div class="result-heading">
        <div><p class="section-kicker">Brut, net, cotisations</p><h2 id="payroll-title">Le coût du travail, salarié par salarié</h2></div>
        <span class="heading-total">${formatEuros(result.payroll.employerCostAnnual)}<small>coût total équipe</small></span>
      </div>
      <div class="employee-results">
        ${result.payroll.employees.length ? result.payroll.employees.map(employeeResult).join('') : '<p class="empty-result">Ajoutez un salarié dans le panneau de gauche pour afficher sa décomposition.</p>'}
      </div>
    </section>`
}

function resultRow(label, amount, className = '') {
  return `<div class="accounting-row ${className}"><span>${label}</span><strong>${formatEuros(amount)}</strong></div>`
}

function renderFiscal(result) {
  const company = state.company
  document.querySelector('#fiscal-results').innerHTML = `
    <section class="result-section" id="fiscalite" aria-labelledby="fiscal-title">
      <div class="result-heading"><div><p class="section-kicker">Société à l’IS</p><h2 id="fiscal-title">Impôts, taxes et TVA</h2></div></div>
      <div class="fiscal-grid">
        <article class="fiscal-card">
          <h3>Compte de résultat simplifié</h3>
          ${resultRow('Chiffre d’affaires HT', company.revenue, 'accounting-positive')}
          ${resultRow('Achats et TVA non récupérable', -(company.purchases + result.vat.nonDeductible))}
          ${resultRow('Autres charges déductibles', -company.otherExpenses)}
          ${resultRow('Coût total de l’équipe', -result.payroll.employerCostAnnual)}
          ${resultRow('CFE et taxes annexes', -result.cfe.total)}
          ${resultRow('CVAE', -result.cvae.amount)}
          ${resultRow('Autres impôts et taxes', -company.otherTaxes)}
          ${resultRow('Résultat comptable avant IS', result.accountingBeforeTax, 'accounting-subtotal')}
          ${resultRow('Réintégrations fiscales', company.fiscalReintegrations)}
          ${resultRow('Bénéfice retenu pour l’IS', result.taxableProfit)}
          ${resultRow(`IS${result.reducedRateEligible ? ' · taux PME' : ' · taux normal'}`, -result.corporateTax)}
          ${resultRow('Résultat après IS', result.afterTaxResult, 'accounting-total')}
          <p class="card-note">Le résultat après IS reste dans la société. Il ne représente pas le revenu net du dirigeant.</p>
        </article>
        <div class="fiscal-side">
          <article class="fiscal-card">
            <h3>TVA</h3>
            ${resultRow('TVA collectée sur les ventes', result.vat.collected)}
            ${resultRow('TVA sur les achats', result.vat.purchases)}
            ${resultRow('TVA récupérable', -result.vat.deductible)}
            ${resultRow(result.vat.credit > 0 ? 'Crédit de TVA estimé' : 'TVA nette à reverser', result.vat.credit > 0 ? result.vat.credit : result.vat.toPay, 'accounting-subtotal')}
            ${result.vat.nonDeductible > 0 ? resultRow('TVA non récupérable intégrée aux charges', result.vat.nonDeductible) : ''}
            <p class="card-note">La TVA collectée est payée par les clients. Elle n’est pas additionnée à l’IS dans le coût de l’entreprise.</p>
          </article>
          <article class="fiscal-card">
            <h3>Taxes nationales et locales</h3>
            ${resultRow('CFE principale', result.cfe.principal)}
            ${resultRow('Taxe additionnelle CFE', result.cfe.additional)}
            ${resultRow('Frais de gestion CFE', result.cfe.management)}
            ${resultRow('Total CFE', result.cfe.total, 'accounting-subtotal')}
            ${resultRow(`CVAE · taux ${formatPercent(result.cvae.rate, 2)}`, result.cvae.amount)}
            ${resultRow('Taxe sur salaires avant franchise / décote', result.payroll.salaryTaxBeforeDecote)}
            ${resultRow('Taxe sur salaires retenue', result.payroll.salaryTaxAnnual, 'accounting-subtotal')}
            ${resultRow('Prélèvement à la source des salariés', result.payroll.pasAnnual)}
          </article>
        </div>
      </div>
    </section>`
}

function renderResults() {
  try {
    writeSharedScenario(state)
  } catch (error) {
    console.error(error)
  }
  try {
    if (activeModel === 'project') {
      renderProjectResults(calculateProjectSimulation(state), state)
      return
    }
    const result = calculateSimulation(state)
    renderSummary(result)
    renderDistribution(result)
    renderPayroll(result)
    renderFiscal(result)
  } catch (error) {
    console.error(error)
    document.querySelector('#summary-results').innerHTML = `<div class="calculation-error" role="alert"><strong>Le calcul n’a pas pu aboutir.</strong><p>Vérifiez les valeurs saisies. ${escapeHtml(error.message)}</p></div>`
    document.querySelector('#distribution-results').innerHTML = ''
    document.querySelector('#payroll-results').innerHTML = ''
    document.querySelector('#fiscal-results').innerHTML = ''
  }
}

function scheduleResults() {
  cancelAnimationFrame(renderFrame)
  renderFrame = requestAnimationFrame(renderResults)
}

function renderAll() {
  fillCompanyForm()
  renderEmployees()
  renderModel()
  renderResults()
}

function uniqueEmployeeId() {
  let id
  do {
    id = createEmployee().id
  } while (state.employees.some((employee) => employee.id === id))
  return id
}

companyForm.addEventListener('input', (event) => {
  const input = event.target
  if (input.dataset.company) {
    state.company[input.dataset.company] = inputValue(input)
    if (input.dataset.company === 'cfeExempt') fillCompanyForm()
    scheduleResults()
    return
  }
  if (input.dataset.project) {
    state.project[input.dataset.project] = inputValue(input)
    if (input.dataset.project === 'localIsEnabled') fillProjectForm()
    scheduleResults()
    return
  }
  if (input.dataset.employeeField) {
    const editor = input.closest('[data-employee-id]')
    const employee = state.employees.find((item) => item.id === editor?.dataset.employeeId)
    if (!employee) return
    employee[input.dataset.employeeField] = inputValue(input)
    if (input.dataset.employeeField === 'partTime') {
      editor.querySelector('.part-time-field').classList.toggle('hidden', !employee.partTime)
    }
    scheduleResults()
  }
})

companyForm.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]')
  if (!button) return
  const editor = button.closest('[data-employee-id]')
  const employee = state.employees.find((item) => item.id === editor?.dataset.employeeId)

  if (button.dataset.action === 'add-employee') {
    const id = uniqueEmployeeId()
    const index = state.employees.length + 1
    state.employees.push(createEmployee({ id, label: `Salarié ${String.fromCharCode(64 + Math.min(index, 26))}` }))
    renderEmployees()
    renderResults()
    employeeList.lastElementChild?.querySelector('.employee-name')?.focus()
  }
  if (button.dataset.action === 'duplicate-employee' && employee) {
    const copy = {
      ...employee,
      id: uniqueEmployeeId(),
      label: `${employee.label} — copie`.slice(0, 80),
    }
    state.employees.push(copy)
    renderEmployees()
    renderResults()
  }
  if (button.dataset.action === 'delete-employee' && employee) {
    state.employees = state.employees.filter((item) => item.id !== employee.id)
    renderEmployees()
    renderResults()
  }
})

document.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]')
  if (!button) return
  const action = button.dataset.action

  if (action === 'set-model') {
    activeModel = button.dataset.model === 'project' ? 'project' : 'current'
    const url = new URL(window.location.href)
    if (activeModel === 'project') url.searchParams.set('vue', 'projet')
    else url.searchParams.delete('vue')
    window.history.replaceState({}, '', url)
    renderModel()
    renderResults()
  }
  if (action === 'share') await copyShareLink()
  if (action === 'print') window.print()
  if (action === 'save') {
    try {
      saveScenario(state)
      showToast('Scénario sauvegardé sur cet appareil.')
    } catch {
      showToast('La sauvegarde locale est indisponible dans ce navigateur.', true)
    }
  }
  if (action === 'load') {
    try {
      const saved = loadSavedScenario()
      if (!saved) showToast('Aucune sauvegarde locale trouvée.', true)
      else {
        state = saved
        renderAll()
        showToast('Sauvegarde locale restaurée.')
      }
    } catch {
      showToast('La sauvegarde locale est illisible.', true)
    }
  }
  if (action === 'export') {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'scenario-pme-2026.json'
    link.click()
    URL.revokeObjectURL(url)
    showToast('Scénario exporté en JSON.')
  }
  if (action === 'import') importFile.click()
  if (action === 'reset') {
    const confirmed = window.confirm('Remplacer le scénario actuel par l’exemple de départ ? Votre éventuelle sauvegarde locale sera conservée.')
    if (confirmed) {
      state = createDefaultState()
      renderAll()
      showToast('Exemple de départ restauré.')
    }
  }
})

importFile.addEventListener('change', async () => {
  const file = importFile.files?.[0]
  if (!file) return
  try {
    state = normalizeState(JSON.parse(await file.text()))
    renderAll()
    showToast('Scénario importé.')
  } catch {
    showToast('Ce fichier ne contient pas un scénario JSON valide.', true)
  } finally {
    importFile.value = ''
  }
})

document.querySelectorAll('.input-section').forEach((section) => {
  section.addEventListener('toggle', () => {
    if (!section.open) section.open = true
  })
})

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]')
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const id = link.getAttribute('href').slice(1)
  event.preventDefault()
  if (!id) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const target = document.getElementById(id)
  if (!target) return
  if (link.classList.contains('skip-link')) {
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
  target.scrollIntoView({ behavior: 'smooth' })
})

let shared = null
try {
  shared = readSharedScenario()
} catch {
  showToast('Le scénario contenu dans ce lien est illisible. La sauvegarde locale va être utilisée.', true)
}
if (shared) state = shared
else {
  try {
    const saved = loadSavedScenario()
    if (saved) state = saved
  } catch {
    deleteSavedScenario()
  }
}
renderAll()
if (initialAnchor) document.getElementById(initialAnchor)?.scrollIntoView()

window.addEventListener('hashchange', () => {
  try {
    const sharedFromUrl = readSharedScenario()
    if (!sharedFromUrl) return
    state = sharedFromUrl
    renderAll()
    showToast('Scénario du lien chargé.')
  } catch {
    showToast('Le scénario contenu dans ce lien est illisible.', true)
  }
})

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  })
}
