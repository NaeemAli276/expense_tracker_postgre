import { BarDatum, DateFormat, Expense } from "@/constants/types";

export function parseDate(str: string): Date {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Monday as first day of week
export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay(); // 0=Sun
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function endOfWeek(date: Date): Date {
  const s = startOfWeek(date);
  const e = new Date(s);
  e.setDate(e.getDate() + 6);
  e.setHours(23, 59, 59, 999);
  return e;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}

export function startOfYear(date: Date): Date {
  return new Date(date.getFullYear(), 0, 1);
}

export function endOfYear(date: Date): Date {
  return new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999);
}

// Sum income/expense within [start, end]
export function sumExpenseInRange(expenses: Expense[], start: Date, end: Date): number {
  let expense = 0;
  for (const e of expenses) {
    if (e.amount >= 0) continue; // skip income
    const d = parseDate(e.expense_date);
    if (d >= start && d <= end) {
      expense += Math.abs(e.amount);
    }
  }
  return expense;
}

// Returns [start, end] for the given format
export function getDateRange(format: DateFormat, now: Date): [Date, Date] {
  switch (format) {
    case 'This week': {
      // Last 7 days ending today
      const start = new Date(now);
      start.setDate(now.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      return [start, end];
    }

    case 'This month': {
      // Last 4 weeks (28 days) ending today
      const start = new Date(now);
      start.setDate(now.getDate() - 27);
      start.setHours(0, 0, 0, 0);
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      return [start, end];
    }

    case 'Last 6 mon': {
      const base = new Date(now.getFullYear(), now.getMonth(), 1);
      return [
        new Date(base.getFullYear(), base.getMonth() - 5, 1),
        endOfMonth(now),
      ];
    }

  }
}