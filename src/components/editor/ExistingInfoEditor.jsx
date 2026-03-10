export default function ExistingInfoEditor({ initialSavings, onChange }) {
    return (
      <div style={{ marginBottom: 16 }}>
        <h3>Current</h3>
  
        <label>
          Savings As of Now : 
          <input
            type="number"
            value={initialSavings}
            onChange={e =>
              onChange(Number(e.target.value))
            }
          />
        </label>
      </div>
    );
  }  