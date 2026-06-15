const WEB_SETTING_KEY = "web_setting" as string;

/**
 * @description get value form localStorage
 */
export const getWebSetting = (): string | null => {
  return window.localStorage.getItem(WEB_SETTING_KEY);
};

/**
 * @description save value into localStorage
 * @param value: string
 */
export const saveWebSetting = (value: string): void => {
  window.localStorage.setItem(WEB_SETTING_KEY, value);
};

/**
 * @description remove value form localStorage
 */
export const destroyWebSetting = (): void => {
  window.localStorage.removeItem(WEB_SETTING_KEY);
};

export default {
  getWebSetting,
  saveWebSetting,
  destroyWebSetting,
};
