const eurosFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const preciseEurosFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatEuros(value, precise = false) {
  const amount = Number.isFinite(value) && Math.abs(value) >= (precise ? 0.005 : 0.5) ? value : 0
  return (precise ? preciseEurosFormatter : eurosFormatter).format(amount)
}

export function formatPercent(value, digits = 1) {
  const amount = Number.isFinite(value) ? value : 0
  return `${new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(amount)} %`
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export function documentationUrl(rule) {
  return `https://mon-entreprise.urssaf.fr/documentation/${encodeURIComponent(rule).replaceAll('%20.%20', '/')}`
}
