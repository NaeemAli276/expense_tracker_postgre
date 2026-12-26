interface DataItem {
  id: number;
  value: number;
  color: string;
  category: string;
}

export interface CategorySummary {
  category: string;
  color: string;
  total: number;
  percentage: number;
}

export function getUniqueCategories(items: DataItem[]): CategorySummary[] {
  const categoryMap = new Map<string, { category: string; color: string; total: number }>();
  let grandTotal = 0;

  for (const item of items) {
    grandTotal += item.value;

    const existing = categoryMap.get(item.category);
    if (existing) {
      existing.total += item.value;
    } else {
      categoryMap.set(item.category, {
        category: item.category,
        color: item.color,
        total: item.value,
      });
    }
  }

  return Array.from(categoryMap.values()).map((entry) => ({
    ...entry,
    percentage: grandTotal > 0 ? (entry.total / grandTotal) * 100 : 0,
  }));
}

export function formatGBP(amount: number) {

  const gbpFormatter = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  });

  if (amount < 0) {
    return `${gbpFormatter.format(amount)}`
  }
  else {
    return `+${gbpFormatter.format(amount)}`
  }

} 

export function formatDate(dateString: string) {

  const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return dateFormatter.format(date);

}