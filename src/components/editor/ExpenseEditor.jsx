const EXPENSE_CATEGORIES = [
  "Rent",
  "Food",
  "Utilities",
  "Transport",
  "Entertainment",
  "Health",
  "Other"
];

export default function ExpenseEditor({ expenses, onChange }) {

  const update = (id, patch) => {
    onChange(
      expenses.map(exp =>
        exp.id === id ? { ...exp, ...patch } : exp
      )
    );
  };

  const updateMonthlyValue = (id, monthIndex, value) => {
    const expense = expenses.find(e => e.id === id);
    const updatedMonthly = [...expense.monthly];
    updatedMonthly[monthIndex] = Number(value);

    update(id, { monthly: updatedMonthly });
  };

  const addExpense = () => {
    onChange([
      ...expenses,
      {
        id: crypto.randomUUID(),
        type: "expense",
        name: "New Expense",
        category: "Other",
        monthly: Array(12).fill(0)
      }
    ]);
  };

  const removeExpense = (id) => {
    onChange(expenses.filter(e => e.id !== id));
  };

  return (
    <div>
      <h3>Monthly Expenses</h3>

      {expenses.map(exp => (
        <div
          key={exp.id}
          style={{
            border: "1px solid #ddd",
            padding: 12,
            marginBottom: 16,
            borderRadius: 6
          }}
        >
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <input
              value={exp.name}
              onChange={e =>
                update(exp.id, { name: e.target.value })
              }
              placeholder="Expense name"
            />

            <select
              value={exp.category}
              onChange={e =>
                update(exp.id, { category: e.target.value })
              }
            >
              {EXPENSE_CATEGORIES.map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button onClick={() => removeExpense(exp.id)}>
              ❌
            </button>
          </div>

          {/* Monthly pattern editor */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: 6
            }}
          >
            {[
              "Jan","Feb","Mar","Apr","May","Jun",
              "Jul","Aug","Sep","Oct","Nov","Dec"
            ].map((m, i) => (
              <label key={m} style={{ fontSize: 12 }}>
                {m}
                <input
                  type="number"
                  value={exp.monthly[i]}
                  onChange={e =>
                    updateMonthlyValue(exp.id, i, e.target.value)
                  }
                />
              </label>
            ))}
          </div>
        </div>
      ))}

      <button onClick={addExpense}>
        ➕ Add Expense
      </button>
    </div>
  );
}
