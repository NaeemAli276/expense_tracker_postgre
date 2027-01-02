import { DataItem, CategorySummary, Expense, DateFormat, graphDatum, CategoryOutput, Categories } from '../constants/types'
import { startOfWeek, startOfMonth, startOfYear, sumExpenseInRange, endOfMonth, endOfYear, parseDate, endOfWeek, getDateRange } from '../utils/dateHandling'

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

export function sumByCategory(  
  items: Expense[],
  format?: DateFormat,
  now: Date = new Date()
): CategoryOutput[] {

  const CATEGORY_COLORS: Record<number, string> = {
    0: '#f97316', // Food
    1: '#eab308', // Transport
    2: '#22c55e', // Shopping
    3: '#3b82f6', // Hobbies
    4: '#6366f1', // Other
  };

  const INCOME_CATEGORY_ID = 5;

  // Filter by date range if a format is provided
  let filtered = items;
  if (format) {
    const [start, end] = getDateRange(format, now);
    filtered = items.filter((item) => {
      const d = parseDate(item.expense_date);
      return d >= start && d <= end;
    });

    // console.log('items filtered by date: ', filtered.slice(0,9))

  }

  const map = new Map<number, { id: number; category: string; total: number }>();

  for (const item of filtered) {
    // Skip income rows
    if (item.category.id === INCOME_CATEGORY_ID) continue;
    if (item.category.name === 'Income') continue;

    const amount = Math.abs(item.amount);
    const existing = map.get(item.category.id);

    if (existing) {
      existing.total += amount;
    } else {
      map.set(item.category.id, {
        id: item.category.id,
        category: item.category.name,
        total: amount,
      });
    }
  }

  // console.log('items conversion: ', filtered.slice(0,9))

  // console.log('final product: ', 
  //   Array.from(map.values()).map((entry) => ({
  //   id: entry.id,
  //   value: entry.total,
  //   color: CATEGORY_COLORS[entry.id] ?? '#6366f1',
  //   category: entry.category,
  // })))

  return Array.from(map.values()).map((entry) => ({
    id: entry.id,
    value: entry.total,
    color: CATEGORY_COLORS[entry.id] ?? '#6366f1',
    category: entry.category,
  }));
}

export function buildChartData(
  expenses: Expense[],
  format: DateFormat,
  now: Date = new Date(),
  colors?: { bar?: string }
): graphDatum[] {
  const barColor = colors?.bar ?? '#03369D';

  const pushBar = (result: graphDatum[], label: string, expense: number) => {
    result.push({
      value: expense,
      label,
      frontColor: barColor,
    });
  };

  switch (format) {
    case 'This week': {
      // 7 bars: last 7 days ending today
      const result: graphDatum[] = [];
      const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

      for (let i = 6; i >= 0; i--) {
        const dayStart = new Date(now);
        dayStart.setDate(now.getDate() - i);
        dayStart.setHours(0, 0, 0, 0);
        const dayEnd = new Date(dayStart);
        dayEnd.setHours(23, 59, 59, 999);

        const label = dayLabels[dayStart.getDay()];
        const expense = sumExpenseInRange(expenses, dayStart, dayEnd);
        pushBar(result, label, expense);
      }
      return result;
    }

    case 'This month': {
      // 4 bars: last 4 weeks (each 7 days), ending today
      const result: graphDatum[] = [];

      for (let w = 3; w >= 0; w--) {
        const end = new Date(now);
        end.setDate(now.getDate() - w * 7);
        end.setHours(23, 59, 59, 999);

        const start = new Date(end);
        start.setDate(end.getDate() - 6);
        start.setHours(0, 0, 0, 0);

        const expense = sumExpenseInRange(expenses, start, end);
        pushBar(result, `W${4 - w}`, expense);
      }
      return result;
    }

    case 'Last 6 mon': {
      // 6 bars: last 6 calendar months
      const result: graphDatum[] = [];
      const base = new Date(now.getFullYear(), now.getMonth(), 1);

      for (let i = 5; i >= 0; i--) {
        const monthStart = new Date(base.getFullYear(), base.getMonth() - i, 1);
        const monthEnd = endOfMonth(monthStart);
        const label = monthStart.toLocaleString('en-US', { month: 'short' });
        const expense = sumExpenseInRange(expenses, monthStart, monthEnd);
        pushBar(result, label, expense);
      }
      return result;
    }

    default:
      return [];
  }
}
