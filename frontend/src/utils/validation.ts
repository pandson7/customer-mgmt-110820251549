export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export interface ValidationErrors {
  name?: string;
  email?: string;
}

export const validateCustomer = (name: string, email: string): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!validateRequired(name)) {
    errors.name = 'Name is required';
  }

  if (!validateRequired(email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  return errors;
};
