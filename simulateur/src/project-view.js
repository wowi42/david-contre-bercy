import { escapeHtml, formatEuros, formatPercent } from './format.js'

function formatDelta(value) {
  if (!Number.isFinite(value) || Math.abs(value) < 0.5) return '0 €'
  return `${value > 0 ? '+' : '−'} ${formatEuros(Math.abs(value))}`
}

function deltaText(value, period = 'an') {
  return `${formatDelta(value)} / ${period} vs actuel`
}

function metricCard(label, value, detail, className = '', difference = null) {
  return `<article class="metric-card ${className}"><p>${label}</p><strong>${formatEuros(value)}</strong><small>${detail}</small>${difference === null ? '' : `<span class="metric-delta">${deltaText(difference)}</span>`}</article>`
}

function resultRow(label, amount, className = '', difference = null) {
  return `<div class="accounting-row ${className}"><span>${label}${difference === null ? '' : `<small class="accounting-delta">${deltaText(difference)}</small>`}</span><strong>${formatEuros(amount)}</strong></div>`
}

function currentContributionAnnual(current, category, party) {
  return current.details
    .filter((detail) => detail.category === category && detail.party === party)
    .reduce((total, detail) => total + detail.annual, 0)
}

function renderSummary(result, state) {
  const current = result.current
  const revenue = state.company.revenue
  const ratio = revenue > 0 ? result.totalRemitted / revenue * 100 : 0
  const payrollRatio = result.payroll.employerCostAnnual > 0
    ? (result.payroll.employeeContributionsAnnual + result.payroll.csgAnnual + result.payroll.employerContributionsAnnual + result.payroll.salaryTaxAnnual) / result.payroll.employerCostAnnual * 100
    : 0
  const resultLabel = result.settings.localIsEnabled ? 'Reste dans la société' : 'Résultat avant IS local'
  const resultDetail = result.settings.localIsEnabled ? 'Après IS national et part locale' : 'Après IS national seulement'
  document.querySelector('#summary-results').innerHTML = `
    <section class="summary-section" aria-labelledby="summary-title">
      <div class="summary-grid">
        <article class="primary-metric project-primary">
          <p class="metric-eyebrow">Avec le projet · effets directs</p>
          <h2 id="summary-title">Reversements publics<br />et sociaux estimés</h2>
          <strong class="primary-value">${formatEuros(result.totalRemitted)}</strong>
          <p class="primary-ratio">${formatPercent(ratio)} du chiffre d’affaires HT · hors dividende de croissance</p>
          <p class="primary-delta">${deltaText(result.totalRemitted - current.totalRemitted)}</p>
          <div class="primary-split">
            <div><span>Reversements propres</span><strong>${formatEuros(result.directOwnRemittances)}</strong></div>
            <div><span>Collecté pour des tiers</span><strong>${formatEuros(result.thirdPartyRemittances)}</strong></div>
          </div>
          <a class="primary-link" href="#methodologie">Comprendre les conventions du projet <span aria-hidden="true">→</span></a>
        </article>
        <div class="metric-grid">
          ${metricCard('Net versé aux salariés', result.payroll.netAfterTaxAnnual, `${formatEuros(result.payroll.netBeforeTaxAnnual)} avant impôt`, 'metric-green', result.payroll.netAfterTaxAnnual - current.payroll.netAfterTaxAnnual)}
          ${metricCard('Charges & impôts propres', result.ownPublicCosts, 'Retraite employeur, IS et taxes conservées', 'metric-orange', result.ownPublicCosts - current.ownPublicCosts)}
          ${metricCard(resultLabel, result.afterTaxResult, resultDetail, result.afterTaxResult >= 0 ? 'metric-blue' : 'metric-red', result.afterTaxResult - current.afterTaxResult)}
          ${metricCard('Coût total de l’équipe', result.payroll.employerCostAnnual, `${formatPercent(payrollRatio)} de retraite, CSG et taxe sur les salaires`, 'metric-neutral', result.payroll.employerCostAnnual - current.payroll.employerCostAnnual)}
        </div>
      </div>
      <p class="comparison-note">Les écarts « vs actuel » comparent les deux modèles avec exactement le même scénario de départ. Ils sont annuels, sauf mention mensuelle.</p>
      ${result.warnings.length ? `<div class="warning-list">${result.warnings.map((warning) => `<p>${escapeHtml(warning)}</p>`).join('')}</div>` : ''}
    </section>`
}

