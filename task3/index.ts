export const getUtcStringDate = (date?: Date): string => {
  const inputDate = date ?? new Date();
  const normalizedDate = new Date(inputDate.getTime());
  return normalizedDate.toISOString();
};
