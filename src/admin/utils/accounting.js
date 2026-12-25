
const STORAGE_KEY = "divineAdminRecords";

export const getRecords = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveRecord = (record) => {
  const records = getRecords();

  const existingIndex = records.findIndex(
    (item) =>
      item.category === record.category &&
      item.labId === record.labId &&
      item.date === record.date
  );

  if (existingIndex !== -1) {
    records[existingIndex] = record;
  } else {
    records.push(record);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

  return records;
};

export const calculateAmount = (value) => {
  const expression = String(value || "").trim();

  if (!expression) return 0;

  const numbers = expression.split("+").map((item) => item.trim());

  if (
    numbers.some(
      (number) => !/^\d+(\.\d{1,2})?$/.test(number)
    )
  ) {
    return null;
  }

  return numbers.reduce((total, number) => total + Number(number), 0);
};
