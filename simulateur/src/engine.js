import rules from '../vendor/modele-social.js'
import Engine from 'publicodes'

export const MODEL_VERSION = 'Urssaf 001ed3f · 2026-12-13'
export const SIMULATION_DATE = '13/12/2026'

const engine = new Engine(rules, {
  warn: { cyclicReferences: false, experimentalRules: false },
})

const CONTRIBUTION_RULES = [
  ['maladie . employeur', 'Assurance maladie', 'Santé', 'employer'],
  ['prévoyances . santé . employeur', 'Mutuelle santé', 'Santé', 'employer'],
  ['ATMP', 'Accidents du travail et maladies professionnelles', 'AT/MP', 'employer'],
  ['vieillesse . plafonnée . employeur', 'Vieillesse plafonnée', 'Retraite', 'employer'],
  ['vieillesse . déplafonnée . employeur', 'Vieillesse déplafonnée', 'Retraite', 'employer'],
  ['retraite complémentaire-CEG-CET . employeur', 'Retraite complémentaire, CEG et CET', 'Retraite', 'employer'],
  ['allocations familiales', 'Allocations familiales', 'Famille', 'employer'],
  ['assurance chômage', 'Assurance chômage', 'Chômage', 'employer'],
  ['APEC . employeur', 'APEC', 'Cadres', 'employer'],
  ['autres employeur', 'Formation, apprentissage, mobilité et autres', 'Autres contributions', 'employer'],
  ['prévoyances . incapacité invalidité décès . employeur', 'Prévoyance incapacité, invalidité et décès', 'Prévoyance', 'employer'],
  ['maladie . salarié', 'Assurance maladie', 'Santé', 'employee'],
  ['prévoyances . santé . salarié', 'Mutuelle santé', 'Santé', 'employee'],
  ['vieillesse . plafonnée . salarié', 'Vieillesse plafonnée', 'Retraite', 'employee'],
  ['vieillesse . déplafonnée . salarié', 'Vieillesse déplafonnée', 'Retraite', 'employee'],
  ['retraite complémentaire-CEG-CET . salarié', 'Retraite complémentaire, CEG et CET', 'Retraite', 'employee'],
  ['APEC . salarié', 'APEC', 'Cadres', 'employee'],
  ['CSG-CRDS . CSG . déductible', 'CSG déductible', 'CSG / CRDS', 'employee'],
  ['CSG-CRDS . sur revenus imposables non déductible', 'CSG / CRDS non déductibles', 'CSG / CRDS', 'employee'],
  ['CSG-CRDS . sur revenus non imposables', 'CSG / CRDS sur revenus non imposables', 'CSG / CRDS', 'employee'],
  ['prévoyances . incapacité invalidité décès . salarié', 'Prévoyance incapacité, invalidité et décès', 'Prévoyance', 'employee'],
]

function evaluate(rule) {
  const value = engine.evaluate(rule).nodeValue
  return typeof value === 'number' && Number.isFinite(value) ? value : 0
}

function salaryTaxBrackets(annualBase) {
  const first = Math.min(annualBase, 9147)
  const second = Math.min(Math.max(annualBase - 9147, 0), 18258 - 9147)
  const third = Math.max(annualBase - 18258, 0)
  return first * 0.0425 + second * 0.085 + third * 0.136
}

