export const rentStatusLabel = (status: string): string => ({
  UPCOMING: 'Upcoming',
  DUE: 'Due today',
  GRACE_PERIOD: 'In grace period',
  OVERDUE: 'Overdue',
  PAID: 'Paid',
}[status] ?? status);

export const displayRentDate = (date: string): string => new Date(`${date}T00:00:00`).toLocaleDateString();

export const displayRentPeriod = (period: string): string => {
  const [year, month] = period.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
};
