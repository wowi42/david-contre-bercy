export const STORAGE_KEY = 'david-contre-bercy-simulation-v1'
export const SCENARIO_VERSION = 2

let nextEmployeeId = 4

export function createEmployee(overrides = {}) {
  const id = overrides.id ?? `salarie-${nextEmployeeId++}`
  return {
    id,
    label: 'Nouveau salarié',
    grossMonthly: 3000,
    months: 12,
    cadre: false,
    partTime: false,
    hoursPerWeek: 35,
    pasRate: 0,
    otherMonthlyCost: 0,
    ...overrides,
  }
}

function createDefaultProject() {
  return {
    csgRate: 21.5,
    monthlyExemption: 1000,
    grossPassThrough: 90,
    localIsEnabled: false,
    localIsRate: 0,
  }
}

export function createDefaultState() {
  return {
    version: SCENARIO_VERSION,
    company: {
      revenue: 300000,
      vatRate: 20,
      purchases: 60000,
      purchasesVatRate: 20,
      vatRecoveryRate: 100,
      otherExpenses: 27890,
      fiscalReintegrations: 0,
      otherTaxes: 0,
      reducedIs: true,
      cfeExempt: false,
      cfeBase: 8000,
      cfeRate: 25,
      cvaeValueAdded: 0,
      salaryTaxRatio: 0,
      employeeThreshold: 'moins de 5',
      atmpRate: 2.08,
      mobilityRate: 0,
    },
    employees: [
      createEmployee({ id: 'salarie-1', label: 'Salarié A', grossMonthly: 2500 }),
      createEmployee({ id: 'salarie-2', label: 'Salarié B', grossMonthly: 3000 }),
      createEmployee({ id: 'salarie-3', label: 'Salarié C', grossMonthly: 4000, cadre: true }),
    ],
    project: createDefaultProject(),
  }
}

function finiteNumber(value, fallback, min = 0, max = 1e12) {
  const number = Number(value)
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback
}

function booleanValue(value, fallback = false) {
  return typeof value === 'boolean' ? value : fallback
}

export function normalizeState(input) {
  const fallback = createDefaultState()
  const company = input && typeof input.company === 'object' ? input.company : {}
  const project = input && typeof input.project === 'object' ? input.project : {}
  const employees = Array.isArray(input?.employees) ? input.employees : fallback.employees
  const allowedThresholds = new Set([
    'moins de 5',
    'moins de 11',
    'moins de 20',
    'moins de 50',
    'moins de 150',
    'moins de 250',
    'plus de 250',
  ])
  const seenIds = new Set()

  return {
    version: SCENARIO_VERSION,
    company: {
      revenue: finiteNumber(company.revenue, fallback.company.revenue),
      vatRate: finiteNumber(company.vatRate, 20, 0, 100),
      purchases: finiteNumber(company.purchases, fallback.company.purchases),
      purchasesVatRate: finiteNumber(company.purchasesVatRate, 20, 0, 100),
      vatRecoveryRate: finiteNumber(company.vatRecoveryRate, 100, 0, 100),
      otherExpenses: finiteNumber(company.otherExpenses, 0),
      fiscalReintegrations: finiteNumber(company.fiscalReintegrations, 0),
      otherTaxes: finiteNumber(company.otherTaxes, 0),
      reducedIs: booleanValue(company.reducedIs, true),
      cfeExempt: booleanValue(company.cfeExempt),
      cfeBase: finiteNumber(company.cfeBase, 0),
      cfeRate: finiteNumber(company.cfeRate, 0, 0, 100),
      cvaeValueAdded: finiteNumber(company.cvaeValueAdded, 0),
      salaryTaxRatio: finiteNumber(company.salaryTaxRatio, 0, 0, 100),
      employeeThreshold: allowedThresholds.has(company.employeeThreshold)
        ? company.employeeThreshold
        : fallback.company.employeeThreshold,
      atmpRate: finiteNumber(company.atmpRate, 2.08, 0, 100),
      mobilityRate: finiteNumber(company.mobilityRate, 0, 0, 100),
    },
    employees: employees.slice(0, 100).map((employee, index) => {
      let id = typeof employee?.id === 'string' && employee.id ? employee.id : `salarie-import-${index + 1}`
      while (seenIds.has(id)) id = `${id}-${index + 1}`
      return {
        id,
        label: String(employee?.label || `Salarié ${index + 1}`).slice(0, 80),
        grossMonthly: finiteNumber(employee?.grossMonthly, 0, 0, 1e7),
        months: Math.round(finiteNumber(employee?.months, 12, 0, 12)),
        cadre: booleanValue(employee?.cadre),
        partTime: booleanValue(employee?.partTime),
        hoursPerWeek: finiteNumber(employee?.hoursPerWeek, 35, 1, 35),
        pasRate: finiteNumber(employee?.pasRate, 0, 0, 100),
        otherMonthlyCost: finiteNumber(employee?.otherMonthlyCost, 0, 0, 1e7),
      }
    }),
    project: {
      csgRate: finiteNumber(project.csgRate, fallback.project.csgRate, 0, 100),
      monthlyExemption: finiteNumber(project.monthlyExemption, fallback.project.monthlyExemption, 0, 1e6),
      grossPassThrough: finiteNumber(project.grossPassThrough, fallback.project.grossPassThrough, 0, 100),
      localIsEnabled: booleanValue(project.localIsEnabled),
      localIsRate: finiteNumber(project.localIsRate, fallback.project.localIsRate, 0, 100),
    },
  }
}

export function saveScenario(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function loadSavedScenario() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return null
  return normalizeState(JSON.parse(saved))
}

export function deleteSavedScenario() {
  localStorage.removeItem(STORAGE_KEY)
}
