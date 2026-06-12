export const setStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
};
export const getStorage = (key, defaultValue) => {
  try {
    return localStorage.getItem(key) || defaultValue;
  } catch (e) {
    return defaultValue;
  }
};
