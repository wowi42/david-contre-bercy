import { calculateIs, calculatePayroll } from './engine.js'

function calculateCvaeRate(revenue) {
  if (revenue <= 500000) return 0
  let rate
  if (revenue <= 3000000) {
    rate = 0.094 * (revenue - 500000) / 2500000
  } else if (revenue <= 10000000) {
    rate = 0.094 + 0.169 * (revenue - 3000000) / 7000000
  } else if (revenue <= 50000000) {
    rate = 0.263 + 0.019 * (revenue - 10000000) / 40000000
  } else {
    rate = 0.28
  }
  return Math.round(rate * 100) / 100
}

export function calculateSimulation(state) {
  const payroll = calculatePayroll(state)
  const company = state.company

  const cfePrincipal = company.cfeExempt ? 0 : company.cfeBase * company.cfeRate / 100
  const cfeAdditional = company.cfeExempt ? 0 : company.cfeBase * 0.0112
  const cfeManagement = (cfePrincipal + cfeAdditional) * 0.01
  const cfeTotal = cfePrincipal + cfeAdditional + cfeManagement

  const cvaeRate = calculateCvaeRate(company.revenue)
  const cvae = company.cvaeValueAdded * cvaeRate / 100

  const vatCollected = company.revenue * company.vatRate / 100
  const purchasesVat = company.purchases * company.purchasesVatRate / 100
  const vatDeductible = purchasesVat * company.vatRecoveryRate / 100
  const nonDeductibleVat = purchasesVat - vatDeductible
  const vatBalance = vatCollected - vatDeductible
  const vatToPay = Math.max(0, vatBalance)
  const vatCredit = Math.max(0, -vatBalance)

  const purchasesCost = company.purchases + nonDeductibleVat
  const accountingBeforeTax = company.revenue
    - purchasesCost
    - company.otherExpenses
    - payroll.employerCostAnnual
    - cfeTotal
    - cvae
    - company.otherTaxes
  const taxableProfit = Math.max(0, accountingBeforeTax + company.fiscalReintegrations)
  const reducedRateEligible = company.reducedIs && company.revenue <= 10000000
  const corporateTax = calculateIs(taxableProfit, reducedRateEligible)
  const afterTaxResult = accountingBeforeTax - corporateTax

  const directOwnRemittances = payroll.employerContributionsAnnual
    + payroll.salaryTaxAnnual
    + corporateTax
    + cfeTotal
    + cvae
    + company.otherTaxes
  const ownPublicCosts = directOwnRemittances + nonDeductibleVat
  const thirdPartyRemittances = payroll.employeeContributionsAnnual
    + payroll.pasAnnual
    + vatToPay
  const totalRemitted = directOwnRemittances + thirdPartyRemittances

  const cashDistribution = [
    { id: 'purchases', label: 'Achats et TVA non récupérable', amount: purchasesCost, color: '#fdf4df' },
    { id: 'other-expenses', label: 'Autres charges', amount: company.otherExpenses, color: '#f7b7c4' },
    { id: 'net-employees', label: 'Net versé aux salariés', amount: payroll.netAfterTaxAnnual, color: '#1c7768' },
    { id: 'employee-contributions', label: 'Cotisations salariales', amount: payroll.employeeContributionsAnnual, color: '#f7b7c4' },
    { id: 'pas', label: 'Prélèvement à la source', amount: payroll.pasAnnual, color: '#F1D13F' },
    { id: 'employer-contributions', label: 'Cotisations patronales', amount: payroll.employerContributionsAnnual, color: '#e83f13' },
    { id: 'salary-tax', label: 'Taxe sur les salaires', amount: payroll.salaryTaxAnnual, color: '#3c3cef' },
    { id: 'other-employee-costs', label: 'Frais annexes liés aux salariés', amount: payroll.otherCostsAnnual, color: '#48bef9' },
    { id: 'local-taxes', label: 'CFE, CVAE et autres taxes', amount: cfeTotal + cvae + company.otherTaxes, color: '#48bef9' },
    { id: 'corporate-tax', label: 'Impôt sur les sociétés', amount: corporateTax, color: '#3c3cef' },
    { id: 'result', label: 'Résultat après IS', amount: afterTaxResult, color: afterTaxResult >= 0 ? '#0F1822' : '#e83f13' },
  ]

  const publicRows = [
    { label: 'Cotisations patronales', recipient: 'Protection sociale', kind: 'own', amount: payroll.employerContributionsAnnual },
    { label: 'Taxe sur les salaires', recipient: 'État', kind: 'own', amount: payroll.salaryTaxAnnual },
    { label: 'Impôt sur les sociétés', recipient: 'État', kind: 'own', amount: corporateTax },
    { label: 'CFE et taxes annexes', recipient: 'Collectivités et CCI', kind: 'own', amount: cfeTotal },
    { label: 'CVAE', recipient: 'État', kind: 'own', amount: cvae },
    { label: 'Autres impôts et taxes', recipient: 'Selon la taxe saisie', kind: 'own', amount: company.otherTaxes },
    { label: 'Cotisations salariales', recipient: 'Protection sociale', kind: 'third', amount: payroll.employeeContributionsAnnual },
    { label: 'Prélèvement à la source', recipient: 'État, pour les salariés', kind: 'third', amount: payroll.pasAnnual },
    { label: 'TVA nette à reverser', recipient: 'État, collectée sur les ventes', kind: 'third', amount: vatToPay },
  ]

  const warnings = []
  if (company.revenue > 500000 && company.cvaeValueAdded === 0) {
    warnings.push('Le CA dépasse 500 000 € : renseignez la valeur ajoutée taxable pour estimer la CVAE.')
  }
  if (afterTaxResult < 0) {
    warnings.push('Le scénario est déficitaire après IS. Le résultat négatif est une estimation comptable simplifiée, pas le report fiscal automatique.')
  }
  if (state.employees.length === 0) {
    warnings.push('Aucun salarié n’est saisi. Les cotisations et la taxe sur les salaires sont donc nulles.')
  }
  if (payroll.salaryTaxBeforeDecote > 0 && payroll.salaryTaxAnnual === 0) {
    warnings.push('La taxe sur les salaires calculée est inférieure au seuil de paiement : aucun reversement n’est retenu.')
  }

  return {
    payroll,
    cfe: {
      principal: cfePrincipal,
      additional: cfeAdditional,
      management: cfeManagement,
      total: cfeTotal,
    },
    cvae: { rate: cvaeRate, amount: cvae },
    vat: {
      collected: vatCollected,
      purchases: purchasesVat,
      deductible: vatDeductible,
      nonDeductible: nonDeductibleVat,
      balance: vatBalance,
      toPay: vatToPay,
      credit: vatCredit,
    },
    accountingBeforeTax,
    taxableProfit,
    reducedRateEligible,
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
