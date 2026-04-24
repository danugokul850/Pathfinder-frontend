/**
 * Basic Email Validation
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

/**
 * Password Strength Check (Min 6 chars)
 */
export const isSecurePassword = (password) => {
  return password && password.length >= 6;
};

/**
 * checks if a field is empty
 */
export const isNotEmpty = (value) => {
  return value && value.trim().length > 0;
};