import { useCallback, useEffect, useMemo, useState } from "react";
import SummaryCards from "../components/SummaryCards";
import TransactionFilters, { defaultFilters } from "../components/TransactionFilters";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import {
  createTransaction,
  deleteTransaction,
  getApiErrorMessage,
  getSummary,
  getTransactions,
  updateTransaction,
} from "../services/api";

const emptySummary = { totalIncome: 0, totalExpense: 0, balance: 0 };

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(emptySummary);
  const [filters, setFilters] = useState(defaultFilters);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [banner, setBanner] = useState(null); // { type: 'success'|'error', message: string }

  const queryParams = useMemo(() => {
    const params = {};
    if (filters.type !== "all") params.type = filters.type;
    if (filters.category !== "all") params.category = filters.category;
    if (filters.month) params.month = filters.month;
    if (filters.search.trim()) params.search = filters.search.trim();
    return params;
  }, [filters]);

  const showBanner = (type, message) => {
    setBanner({ type, message });
    window.clearTimeout(showBanner._t);
    showBanner._t = window.setTimeout(() => setBanner(null), 3500);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [txRes, summaryRes] = await Promise.all([
        getTransactions(queryParams),
        getSummary(queryParams),
      ]);
      setTransactions(txRes.data || []);
      setSummary(summaryRes.data || emptySummary);
    } catch (error) {
      showBanner("error", getApiErrorMessage(error, "Failed to load transactions"));
      setTransactions([]);
      setSummary(emptySummary);
    } finally {
      setLoading(false);
    }
  }, [queryParams]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    try {
      if (editingTransaction) {
        await updateTransaction(editingTransaction._id, payload);
        showBanner("success", "Transaction updated successfully.");
        setEditingTransaction(null);
      } else {
        await createTransaction(payload);
        showBanner("success", "Transaction added successfully.");
      }
      await loadData();
      return true;
    } catch (error) {
      showBanner("error", getApiErrorMessage(error, "Failed to save transaction"));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
  };

  const handleDelete = async (transaction) => {
    const ok = window.confirm(
      `Delete this ${transaction.type} of ${transaction.category} (${transaction.amount})? This cannot be undone.`
    );
    if (!ok) return;

    setDeletingId(transaction._id);
    try {
      await deleteTransaction(transaction._id);
      if (editingTransaction?._id === transaction._id) {
        setEditingTransaction(null);
      }
      showBanner("success", "Transaction deleted successfully.");
      await loadData();
    } catch (error) {
      showBanner("error", getApiErrorMessage(error, "Failed to delete transaction"));
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <div className="page">
      <header className="header">
        <div>
          <p className="eyebrow">Personal finance</p>
          <h1>Expense Tracker</h1>
          <p className="subtitle">Track income and expenses, stay on top of your balance.</p>
        </div>
        <div className="header-meta">
          <span className="pill">MERN App</span>
        </div>
      </header>

      {banner && (
        <div className={`banner banner-${banner.type}`} role="status" aria-live="polite">
          <span>{banner.message}</span>
          <button type="button" className="banner-close" onClick={() => setBanner(null)} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}

      <SummaryCards summary={summary} />

      <div className="content-grid">
        <TransactionForm
          onSubmit={handleSubmit}
          editingTransaction={editingTransaction}
          onCancelEdit={handleCancelEdit}
          isSubmitting={isSubmitting}
        />
        <TransactionFilters
          filters={filters}
          onChange={setFilters}
          onReset={handleResetFilters}
        />
      </div>

      <TransactionList
        transactions={transactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
        deletingId={deletingId}
      />

      <footer className="footer">
        <p>Built with MongoDB, Express, React, and Node.js.</p>
      </footer>
    </div>
  );
}
