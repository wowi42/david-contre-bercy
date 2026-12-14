import { calculateIs } from './engine.js'
import { calculateSimulation } from './fiscal.js'

export const PROJECT_MODEL_VERSION = 'Stabiliser, produire, partager · décembre 2026 · maquette v1'

function currentRetirement(employee, party) {
  return employee.details
    .filter((detail) => detail.party === party && detail.category === 'Retraite')
    .reduce((total, detail) => total + detail.monthly, 0)
}

export function calculateProjectEmployee(employee, current, settings) {
  const months = employee.months
  const currentGrossMonthly = current.grossMonthly
  const currentEmployerRetirement = currentRetirement(current, 'employer')
  const currentEmployeeRetirement = currentRetirement(current, 'employee')
  const employerRetirementRate = currentGrossMonthly > 0
    ? currentEmployerRetirement / currentGrossMonthly
    : 0
  const employeeRetirementRate = currentGrossMonthly > 0
    ? currentEmployeeRetirement / currentGrossMonthly
    : 0
  const transferableEmployerContributions = Math.max(
    0,
    current.employerContributionsMonthly - currentEmployerRetirement,
  )
  const passThrough = settings.grossPassThrough / 100
  const grossIncreaseMonthly = passThrough * transferableEmployerContributions
    / (1 + passThrough * employerRetirementRate)
  const grossMonthly = currentGrossMonthly + grossIncreaseMonthly
  const employerRetirementMonthly = grossMonthly * employerRetirementRate
  const employeeRetirementMonthly = grossMonthly * employeeRetirementRate
  const csgMonthly = Math.max(0, grossMonthly - settings.monthlyExemption) * settings.csgRate / 100
  const netBeforeTaxMonthly = grossMonthly - employeeRetirementMonthly - csgMonthly
  const netTaxableMonthly = netBeforeTaxMonthly
  const pasMonthly = Math.max(0, netTaxableMonthly) * employee.pasRate / 100
  const grossAnnual = grossMonthly * months
  const employerContributionsAnnual = employerRetirementMonthly * months
  const employeeContributionsAnnual = employeeRetirementMonthly * months
  const csgAnnual = csgMonthly * months
  const otherCostsAnnual = current.otherCostsAnnual
  const salaryTaxAnnual = current.salaryTaxAnnual

  return {
    ...employee,
    currentGrossMonthly,
    grossIncreaseMonthly,
    grossMonthly,
    employerRetirementMonthly,
    employeeRetirementMonthly,
    csgMonthly,
    netBeforeTaxMonthly,
    netTaxableMonthly,
    pasMonthly,
    netAfterTaxMonthly: netBeforeTaxMonthly - pasMonthly,
    grossAnnual,
    netBeforeTaxAnnual: netBeforeTaxMonthly * months,
    pasAnnual: pasMonthly * months,
    netAfterTaxAnnual: (netBeforeTaxMonthly - pasMonthly) * months,
    employerContributionsAnnual,
    employeeContributionsAnnual,
    csgAnnual,
    rgduAnnual: 0,
    otherCostsAnnual,
    salaryTaxAnnual,
    employerCostAnnual: grossAnnual
      + employerContributionsAnnual
      + salaryTaxAnnual
      + otherCostsAnnual,
    employerRetirementRate,
    employeeRetirementRate,
    transferableEmployerContributions,
  }
}

export function calculateProjectPayroll(state, currentPayroll) {
  const employees = state.employees.map((employee, index) => calculateProjectEmployee(
    employee,
    currentPayroll.employees[index],
    state.project,
  ))
  const sum = (key) => employees.reduce((total, employee) => total + employee[key], 0)

  return {
    employees,
    grossAnnual: sum('grossAnnual'),
    netBeforeTaxAnnual: sum('netBeforeTaxAnnual'),
    netAfterTaxAnnual: sum('netAfterTaxAnnual'),
    pasAnnual: sum('pasAnnual'),
    employerContributionsAnnual: sum('employerContributionsAnnual'),
    employeeContributionsAnnual: sum('employeeContributionsAnnual'),
    csgAnnual: sum('csgAnnual'),
    rgduAnnual: 0,
    otherCostsAnnual: sum('otherCostsAnnual'),
    salaryTaxBeforeDecote: currentPayroll.salaryTaxBeforeDecote,
    salaryTaxAnnual: currentPayroll.salaryTaxAnnual,
    employerCostAnnual: sum('employerCostAnnual'),
  }
}

