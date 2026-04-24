/**
 * Formats a date to a readable string (e.g., "Oct 24, 2026")
 */
export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

/**
 * Capitalizes the first letter of a string
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Returns a percentage string
 */
export const formatPercent = (value) => {
  return `${Math.round(value)}%`;
};