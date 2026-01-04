const CATEGORIES = [
  "Entertainment",
  "Utilities",
  "Food",
  "Rent",
  "Transport",
  "Other"
];

export default function LineEditor({ months, transactions, onChange }) {

  const update = (id, patch) => {
    onChange(transactions.map(t =>
      t.id === id ? { ...t, ...patch } : t
    ));
  };

  const addTransaction = (type) => {
    onChange([
      ...transactions,
      {
        id: crypto.randomUUID(),
        name: type === "investment" ? "New Investment" : "New Expense",
        category: "Other",
        type,
        color: `hsl(${Math.random() * 360},70%,50%)`,
        monthly: Array(12).fill(0)
      }
    ]);
  };

  return (
    <div>
      <h3>Monthly Transactions</h3>

      {transactions.map(t => (
        <div key={t.id} style={{ marginBottom: 20 }}>
          <span style={{
            fontSize: 12,
            padding: "2px 6px",
            borderRadius: 4,
            background:
              t.type === "investment" ? "#e6f4ff" : "#fff1f0"
          }}>
            {t.type.toUpperCase()}
          </span>

          <input
            value={t.name}
            onChange={e => update(t.id, { name: e.target.value })}
          />

          <select
            value={t.category}
            onChange={e => update(t.id, { category: e.target.value })}
          >
            {CATEGORIES.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>


          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
            {months.map((m, i) => (
              <input
                key={m}
                type="number"
                value={t.monthly[i]}
                onChange={e => {
                  const copy = [...t.monthly];
                  copy[i] = Number(e.target.value);
                  update(t.id, { monthly: copy });
                }}
              />
            ))}
          </div>

        </div>
      ))}
      <button onClick={() => addTransaction("expense")}>
        ➕ Add Expense
      </button>

      <button onClick={() => addTransaction("investment")} style={{ marginLeft: 8 }}>
        ➕ Add Investment
      </button>

    </div>
  );
}