export function calculateProjectSimulation(state) {
  const current = calculateSimulation(state)
  const company = state.company
  const settings = state.project
  const payroll = calculateProjectPayroll(state, current.payroll)
  const purchasesCost = company.purchases + current.vat.nonDeductible
  const accountingBeforeTax = company.revenue
    - purchasesCost
    - company.otherExpenses
    - payroll.employerCostAnnual
    - company.otherTaxes
  const taxableProfit = Math.max(0, accountingBeforeTax + company.fiscalReintegrations)
  const reducedRateEligible = company.reducedIs && company.revenue <= 10000000
  const nationalCorporateTax = calculateIs(taxableProfit, reducedRateEligible)
  const localCorporateTax = settings.localIsEnabled
    ? taxableProfit * settings.localIsRate / 100
    : 0
  const corporateTax = nationalCorporateTax + localCorporateTax
  const afterTaxResult = accountingBeforeTax - corporateTax
  const directOwnRemittances = payroll.employerContributionsAnnual
    + payroll.salaryTaxAnnual
    + corporateTax
    + company.otherTaxes
  const ownPublicCosts = directOwnRemittances + current.vat.nonDeductible
  const thirdPartyRemittances = payroll.employeeContributionsAnnual
    + payroll.csgAnnual
    + payroll.pasAnnual
    + current.vat.toPay
  const totalRemitted = directOwnRemittances + thirdPartyRemittances

  const cashDistribution = [
    { id: 'purchases', label: 'Achats et TVA non récupérable', amount: purchasesCost, color: '#fdf4df' },
    { id: 'other-expenses', label: 'Autres charges', amount: company.otherExpenses, color: '#f7b7c4' },
    { id: 'net-employees', label: 'Net versé aux salariés', amount: payroll.netAfterTaxAnnual, color: '#1c7768' },
    { id: 'employee-retirement', label: 'Retraite · part salariale', amount: payroll.employeeContributionsAnnual, color: '#f7b7c4' },
    { id: 'csg', label: 'CSG unique', amount: payroll.csgAnnual, color: '#F1D13F' },
    { id: 'pas', label: 'Prélèvement à la source', amount: payroll.pasAnnual, color: '#fcd227' },
    { id: 'employer-retirement', label: 'Retraite · part employeur', amount: payroll.employerContributionsAnnual, color: '#e83f13' },
    { id: 'salary-tax', label: 'Taxe sur les salaires conservée', amount: payroll.salaryTaxAnnual, color: '#3c3cef' },
    { id: 'other-employee-costs', label: 'Frais annexes liés aux salariés', amount: payroll.otherCostsAnnual, color: '#48bef9' },
    { id: 'other-taxes', label: 'Autres impôts et taxes conservés', amount: company.otherTaxes, color: '#48bef9' },
    { id: 'national-corporate-tax', label: 'IS national', amount: nationalCorporateTax, color: '#3c3cef' },
    { id: 'local-corporate-tax', label: 'Part locale d’IS', amount: localCorporateTax, color: '#3c3cef' },
    { id: 'result', label: settings.localIsEnabled ? 'Résultat après IS' : 'Résultat avant part locale d’IS', amount: afterTaxResult, color: afterTaxResult >= 0 ? '#0F1822' : '#e83f13' },
  ]

  const publicRows = [
    { label: 'Retraite · part employeur', recipient: 'Protection sociale', kind: 'own', amount: payroll.employerContributionsAnnual },
    { label: 'Taxe sur les salaires conservée', recipient: 'État', kind: 'own', amount: payroll.salaryTaxAnnual },
    { label: 'IS national', recipient: 'État', kind: 'own', amount: nationalCorporateTax },
    { label: 'Part locale d’IS', recipient: 'Collectivités', kind: 'own', amount: localCorporateTax },
    { label: 'Autres impôts et taxes conservés', recipient: 'Selon la taxe saisie', kind: 'own', amount: company.otherTaxes },
    { label: 'Retraite · part salariale', recipient: 'Protection sociale', kind: 'third', amount: payroll.employeeContributionsAnnual },
    { label: 'CSG unique', recipient: 'Protection sociale et solidarité', kind: 'third', amount: payroll.csgAnnual },
    { label: 'Prélèvement à la source', recipient: 'État, pour les salariés', kind: 'third', amount: payroll.pasAnnual },
    { label: 'TVA nette à reverser', recipient: 'État, collectée sur les ventes', kind: 'third', amount: current.vat.toPay },
  ]

  const warnings = []
  if (!settings.localIsEnabled) {
    warnings.push('La part locale d’IS remplaçant la CFE et la CVAE n’est pas chiffrée dans la note. Le résultat et les reversements sont donc affichés avant cette part, sauf si vous la paramétrez.')
  }
  if (state.employees.some((employee) => employee.pasRate > 0)) {
    warnings.push('Le nouvel impôt sur le revenu n’est pas paramétré : le taux de prélèvement à la source saisi est appliqué au net avant impôt par convention.')
  }
  if (state.employees.length === 0) {
    warnings.push('Aucun salarié n’est saisi. La CSG et les cotisations retraite du projet sont donc nulles.')
  }
  if (afterTaxResult < 0) {
    warnings.push('Le scénario est déficitaire. Ce résultat simplifié ne détermine pas les reports fiscaux du projet.')
  }

  return {
    model: 'project',
    modelVersion: PROJECT_MODEL_VERSION,
    settings: { ...settings },
    current,
    payroll,
    cfe: { principal: 0, additional: 0, management: 0, total: 0 },
    cvae: { rate: 0, amount: 0 },
    vat: current.vat,
    accountingBeforeTax,
    taxableProfit,
    reducedRateEligible,
    nationalCorporateTax,
    localCorporateTax,
    corporateTax,
    afterTaxResult,
    directOwnRemittances,
    ownPublicCosts,
    thirdPartyRemittances,
    totalRemitted,
    cashDistribution,
    publicRows,
    warnings,
  }
}
