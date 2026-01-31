import type { FlockOption, FlockValues, Mode, Values } from './util.type.ts';

export const phoneRegex = /^(?:\+234|0)[7-9][0-1]\d{8}$/;
export const emailRegex = /\S+@\S+\.\S+/;
export const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export type FormValues = {
  email?: string;
  name?: string;
  password?: string;
  confirmationCode?: string;
  phone?: string;
};

export const validate = (
  type: Mode | FlockOption,
  values: Values,
  field?: string,
  currentValue?: string,
) => {
  const { email, password, confirmPassword, firstName, lastName, phone } =
    values;
  const newErrors: Record<string, string> = {};
  const isEmpty = (value?: string) => !value || !value.trim();

  // reset only the field being validated (so old error messages disappear if fixed)
  if (field) delete newErrors[field];

  // Dynamic lookup: use currentValue if provided, otherwise use state
  const getValue = (name: string, fallback: string | undefined) =>
    field === name && currentValue !== undefined ? currentValue : fallback;

  if (type === 'signin') {
    const emailVal = getValue('email', email) ?? '';
    if ((!field || field === 'email') && isEmpty(emailVal)) {
      newErrors.email = 'Email is required';
    } else if ((!field || field === 'email') && !emailRegex.test(emailVal)) {
      newErrors.email = 'Enter a valid email';
    }

    const passwordVal = getValue('password', password) ?? '';
    if ((!field || field === 'password') && isEmpty(passwordVal)) {
      newErrors.password = 'Password is required';
    } else if (
      (!field || field === 'password') &&
      !passwordRegex.test(passwordVal)
    ) {
      newErrors.password =
        'Password must be at least 8 characters, include uppercase, lowercase, number, and special character';
    }
  }

  if (type === 'signup') {
    const emailVal = getValue('email', email) ?? '';
    if ((!field || field === 'email') && isEmpty(emailVal)) {
      newErrors.email = 'Email is required';
    } else if ((!field || field === 'email') && !emailRegex.test(emailVal)) {
      newErrors.email = 'Enter a valid email';
    }

    const firstNameVal = getValue('firstName', firstName);
    if ((!field || field === 'firstName') && isEmpty(firstNameVal))
      newErrors.firstName = 'First Name is required';

    const lastNameVal = getValue('lastName', lastName);
    if ((!field || field === 'lastName') && isEmpty(lastNameVal))
      newErrors.lastName = 'Last Name is required';

    const passwordVal = getValue('password', password) ?? '';
    if ((!field || field === 'password') && isEmpty(passwordVal)) {
      newErrors.password = 'Password is required';
    } else if (
      (!field || field === 'password') &&
      !passwordRegex.test(passwordVal)
    ) {
      newErrors.password =
        'Password must be at least 8 characters, include uppercase, lowercase, number, and special character';
    }

    const confirmPasswordVal =
      getValue('confirmPassword', confirmPassword) ?? '';
    if (
      (!field || field === 'confirmPassword') &&
      isEmpty(confirmPasswordVal)
    ) {
      newErrors.confirmPassword = 'Confirm Password is required';
    } else if (
      (!field || field === 'confirmPassword') &&
      confirmPasswordVal !== passwordVal
    ) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    const phoneVal = getValue('phone', phone) ?? '';
    if ((!field || field === 'phone') && isEmpty(phoneVal)) {
      newErrors.phone = 'Phone is required';
    } else if ((!field || field === 'phone') && !phoneRegex.test(phoneVal)) {
      newErrors.phone = 'Phone must be 11 digits';
    }
  }
  return newErrors;
};

