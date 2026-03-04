export const loadData = <T>(key: string): T | null => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const saveData = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};