function renderDistribution(result, state) {
  const revenue = state.company.revenue
  const positiveRows = result.cashDistribution.filter((row) => row.amount > 0.005)
  const positiveTotal = positiveRows.reduce((sum, row) => sum + row.amount, 0)
  const publicRows = result.publicRows.filter((row) => Math.abs(row.amount) >= 0.005)
  document.querySelector('#distribution-results').innerHTML = `
    <section class="result-section" aria-labelledby="distribution-title">
      <div class="result-heading">
        <div><p class="section-kicker">Avec le projet · euros constants</p><h2 id="distribution-title">La répartition du chiffre d’affaires</h2></div>
        <span class="heading-total">${formatEuros(revenue)} <small>HT</small></span>
      </div>
      <div class="distribution-bar" role="img" aria-label="Répartition du chiffre d’affaires avec le projet : ${positiveRows.map((row) => `${row.label} ${formatEuros(row.amount)}`).join(', ')}">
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
        <summary><span>Détail des reversements avec le projet</span><strong>${formatEuros(result.totalRemitted)}</strong></summary>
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

function employeeResult(employee, result, current) {
  const months = employee.months
  const employerRetirementAnnual = employee.employerRetirementMonthly * months
  const employeeRetirementAnnual = employee.employeeRetirementMonthly * months
  const currentCsgAnnual = currentContributionAnnual(current, 'CSG / CRDS', 'employee')
  const currentEmployeeRetirement = currentContributionAnnual(current, 'Retraite', 'employee')
  const currentEmployerRetirement = currentContributionAnnual(current, 'Retraite', 'employer')
  const costRows = [
    { label: 'Net salarié', amount: employee.netAfterTaxAnnual, color: '#1c7768' },
    { label: 'Prélèvement à la source', amount: employee.pasAnnual, color: '#fcd227' },
    { label: 'Retraite salariale', amount: employeeRetirementAnnual, color: '#f7b7c4' },
    { label: 'CSG unique', amount: employee.csgAnnual, color: '#F1D13F' },
    { label: 'Retraite employeur', amount: employerRetirementAnnual, color: '#e83f13' },
    { label: 'Taxe sur les salaires', amount: employee.salaryTaxAnnual, color: '#3c3cef' },
    { label: 'Frais annexes', amount: employee.otherCostsAnnual, color: '#48bef9' },
  ]
  const monthlyCost = months > 0 ? employee.employerCostAnnual / months : 0
  return `
    <article class="employee-result project-employee-result">
      <div class="employee-result-heading">
        <div><span class="employee-result-tag">Avec le projet · ${employee.cadre ? 'Cadre' : 'Non-cadre'}${employee.partTime ? ' · Temps partiel' : ''}</span><h3>${escapeHtml(employee.label)}</h3><p>${formatEuros(employee.currentGrossMonthly)} brut actuel saisi → ${formatEuros(employee.grossMonthly)} brut dans le projet <span class="employee-delta">${deltaText(employee.grossIncreaseMonthly, 'mois')}</span></p></div>
        <div class="employee-cost"><span>Coût annuel employeur du projet</span><strong>${formatEuros(employee.employerCostAnnual)}</strong><small>soit ${formatEuros(monthlyCost)} par mois employé</small><span class="employee-delta">${deltaText(employee.employerCostAnnual - current.employerCostAnnual)}</span></div>
      </div>
      <div class="employee-cost-bar" role="img" aria-label="Coût de ${escapeHtml(employee.label)} avec le projet : ${costRows.map((row) => `${row.label} ${formatEuros(row.amount)}`).join(', ')}">
        ${costRows.filter((row) => row.amount > 0.005).map((row) => `<span style="width:${employee.employerCostAnnual > 0 ? row.amount / employee.employerCostAnnual * 100 : 0}%;background:${row.color}" title="${row.label} : ${formatEuros(row.amount)}"></span>`).join('')}
      </div>
      <div class="employee-stat-grid">
        <div><span>Brut du projet</span><strong>${formatEuros(employee.grossAnnual)}</strong><small class="stat-delta">${deltaText(employee.grossAnnual - current.grossAnnual)}</small></div>
        <div><span>Net avant impôt</span><strong>${formatEuros(employee.netBeforeTaxAnnual)}</strong><small class="stat-delta">${deltaText(employee.netBeforeTaxAnnual - current.netBeforeTaxAnnual)}</small></div>
        <div><span>Net après impôt</span><strong>${formatEuros(employee.netAfterTaxAnnual)}</strong><small class="stat-delta">${deltaText(employee.netAfterTaxAnnual - current.netAfterTaxAnnual)}</small></div>
        <div><span>CSG unique</span><strong>${formatEuros(employee.csgAnnual)}</strong><small class="stat-delta">${deltaText(employee.csgAnnual - currentCsgAnnual)}</small></div>
        <div><span>Retraite · part salariale</span><strong>${formatEuros(employeeRetirementAnnual)}</strong><small class="stat-delta">${deltaText(employeeRetirementAnnual - currentEmployeeRetirement)}</small></div>
        <div><span>Retraite · part employeur</span><strong>${formatEuros(employerRetirementAnnual)}</strong><small class="stat-delta">${deltaText(employerRetirementAnnual - currentEmployerRetirement)}</small></div>
      </div>
      <details class="contribution-details">
        <summary>Comprendre le calcul du projet <span>Hypothèses</span></summary>
        <dl class="project-formulas">
          <div><dt>Revalorisation du brut</dt><dd>+${formatEuros(employee.grossIncreaseMonthly)} par mois, soit ${formatPercent(result.settings.grossPassThrough, 0)} de la marge patronale dégagée, ajustée de la retraite supplémentaire.</dd></div>
          <div><dt>Retraite salariale</dt><dd>${formatPercent(employee.employeeRetirementRate * 100, 2)} du brut, taux implicite actuel conservé.</dd></div>
          <div><dt>Retraite employeur</dt><dd>${formatPercent(employee.employerRetirementRate * 100, 2)} du brut, taux implicite actuel conservé.</dd></div>
          <div><dt>CSG unique</dt><dd>${formatPercent(result.settings.csgRate)} de (${formatEuros(employee.grossMonthly)} − ${formatEuros(result.settings.monthlyExemption)}), dans la limite d’une assiette positive.</dd></div>
        </dl>
      </details>
    </article>`
}

function renderPayroll(result) {
  document.querySelector('#payroll-results').innerHTML = `
    <section class="result-section" id="salaries" aria-labelledby="payroll-title">
      <div class="result-heading">
        <div><p class="section-kicker">Le projet · fiches simplifiées</p><h2 id="payroll-title">Brut, net, retraite et CSG</h2></div>
        <span class="heading-total">${formatEuros(result.payroll.employerCostAnnual)}<small>coût total équipe du projet</small></span>
      </div>
      <div class="employee-results">
        ${result.payroll.employees.length ? result.payroll.employees.map((employee, index) => employeeResult(employee, result, result.current.payroll.employees[index])).join('') : '<p class="empty-result">Ajoutez une personne dans votre situation actuelle pour calculer sa fiche simplifiée avec le projet.</p>'}
      </div>
    </section>`
}

function renderFiscal(result, state) {
  const company = state.company
  const current = result.current
  const finalResultLabel = result.settings.localIsEnabled ? 'Résultat après IS' : 'Résultat après IS national, avant part locale'
  document.querySelector('#fiscal-results').innerHTML = `
    <section class="result-section" id="fiscalite" aria-labelledby="fiscal-title">
      <div class="result-heading"><div><p class="section-kicker">Le projet · fiscalité paramétrique</p><h2 id="fiscal-title">Impôts de l’entreprise</h2></div></div>
      <div class="fiscal-grid">
        <article class="fiscal-card">
          <h3>Compte de résultat simplifié du projet</h3>
          ${resultRow('Chiffre d’affaires HT', company.revenue, 'accounting-positive')}
          ${resultRow('Achats et TVA non récupérable', -(company.purchases + result.vat.nonDeductible))}
          ${resultRow('Autres charges déductibles', -company.otherExpenses)}
          ${resultRow('Coût total de l’équipe', -result.payroll.employerCostAnnual, '', result.payroll.employerCostAnnual - current.payroll.employerCostAnnual)}
          ${resultRow('Autres impôts et taxes conservés', -company.otherTaxes)}
          ${resultRow('Résultat comptable avant IS', result.accountingBeforeTax, 'accounting-subtotal', result.accountingBeforeTax - current.accountingBeforeTax)}
          ${resultRow('Réintégrations fiscales', company.fiscalReintegrations)}
          ${resultRow('Bénéfice retenu pour l’IS', result.taxableProfit)}
          ${resultRow('IS national', -result.nationalCorporateTax, '', result.nationalCorporateTax - current.corporateTax)}
          ${resultRow(result.settings.localIsEnabled ? `Part locale d’IS · ${formatPercent(result.settings.localIsRate)}` : 'Part locale d’IS non paramétrée', -result.localCorporateTax)}
          ${resultRow(finalResultLabel, result.afterTaxResult, 'accounting-total', result.afterTaxResult - current.afterTaxResult)}
          <p class="card-note">La CFE et la CVAE sont retirées du compte de résultat. Sans taux de part locale d’IS renseigné, le résultat final et son écart avec l’actuel restent incomplets.</p>
        </article>
        <div class="fiscal-side">
          <article class="fiscal-card">
            <h3>Impôts de production et part locale</h3>
            ${resultRow('CFE et taxes annexes · supprimées', 0, '', -current.cfe.total)}
            ${resultRow('CVAE · supprimée', 0, '', -current.cvae.amount)}
            ${resultRow('Part locale d’IS sur le bénéfice', result.localCorporateTax, 'accounting-subtotal')}
            <p class="card-note">Activez la part locale dans « Hypothèses du projet » pour tester un taux. Aucun taux n’est déduit de la moyenne nationale.</p>
          </article>
          <article class="fiscal-card">
            <h3>Taxes conservées par convention</h3>
            ${resultRow('TVA collectée sur les ventes', result.vat.collected)}
            ${resultRow('TVA nette à reverser', result.vat.toPay)}
            ${resultRow('Taxe sur les salaires conservée', result.payroll.salaryTaxAnnual, '', result.payroll.salaryTaxAnnual - current.payroll.salaryTaxAnnual)}
            ${resultRow('Prélèvement à la source des salariés', result.payroll.pasAnnual, '', result.payroll.pasAnnual - current.payroll.pasAnnual)}
            <p class="card-note">La correspondance complète avec les neuf impôts du programme n’étant pas publiée, ces paramètres restent ceux de votre situation actuelle.</p>
          </article>
        </div>
      </div>
    </section>`
}

export function renderProjectResults(result, state) {
  renderSummary(result, state)
  renderDistribution(result, state)
  renderPayroll(result)
  renderFiscal(result, state)
}
