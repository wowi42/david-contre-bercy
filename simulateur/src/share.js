import { normalizeState } from './state.js'

const SHARE_VERSION = 1
const COMPANY_FIELDS = [
  'revenue',
  'vatRate',
  'purchases',
  'purchasesVatRate',
  'vatRecoveryRate',
  'otherExpenses',
  'fiscalReintegrations',
  'otherTaxes',
  'reducedIs',
  'cfeExempt',
  'cfeBase',
  'cfeRate',
  'cvaeValueAdded',
  'salaryTaxRatio',
  'employeeThreshold',
  'atmpRate',
  'mobilityRate',
]
const EMPLOYEE_FIELDS = [
  'label',
  'grossMonthly',
  'months',
  'cadre',
  'partTime',
  'hoursPerWeek',
  'pasRate',
  'otherMonthlyCost',
]
const PROJECT_FIELDS = [
  'csgRate',
  'monthlyExemption',
  'grossPassThrough',
  'localIsEnabled',
  'localIsRate',
]
const BOOLEAN_FIELDS = new Set(['reducedIs', 'cfeExempt', 'cadre', 'partTime', 'localIsEnabled'])

function encode(value) {
  const bytes = new TextEncoder().encode(value)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')
}

function decode(value) {
  const base64 = value.replaceAll('-', '+').replaceAll('_', '/')
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function pack(record, fields) {
  return fields.map((field) => BOOLEAN_FIELDS.has(field) ? (record[field] ? 1 : 0) : record[field])
}

function unpack(values, fields) {
  if (!Array.isArray(values) || values.length !== fields.length) {
    throw new Error('Format de scénario partagé invalide.')
  }
  return Object.fromEntries(fields.map((field, index) => [
    field,
    BOOLEAN_FIELDS.has(field) ? values[index] === 1 : values[index],
  ]))
}

export function serializeScenario(state) {
  const normalized = normalizeState(state)
  const payload = {
    v: SHARE_VERSION,
    c: pack(normalized.company, COMPANY_FIELDS),
    e: normalized.employees.map((employee) => pack(employee, EMPLOYEE_FIELDS)),
    p: pack(normalized.project, PROJECT_FIELDS),
  }
  return encode(JSON.stringify(payload))
}

export function deserializeScenario(serialized) {
  const payload = JSON.parse(decode(serialized))
  if (payload?.v !== SHARE_VERSION || !Array.isArray(payload.e)) {
    throw new Error('Version de scénario partagé incompatible.')
  }
  return normalizeState({
    company: unpack(payload.c, COMPANY_FIELDS),
    employees: payload.e.map((values, index) => ({
      id: `salarie-partage-${index + 1}`,
      ...unpack(values, EMPLOYEE_FIELDS),
    })),
    project: unpack(payload.p, PROJECT_FIELDS),
  })
}

export function readSharedScenario() {
  const parameters = new URLSearchParams(window.location.hash.slice(1))
  const serialized = parameters.get('scenario')
  return serialized ? deserializeScenario(serialized) : null
}

export function writeSharedScenario(state) {
  const url = new URL(window.location.href)
  url.hash = new URLSearchParams({ scenario: serializeScenario(state) }).toString()
  window.history.replaceState({}, '', url)
}
