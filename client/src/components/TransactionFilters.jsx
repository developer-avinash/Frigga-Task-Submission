import { CATEGORIES } from "../utils/constants";

const initialFilters = {
  type: "all",
  category: "all",
  month: "",
  search: "",
};

export default function TransactionFilters({ filters, onChange, onReset }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="panel filters-panel">
      <div className="panel-header">
        <h2>Filters</h2>
        <button type="button" className="btn btn-secondary btn-small" onClick={onReset}>
          Reset
        </button>
      </div>
      <div className="filters-grid">
        <label className="field">
          <span>Type</span>
          <select name="type" value={filters.type} onChange={handleChange}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="field">
          <span>Category</span>
          <select name="category" value={filters.category} onChange={handleChange}>
            <option value="all">All</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Month</span>
          <input type="month" name="month" value={filters.month} onChange={handleChange} />
        </label>

        <label className="field field-wide">
          <span>Search note/category</span>
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="e.g. lunch, rent..."
            maxLength={100}
          />
        </label>
      </div>
    </div>
  );
}

export const defaultFilters = initialFilters;