function calculateEmployee(employee, company) {
  const situation = {
    date: `'${SIMULATION_DATE}'`,
    'salarié . contrat . salaire brut': `${employee.grossMonthly} €/mois`,
    'salarié . contrat . statut cadre': employee.cadre ? 'oui' : 'non',
    'salarié . contrat . temps de travail . temps partiel': employee.partTime ? 'oui' : 'non',
    'entreprise . salariés . effectif . seuil': `'${company.employeeThreshold}'`,
    'établissement . taux ATMP': `${company.atmpRate} %`,
    'établissement . commune . taux versement mobilité': `${company.mobilityRate} %`,
    'entreprise . TVA': 'oui',
  }
  if (employee.partTime) {
    situation['salarié . contrat . temps de travail . temps partiel . heures par semaine'] = `${employee.hoursPerWeek} heure/semaine`
  }
  engine.setSituation(situation)

  const months = employee.months
  const grossMonthly = evaluate('salarié . rémunération . brut')
  const netBeforeTaxMonthly = evaluate('salarié . rémunération . net . à payer avant impôt')
  const netTaxableMonthly = evaluate('salarié . rémunération . net . imposable')
  const employerContributionsMonthly = evaluate('salarié . cotisations . employeur')
  const employeeContributionsMonthly = evaluate('salarié . cotisations . salarié')
  const rgduMonthly = evaluate('salarié . cotisations . exonérations . RGDU')
  const employerReliefMonthly = evaluate('salarié . cotisations . exonérations . employeur')
  const employeeReliefMonthly = evaluate('salarié . cotisations . exonérations . salarié')
  const salaryTaxBaseMonthly = evaluate('salarié . cotisations . CSG-CRDS . assiette de base')
  const pasMonthly = netTaxableMonthly * employee.pasRate / 100

  const details = CONTRIBUTION_RULES.map(([suffix, label, category, party]) => {
    const rule = `salarié . cotisations . ${suffix}`
    const monthly = evaluate(rule)
    return {
      rule,
      label,
      category,
      party,
      monthly,
      annual: monthly * months,
    }
  })

  if (employerReliefMonthly) {
    details.push({
      rule: 'salarié . cotisations . exonérations . employeur',
      label: 'Allègements employeur (dont RGDU)',
      category: 'Allègements',
      party: 'employer',
      monthly: -employerReliefMonthly,
      annual: -employerReliefMonthly * months,
    })
  }
  if (employeeReliefMonthly) {
    details.push({
      rule: 'salarié . cotisations . exonérations . salarié',
      label: 'Allègements salariaux',
      category: 'Allègements',
      party: 'employee',
      monthly: -employeeReliefMonthly,
      annual: -employeeReliefMonthly * months,
    })
  }

  const salaryTaxBeforeDecote = salaryTaxBrackets(
    salaryTaxBaseMonthly * months * company.salaryTaxRatio / 100,
  )

  return {
    ...employee,
    grossMonthly,
    netBeforeTaxMonthly,
    netTaxableMonthly,
    employerContributionsMonthly,
    employeeContributionsMonthly,
    rgduMonthly,
    pasMonthly,
    netAfterTaxMonthly: netBeforeTaxMonthly - pasMonthly,
    grossAnnual: grossMonthly * months,
    netBeforeTaxAnnual: netBeforeTaxMonthly * months,
    pasAnnual: pasMonthly * months,
    netAfterTaxAnnual: (netBeforeTaxMonthly - pasMonthly) * months,
    employerContributionsAnnual: employerContributionsMonthly * months,
    employeeContributionsAnnual: employeeContributionsMonthly * months,
    rgduAnnual: rgduMonthly * months,
    otherCostsAnnual: employee.otherMonthlyCost * months,
    salaryTaxBaseAnnual: salaryTaxBaseMonthly * months,
    salaryTaxBeforeDecote,
    salaryTaxAnnual: 0,
    employerCostAnnual: 0,
    details: details.filter((detail) => Math.abs(detail.annual) >= 0.005),
  }
}

export function calculatePayroll(state) {
  const employees = state.employees.map((employee) => calculateEmployee(employee, state.company))
  const salaryTaxBeforeDecote = employees.reduce((sum, employee) => sum + employee.salaryTaxBeforeDecote, 0)
  let salaryTaxAnnual = salaryTaxBeforeDecote
  if (salaryTaxBeforeDecote < 1200) {
    salaryTaxAnnual = 0
  } else if (salaryTaxBeforeDecote < 2040) {
    salaryTaxAnnual = Math.max(0, salaryTaxBeforeDecote - 0.75 * (2040 - salaryTaxBeforeDecote))
  }
  const salaryTaxAllocation = salaryTaxBeforeDecote > 0 ? salaryTaxAnnual / salaryTaxBeforeDecote : 0

  for (const employee of employees) {
    employee.salaryTaxAnnual = employee.salaryTaxBeforeDecote * salaryTaxAllocation
    employee.employerCostAnnual = employee.grossAnnual
      + employee.employerContributionsAnnual
      + employee.salaryTaxAnnual
      + employee.otherCostsAnnual
  }

  const sum = (key) => employees.reduce((total, employee) => total + employee[key], 0)
  return {
    employees,
    grossAnnual: sum('grossAnnual'),
    netBeforeTaxAnnual: sum('netBeforeTaxAnnual'),
    netAfterTaxAnnual: sum('netAfterTaxAnnual'),
    pasAnnual: sum('pasAnnual'),
    employerContributionsAnnual: sum('employerContributionsAnnual'),
    employeeContributionsAnnual: sum('employeeContributionsAnnual'),
    rgduAnnual: sum('rgduAnnual'),
    otherCostsAnnual: sum('otherCostsAnnual'),
    salaryTaxBeforeDecote,
    salaryTaxAnnual,
    employerCostAnnual: sum('employerCostAnnual'),
  }
}

export function calculateIs(taxableProfit, reducedRateEligible) {
  engine.setSituation({
    date: `'${SIMULATION_DATE}'`,
    'entreprise . imposition . IS . résultat imposable': `${Math.max(0, taxableProfit)} €/an`,
    'entreprise . imposition . IS . éligible taux réduit': reducedRateEligible ? 'oui' : 'non',
    'entreprise . imposition . IS . prorata temporis': '100 %',
  })
  return evaluate('entreprise . imposition . IS . montant')
}
