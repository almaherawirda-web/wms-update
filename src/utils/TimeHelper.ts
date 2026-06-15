export function isDueDate(date: string) {
  const estDate = new Date(date);
  const today = new Date();

  estDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return estDate < today;
}

export function overdueDays(estimatedArrival: string | undefined) {
  if (!estimatedArrival) return 0;
  const diff =
    new Date().setHours(0, 0, 0, 0) -
    new Date(estimatedArrival).setHours(0, 0, 0, 0);
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}
