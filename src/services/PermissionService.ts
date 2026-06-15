const PERMISSION_KEY = "permissions" as string;

/**
 * @description get value form localStorage
 */
export const getPermission = (): string | null => {
  return window.localStorage.getItem(PERMISSION_KEY);
};

/**
 * @description save value into localStorage
 * @param value: string
 */
export const savePermission = (value: string): void => {
  window.localStorage.setItem(PERMISSION_KEY, value);
};

/**
 * @description remove value form localStorage
 */
export const destroyPermission = (): void => {
  window.localStorage.removeItem(PERMISSION_KEY);
};

export default {
  getPermission,
  savePermission,
  destroyPermission,
};
