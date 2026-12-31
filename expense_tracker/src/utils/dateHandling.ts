import { BarDatum, DateFormat, Expense } from "@/constants/types";

function parseDate(str: string): Date {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Monday as first day of week
function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay(); // 0=Sun
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}

function startOfYear(date: Date): Date {
  return new Date(date.getFullYear(), 0, 1);
}

function endOfYear(date: Date): Date {
  return new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999);
}

// Sum income/expense within [start, end]
function sumInRange(
  expenses: Expense[],
  start: Date,
  end: Date
): { income: number; expense: number } {
  let income = 0;
  let expense = 0;
  for (const e of expenses) {
    const d = parseDate(e.expense_date);
    if (d >= start && d <= end) {
      if (e.amount >= 0) income += e.amount;
      else expense += Math.abs(e.amount);
    }
  }
  return { income, expense };
}

export function buildBarChartData(
  expenses: Expense[],
  format: DateFormat,
  now: Date = new Date(),
  colors?: { positive?: string; negative?: string }
): BarDatum[] {
  const posColor = colors?.positive ?? '#1253ed';
  const negColor = colors?.negative ?? '#03369D';

  // Helper: push a net-amount bar
  const pushNetBar = (result: BarDatum[], label: string, income: number, expense: number) => {
    const net = income - expense;
    result.push({
      value: Math.abs(net),
      label,
      frontColor: net >= 0 ? posColor : negColor,
    });
  };

  switch (format) {
    case 'This week': {
      // 7 bars: Mon ... Sun
      const result: BarDatum[] = [];
      const weekStart = startOfWeek(now);
      const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

      for (let i = 0; i < 7; i++) {
        const dayStart = new Date(weekStart);
        dayStart.setDate(weekStart.getDate() + i);
        dayStart.setHours(0, 0, 0, 0);
        const dayEnd = new Date(dayStart);
        dayEnd.setHours(23, 59, 59, 999);

        const { income, expense } = sumInRange(expenses, dayStart, dayEnd);
        pushNetBar(result, dayLabels[i], income, expense);
      }
      return result;
    }

    case 'This month': {
      // 4 bars: W1 ... W4 (days 1-7, 8-14, 15-21, 22-end)
      const result: BarDatum[] = [];
      const monthStart = startOfMonth(now);
      const monthEnd = endOfMonth(now);

      const ranges: [number, number][] = [
        [1, 7],
        [8, 14],
        [15, 21],
        [22, monthEnd.getDate()],
      ];

      ranges.forEach(([fromDay, toDay], idx) => {
        const s = new Date(monthStart.getFullYear(), monthStart.getMonth(), fromDay, 0, 0, 0, 0);
        const e = new Date(monthStart.getFullYear(), monthStart.getMonth(), toDay, 23, 59, 59, 999);
        const { income, expense } = sumInRange(expenses, s, e);
        pushNetBar(result, `W${idx + 1}`, income, expense);
      });
      return result;
    }

    case 'Last 6 months': {
      // 6 bars: last 6 calendar months
      const result: BarDatum[] = [];
      const base = new Date(now.getFullYear(), now.getMonth(), 1);

      for (let i = 5; i >= 0; i--) {
        const monthStart = new Date(base.getFullYear(), base.getMonth() - i, 1);
        const monthEnd = endOfMonth(monthStart);
        const label = monthStart.toLocaleString('en-US', { month: 'short' });
        const { income, expense } = sumInRange(expenses, monthStart, monthEnd);
        pushNetBar(result, label, income, expense);
      }
      return result;
    }

    case 'This year': {
      // 12 bars: Jan ... Dec
      const result: BarDatum[] = [];
      const year = now.getFullYear();

      for (let m = 0; m < 12; m++) {
        const monthStart = new Date(year, m, 1);
        const monthEnd = endOfMonth(monthStart);
        const label = monthStart.toLocaleString('en-US', { month: 'short' });
        const { income, expense } = sumInRange(expenses, monthStart, monthEnd);
        pushNetBar(result, label, income, expense);
      }
      return result;
    }

    default:
      return [];
  }
}