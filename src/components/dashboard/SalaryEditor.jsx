export default function SalaryEditor({ salary, onChange }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3>Salary</h3>

      <label>
        Monthly Salary ₹
        <input
          type="number"
          value={salary.monthlySalary}
          onChange={e =>
            onChange({ ...salary, monthlySalary: Number(e.target.value) })
          }
        />
      </label>

      <label>
        Yearly Increment %
        <input
          type="number"
          value={salary.yearlyIncrementRate}
          onChange={e =>
            onChange({ ...salary, yearlyIncrementRate: Number(e.target.value) })
          }
        />
      </label>

      <label>
        PF : 
        <input
          type="number"
          value={salary.pf}
          onChange={e =>
            onChange({ ...salary, pf: Number(e.target.value) })
          }
        />
      </label>

      <label style={{ marginLeft: 12 }}>
        Start Month
        <select
          value={salary.startMonthIndex}
          onChange={e =>
            onChange({ ...salary, startMonthIndex: Number(e.target.value) })
          }
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <option key={i} value={i}>
              Month {i + 1}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
