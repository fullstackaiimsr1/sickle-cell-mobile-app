// --- Reusable Regular Expressions ---
export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const alphabetOnlyRegex = /^[A-Za-z\s]+([A-Za-z\s])*$/; // Allows letters and spaces
export const alphanumericRegex = /^[a-zA-Z0-9\s.,-]+$/; // Allows letters, numbers, spaces, and basic punctuation
export const numericOnlyRegex = /^\d{1,7}$/; // Numeric only, up to 7 digits


// Validates email format and non-emptiness
export const isValidEmail = (email: string): boolean => {
  // Check if it's empty, null, undefined, or not a string
  if (!(email || typeof email !== "string" || email.trim() === "")) {
    return false;
  }
  return emailRegex.test(email.trim());
};

// Validates password length and non-emptiness
export const isValidPassword = (password: string): boolean => {
  // Check if it's empty, null, undefined, or not a string
  if (!(password || typeof password !== "string" || password.trim() === "")) {
    return false;
  }
  return password.length >= 6;
};

// Validates password confirmation match
export const validateConfirmPassword = (password: string, verifyPassword: string): string => {
  if (!verifyPassword) {
    return "Verify Password is required.";
  }
  if (password !== verifyPassword) {
    return "Passwords do not match.";
  }
  return "";
};

// Generic requirement check for standard text inputs, dropdowns, and selections
export const validateRequired = (value: string, fieldLabel: string): string => {
  if (!value || typeof value !== "string" || value.trim() === "") {
    return `${fieldLabel} is required.`;
  }
  return "";
};

// Validates fields that must contain only alphabets and spaces
export const isValidAlphabet = (value: string, fieldName: string): string => {
  if (!value || value.trim() === "") {
    return `${fieldName} is required.`;
  }
  if (!alphabetOnlyRegex.test(value.trim())) {
    return `${fieldName} must contain letters only.`;
  }
  return "";
};

// Validates alphanumeric fields
export const isValidAlphanumeric = (value: string, fieldName: string): string => {
  if (!value || value.trim() === "") {
    return `${fieldName} is required.`;
  }
  if (!alphanumericRegex.test(value.trim())) {
    return `${fieldName} contains invalid characters.`;
  }
  return "";
};

// Validates numeric fields with maximum digit constraints (e.g., up to 7 digits)
export const isValidNumericLength = (value: string, fieldName: string, maxDigits: number = 7): string => {
  if (!value || value.trim() === "") {
    return `${fieldName} is required.`;
  }
  const numericRegex = new RegExp(`^\\d{1,${maxDigits}}$`);
  if (!numericRegex.test(value.trim())) {
    return `${fieldName} must be a number up to ${maxDigits} digits.`;
  }
  return "";
};

// Generic selector/dropdown check
export const isValidSelection = (value: string, fieldName: string): string => {
  if (!value || value.trim() === "") {
    return `Please select ${fieldName}.`;
  }
  return "";
};