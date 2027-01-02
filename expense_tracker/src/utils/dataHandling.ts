import { DataItem, CategorySummary, Expense, DateFormat, BarDatum, CategoryOutput, lineChartItem } from '../constants/types'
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

export function buildBarChartData(
  expenses: Expense[],
  format: DateFormat,
  now: Date = new Date(),
  colors?: { bar?: string }
): BarDatum[] {
  const barColor = colors?.bar ?? '#03369D';

  const pushBar = (result: BarDatum[], label: string, expense: number) => {
    result.push({
      value: expense,
      label,
      frontColor: barColor,
    });
  };

  switch (format) {
    case 'This week': {
      // 7 bars: last 7 days ending today
      const result: BarDatum[] = [];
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
      const result: BarDatum[] = [];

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
      const result: BarDatum[] = [];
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

function getCategoryTotals(
  expenses: Expense[], 
  { timeFilters = [], category = 'None' } = {}
): lineChartItem[] {
  const referenceDate = new Date();

  // ---- Time filter parsing -------------------------------------------------
  function getDateThreshold(filter) {
    const lower = filter.toLowerCase();

    if (lower.includes('this month')) {
      return new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1);
    }
    if (lower.includes('last month')) {
      return new Date(referenceDate.getFullYear(), referenceDate.getMonth() - 1, 1);
    }
    const monthsMatch = lower.match(/last\s+(\d+)\s+mon/);
    if (monthsMatch) {
      const months = parseInt(monthsMatch[1], 10);
      return new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth() - months,
        referenceDate.getDate()
      );
    }
    if (lower.includes('this year')) {
      return new Date(referenceDate.getFullYear(), 0, 1);
    }
    return null;
  }

  // Detect which bucketing mode to use (based on the filters provided)
  const normalizedFilters = timeFilters.map((f) => String(f).toLowerCase());
  const isThisMonth = normalizedFilters.some((f) => f.includes('this month'));
  const isLast6Mon = normalizedFilters.some((f) => /last\s+6\s+mon/.test(f));
  const isLastNMon = normalizedFilters.some((f) => /last\s+\d+\s+mon/.test(f));

  // Most restrictive (latest) start date across all time filters
  let threshold = null;
  for (const filter of timeFilters) {
    const t = getDateThreshold(filter);
    if (t && (!threshold || t > threshold)) threshold = t;
  }

  // ---- Category filter -----------------------------------------------------
  const filterByCategory =
    category != null && String(category).toLowerCase() !== 'none';
  const categoryKey = filterByCategory ? String(category).toLowerCase() : null;

  // ---- Bucketing helpers ---------------------------------------------------
  const MONTH_NAMES = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  // Weeks in the current month: w1 = days 1–7, w2 = 8–14, w3 = 15–21, w4 = 22–end
  function getWeekBucket(date) {
    const day = date.getDate();
    const week = Math.min(4, Math.ceil(day / 7)); // 1..4
    return `w${week}`;
  }

  function getMonthBucket(date: Date = new Date) {
    return MONTH_NAMES[date.getMonth()];
  }

  function getBucket(date: Date = new Date) {
    if (isThisMonth) return getWeekBucket(date);
    if (isLast6Mon || isLastNMon) return getMonthBucket(date);
    return null; // fall back to category
  }

  // ---- Aggregate -----------------------------------------------------------
  const totals = {};

  for (const expense of expenses) {
    const expenseDate = new Date(expense.expense_date);

    // Date filter
    if (threshold && expenseDate < threshold) continue;

    // Category filter
    if (filterByCategory) {
      const name = (expense.category?.name ?? '').toLowerCase();
      const id = String(expense.category?.id ?? '');
      if (name !== categoryKey && id !== categoryKey) continue;
    }

    // Determine the label
    const bucket = getBucket(expenseDate);
    const label = bucket ?? expense.category?.name ?? 'None';

    totals[label] = (totals[label] || 0) + expense.amount;
  }

  // ---- Output --------------------------------------------------------------
  // For week labels, keep w1..w4 ordering; for month labels, chronological order
  const entries = Object.entries(totals);

  if (isThisMonth) {
    entries.sort((a, b) => {
      const na = parseInt(a[0].replace('w', ''), 10);
      const nb = parseInt(b[0].replace('w', ''), 10);
      return na - nb;
    });
  } else if (isLast6Mon || isLastNMon) {
    entries.sort(
      (a, b) => MONTH_NAMES.indexOf(a[0]) - MONTH_NAMES.indexOf(b[0])
    );
  }

  return entries.map(([label, value]) => ({
    value: Math.round(value * 100) / 100,
    label,
  }));
}