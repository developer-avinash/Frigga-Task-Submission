import { formatCurrency, formatDate } from "../utils/format";

export default function TransactionList({ transactions, onEdit, onDelete, loading, deletingId }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Transactions</h2>
        <span className="muted">{transactions.length} record(s)</span>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="spinner" aria-hidden="true" />
          <p>Loading transactions...</p>
        </div>
      ) : transactions.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">No transactions found</p>
          <p className="muted">Add a transaction or adjust your filters.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Note</th>
                <th className="align-right">Amount</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id}>
                  <td data-label="Date">{formatDate(t.date)}</td>
                  <td data-label="Type">
                    <span className={`badge badge-${t.type}`}>
                      {t.type === "income" ? "Income" : "Expense"}
                    </span>
                  </td>
                  <td data-label="Category">{t.category}</td>
                  <td data-label="Note" className="note-cell" title={t.note || ""}>
                    {t.note || <span className="muted">—</span>}
                  </td>
                  <td data-label="Amount" className={`align-right amount amount-${t.type}`}>
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount)}
                  </td>
                  <td data-label="Actions" className="align-right actions-cell">
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={() => onEdit(t)}
                      disabled={deletingId === t._id}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-small"
                      onClick={() => onDelete(t)}
                      disabled={deletingId === t._id}
                    >
                      {deletingId === t._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
