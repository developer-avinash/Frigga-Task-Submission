import { useEffect, useState } from "react";
import { CATEGORIES } from "../utils/constants";
import { todayInputDate, toInputDate } from "../utils/format";

const emptyForm = {
  type: "expense",
  amount: "",
  category: "",
  date: todayInputDate(),
  note: "",
};

const validate = (values) => {
  const errors = {};
  if (!values.type || !["income", "expense"].includes(values.type)) {
    errors.type = "Please select a valid type.";
  }
  if (values.amount === "" || values.amount === null) {
    errors.amount = "Amount is required.";
  } else if (Number.isNaN(Number(values.amount)) || Number(values.amount) <= 0) {
    errors.amount = "Amount must be greater than 0.";
  }
  if (!values.category) {
    errors.category = "Category is required.";
  } else if (!CATEGORIES.includes(values.category)) {
    errors.category = "Please select a valid category.";
  }
  if (!values.date) {
    errors.date = "Date is required.";
  } else if (Number.isNaN(new Date(values.date).getTime())) {
    errors.date = "Please enter a valid date.";
  }
  if (values.note && values.note.length > 200) {
    errors.note = "Note cannot exceed 200 characters.";
  }
  return errors;
};

export default function TransactionForm({ onSubmit, editingTransaction, onCancelEdit, isSubmitting }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        type: editingTransaction.type,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        date: toInputDate(editingTransaction.date),
        note: editingTransaction.note || "",
      });
      setErrors({});
    } else {
      setForm((prev) => ({ ...emptyForm, date: prev.date || todayInputDate() }));
      setErrors({});
    }
  }, [editingTransaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      type: form.type,
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      note: form.note.trim(),
    };

    const ok = await onSubmit(payload);
    if (ok && !editingTransaction) {
      setForm({ ...emptyForm, date: todayInputDate() });
      setErrors({});
    }
  };

  const handleCancel = () => {
    setForm({ ...emptyForm, date: todayInputDate() });
    setErrors({});
    onCancelEdit();
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>
        {editingTransaction && (
          <button type="button" className="btn btn-secondary btn-small" onClick={handleCancel}>
            Cancel edit
          </button>
        )}
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="field">
            <span>Type <span className="req">*</span></span>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            {errors.type && <small className="field-error">{errors.type}</small>}
          </label>

          <label className="field">
            <span>Amount (INR) <span className="req">*</span></span>
            <input
              type="number"
              name="amount"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
            />
            {errors.amount && <small className="field-error">{errors.amount}</small>}
          </label>

          <label className="field">
            <span>Category <span className="req">*</span></span>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <small className="field-error">{errors.category}</small>}
          </label>

          <label className="field">
            <span>Date <span className="req">*</span></span>
            <input type="date" name="date" value={form.date} onChange={handleChange} />
            {errors.date && <small className="field-error">{errors.date}</small>}
          </label>

          <label className="field field-full">
            <span>Note (optional)</span>
            <input
              type="text"
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Add a short note"
              maxLength={200}
            />
            <div className="field-meta">
              {errors.note ? <small className="field-error">{errors.note}</small> : <span />}
              <small className="char-count">{form.note.length}/200</small>
            </div>
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : editingTransaction ? "Update Transaction" : "Add Transaction"}
          </button>
          {editingTransaction && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel} disabled={isSubmitting}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
