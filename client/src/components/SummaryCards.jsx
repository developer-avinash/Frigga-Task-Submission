import { formatCurrency } from "../utils/format";

export default function SummaryCards({ summary }) {
  const { totalIncome = 0, totalExpense = 0, balance = 0 } = summary || {};

  return (
    <div className="summary-grid">
      <div className="summary-card income">
        <p className="summary-label">Total Income</p>
        <p className="summary-value">{formatCurrency(totalIncome)}</p>
      </div>
      <div className="summary-card expense">
        <p className="summary-label">Total Expense</p>
        <p className="summary-value">{formatCurrency(totalExpense)}</p>
      </div>
      <div className={`summary-card balance ${balance < 0 ? "negative" : ""}`}>
        <p className="summary-label">Balance</p>
        <p className="summary-value">{formatCurrency(balance)}</p>
      </div>
    </div>
  );
}
