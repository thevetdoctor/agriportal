export type Mode = 'signup' | 'signin' | 'confirm';
export type UserFormProps = {
  mode: Mode;
  onSuccess: () => void;
  handleMode: (val: Mode) => void;
};
export type Props = {
  label: string;
  name: string;
  value: string | number;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  allowTogglePassword?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
export interface TextareaProps {
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export type Values = {
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  firstName: string;
  lastName: string;
  confirmationCode: string | undefined;
  confirmError?: any;
};

export type FlockOption = 'existing' | 'new';

export type FlockValues = {
  flockOption: FlockOption;
  existingFlockId?: string;
  flockType?: 'Poultry' | 'Other Livestock';
  flockName?: string;
  birdType?: string;
  quantity?: number;
  ageInDays?: number;
  ageInWeeks?: string;
  expectedDOB?: string;
  healthStatus?: string;
  breed?: string;
  question?: string;
};

export type Flock = {
  id: string;
  flockName: string;
  flockType: 'Poultry' | 'Other Livestock';
  type: string;
  age: string;
  createdAt: string;
  breed: string;
  quantity: string;
  ageInDays: number;
  healthStatus: 'healthy' | 'attention' | 'critical';
  lastQuestionDate?: string;
};

export type FlockDetails = {
  id: string;
  flockName: string;
  flockType: 'Poultry' | 'Other Livestock';
  type: string;
  ageInDays: number;
  breed: string;
  quantity: string;
  healthStatus: 'healthy' | 'attention' | 'critical';
  createdAt: string | number;
};
