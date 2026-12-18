export interface RegistrationData {
  name: string;
  email: string;
  phone: string;
}

const STORAGE_KEY = 'registrations';

function isRegistration(value: unknown): value is RegistrationData {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const registration = value as Record<string, unknown>;
  return typeof registration.name === 'string'
    && typeof registration.email === 'string'
    && typeof registration.phone === 'string';
}

export function getRegistrations(): RegistrationData[] {
  const storedRegistrations = window.localStorage.getItem(STORAGE_KEY);
  if (storedRegistrations === null) {
    return [];
  }

  const registrations: unknown = JSON.parse(storedRegistrations);
  if (!Array.isArray(registrations) || !registrations.every(isRegistration)) {
    throw new Error('Os dados de cadastro armazenados são inválidos.');
  }

  return registrations;
}

export function saveRegistration(registration: RegistrationData): void {
  const registrations = getRegistrations();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...registrations, registration]));
}

export function updateRegistration(index: number, registration: RegistrationData): void {
  const registrations = getRegistrations();
  if (index < 0 || index >= registrations.length) {
    throw new Error('Cadastro não encontrado.');
  }

  const updatedRegistrations = registrations.map((item, itemIndex) =>
    itemIndex === index ? registration : item
  );
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRegistrations));
}

export function removeRegistration(index: number): void {
  const registrations = getRegistrations();
  if (index < 0 || index >= registrations.length) {
    throw new Error('Cadastro não encontrado.');
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(registrations.filter((_, itemIndex) => itemIndex !== index))
  );
}