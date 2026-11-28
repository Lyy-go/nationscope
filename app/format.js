// Number and text formatting for NationScope. Every formatter is pure:
// the same input always gives the same string, so the tables, the country
// pages and the compare page can never disagree about a figure.

export function formatMillions(value) {
  return `${value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}m`;
}

export function formatMoneyBillions(value) {
  if (value >= 1000) {
    return `$${(value / 1000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}tn`;
  }
  return `$${value.toLocaleString('en-US')}bn`;
}

export function formatMoney(value) {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

export function formatYears(value) {
  return `${value.toFixed(1)} yrs`;
}

export function formatPercent(value, digits = 1) {
  return `${value.toFixed(digits)}%`;
}

// Format one indicator value the way its own column does.
export function formatValue(indicator, value) {
  switch (indicator.format) {
    case 'millions':
      return formatMillions(value);
    case 'money-billions':
      return formatMoneyBillions(value);
    case 'money':
      return formatMoney(value);
    case 'years':
      return formatYears(value);
    default:
      return String(value);
  }
}

// "India is 4.3× Nigeria" style comparison line for the compare page.
export function timesLine(aValue, bValue) {
  if (bValue === 0) return '';
  const ratio = aValue / bValue;
  if (ratio >= 1) return `${ratio.toFixed(1)}×`;
  return `1/${(1 / ratio).toFixed(1)}×`;
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