export const validateRequests = (
  type: FlockOption,
  values: FlockValues,
  field?: string,
  currentValue?: string,
) => {
  const {
    flockType,
    flockName,
    birdType,
    existingFlockId,
    breed,
    ageInDays,
    ageInWeeks,
    expectedDOB,
    quantity,
    healthStatus,
    question,
  } = values;
  const newErrors: Record<string, string> = {};
  const isEmpty = (value?: string | number) => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'number') return isNaN(value);
    return value.trim().length === 0;
  };

  // reset only the field being validated (so old error messages disappear if fixed)
  if (field) delete newErrors[field];

  // Dynamic lookup: use currentValue if provided, otherwise use state
  const getValue = (name: string, fallback: string | undefined) =>
    field === name && currentValue !== undefined ? currentValue : fallback;

  if (type === 'existing') {
    const existingFlockIdVal =
      getValue('existingFlockId', existingFlockId) ?? '';
    if (
      (!field || field === 'existingFlockId') &&
      isEmpty(existingFlockIdVal)
    ) {
      newErrors.existingFlockId = 'Please select an existing flock';
    }

    const questionVal = getValue('question', question) ?? '';
    if ((!field || field === 'question') && isEmpty(questionVal)) {
      newErrors.question = 'Please drop in your Question';
    }
  }

  if (type === 'new') {
    const flockTypeVal = getValue('flockType', flockType) ?? '';
    if ((!field || field === 'flockType') && isEmpty(flockTypeVal)) {
      newErrors.flockType = 'Flock Type is required';
    }

    const flockNameVal = getValue('flockName', flockName) ?? '';
    if ((!field || field === 'flockName') && isEmpty(flockNameVal)) {
      newErrors.flockName = 'Suggest a Flock Name';
    }

    const birdTypeVal = getValue('birdType', birdType) ?? '';
    if ((!field || field === 'birdType') && isEmpty(birdTypeVal)) {
      newErrors.birdType = 'Please supply the type';
    }

    const breedVal = getValue('breed', breed) ?? '';
    if ((!field || field === 'breed') && isEmpty(breedVal)) {
      newErrors.breed = 'What breed is the flock?';
    }

    if ((!field || field === 'ageInDays') && !Number(ageInDays)) {
      newErrors.ageInDays = 'How old is the flock in days?';
    }

    const ageInWeeksVal = getValue('ageInWeeks', ageInWeeks) ?? '';
    if ((!field || field === 'ageInWeeks') && isEmpty(ageInWeeksVal)) {
      newErrors.ageInWeeks = 'Age in Weeks is required';
    } else if (!numberRegex.test(String(ageInDays))) {
      newErrors.quantity = 'Age In Days can only be a number';
    }

    const expectedDOBVal = getValue('expectedDOB', expectedDOB) ?? '';
    if ((!field || field === 'expectedDOB') && isEmpty(expectedDOBVal)) {
      newErrors.expectedDOB = 'Expected DOB is required';
    }

    if ((!field || field === 'quantity') && !Number(quantity)) {
      newErrors.quantity = 'How many animals make up this the flock?';
    } else if (!numberRegex.test(String(quantity))) {
      newErrors.quantity = 'Quantity can only be a number';
    }

    const healthStatusVal = getValue('healthStatus', healthStatus) ?? '';
    if ((!field || field === 'healthStatus') && isEmpty(healthStatusVal)) {
      newErrors.healthStatus = 'Health Status is required';
    }

    const questionVal = getValue('question', question) ?? '';
    if ((!field || field === 'question') && isEmpty(questionVal)) {
      newErrors.question = 'Please drop in your Question';
    }
  }

  return newErrors;
};
export const numberRegex = /^(0|[1-9][0-9]*)$/;
// export const ageInWeeks = (ageInDays: any) =>
//   `${Math.floor((ageInDays || 0) / 7)} weeks, ${(ageInDays || 0) % 7} days`;
export const ageInWeeks = (ageInDays: number = 0) => {
  const weeks = Math.floor(ageInDays / 7);
  const days = ageInDays % 7;

  const parts = [];

  if (weeks > 0) {
    parts.push(`${weeks} week${weeks > 1 ? 's' : ''}`);
  }

  if (days > 0) {
    parts.push(`${days} day${days > 1 ? 's' : ''}`);
  }

  return parts.length > 0 ? parts.join(', ') : '0 days';
};
