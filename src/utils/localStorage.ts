export const saveToLocalStorage = (key, values) => {
    if (typeof window === "undefined") {
      return;
    }
    const existing = loadFromLocalStorage(key) || {};
    const dataToSave = {
      ...existing,
      ...values,
    };
    localStorage.setItem(key, JSON.stringify(dataToSave));
  };
  
  export const loadFromLocalStorage = key => {
    if (typeof window === "undefined") {
      return null;
    }
    const stored = localStorage.getItem(key);
    if (!stored) {
      return null;
    }
    return JSON.parse(stored);
  };
  
  export const clearFromLocalStorage = key => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.removeItem(key);
  };
  