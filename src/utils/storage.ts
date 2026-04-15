export const getData = (key: string) => {
  const value = localStorage.getItem(key);
  if (value === null) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

export const setData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const loadData = getData;
export const saveData = setData;