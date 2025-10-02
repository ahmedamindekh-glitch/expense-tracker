export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  description?: string; // optional if not always used
  type?: string; // optional if not always used
}
