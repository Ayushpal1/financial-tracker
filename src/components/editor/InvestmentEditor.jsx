/*export default function InvestmentConfigEditor({ config, onChange }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3>Investment Growth</h3>

      <label>
        Expected Annual Return (%)
        <input
          type="number"
          value={config.annualReturnRate}
          onChange={e =>
            onChange({
              ...config,
              annualReturnRate: Number(e.target.value)
            })
          }
        />
      </label>
    </div>
  );
}
*/
export default function InvestmentConfigEditor({ investments, onChange }) {

  const update = (id, patch) => {
    onChange(
      investments.map(inv =>
        inv.id === id ? { ...inv, ...patch } : inv
      )
    );
  };

  const addInvestment = (kind) => {
    onChange([
      ...investments,
      {
        id: crypto.randomUUID(),
        type: "investment",
        investmentKind: kind, // "monthly" | "onetime"
        name: kind === "monthly" ? "Monthly SIP" : "One-time Investment",
        category: "Investment",
        amount: 0,
        startMonth: 0,
        annualReturnRate: 12
      }
    ]);
  };

  return (
    <div>
      <h3>Investments</h3>

      {investments.map(inv => (
        <div key={inv.id} style={{ marginBottom: 16 }}>
          <input
            value={inv.name}
            onChange={e => update(inv.id, { name: e.target.value })}
          />

          <select
            value={inv.investmentKind}
            onChange={e =>
              update(inv.id, { investmentKind: e.target.value })
            }
          >
            <option value="monthly">Monthly (SIP)</option>
            <option value="onetime">One-time</option>
          </select>

          <input
            type="number"
            placeholder="Amount"
            value={inv.amount}
            onChange={e =>
              update(inv.id, { amount: Number(e.target.value) })
            }
          />

          <input
            type="number"
            placeholder="Annual Return %"
            value={inv.annualReturnRate}
            onChange={e =>
              update(inv.id, { annualReturnRate: Number(e.target.value) })
            }
          />

          <label>
            Start Month (from now)
            <input
              type="number"
              min={0}
              value={inv.startMonth}
              onChange={e =>
                update(inv.id, { startMonth: Number(e.target.value) })
              }
            />
          </label>
        </div>
      ))}

      <button onClick={() => addInvestment("monthly")}>
        ➕ Add Monthly Investment
      </button>

      <button
        onClick={() => addInvestment("onetime")}
        style={{ marginLeft: 8 }}
      >
        ➕ Add One-time Investment
      </button>
    </div>
  );
}
