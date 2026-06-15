const USER_INFORMATION_KEY = "user_information" as string;

/**
 * @description get value form localStorage
 */
export const getUserInformation = (): string | null => {
  return window.localStorage.getItem(USER_INFORMATION_KEY);
};

/**
 * @description save value into localStorage
 * @param value: string
 */
export const saveUserInformation = (value: string): void => {
  window.localStorage.setItem(USER_INFORMATION_KEY, value);
};

/**
 * @description remove value form localStorage
 */
export const destroyUserInformation = (): void => {
  window.localStorage.removeItem(USER_INFORMATION_KEY);
};

export default {
  getUserInformation,
  saveUserInformation,
  destroyUserInformation,
};
