export function mapAndFormatToPeso<T extends Record<string, any>>(
  data: T[],
  keys: (keyof T)[]
): T[] {
  return data.map(item => {
    const updatedItem = { ...item };

    for (const key of keys) {
      const value = Number(item[key]);
      if (!isNaN(value)) {
        updatedItem[key] = ("₱" + value.toLocaleString("en-PH", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })) as T[typeof key];
      }
    }

    return updatedItem;
  });
}