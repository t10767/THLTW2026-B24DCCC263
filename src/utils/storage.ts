export const getData = (key: string) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const setData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data || []));
};

// ✅ thêm dòng này để không lỗi
export const loadData = getData;
export const saveData = setData;