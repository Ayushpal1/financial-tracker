export default function TimelineControls({ config, onChange, maxMonths }) {
    return (
        <div style={{ marginBottom: 16 }}>
            <h3>Timeline View</h3>

            <label>
                Start Month
                <input
                    type="range"
                    min={0}
                    max={maxMonths - 1}
                    value={config.viewStartMonth}
                    onChange={e =>
                        onChange({ ...config, viewStartMonth: Number(e.target.value) })
                    }
                />
            </label>

            <label style={{ marginLeft: 16 }}>
                No. of Years :
                <input
                    type="number"
                    min={1}
                    max={120}
                    value={config.viewLength}
                    onChange={e =>
                        onChange({ ...config, viewLength: Number(e.target.value) })
                    }
                />
            </label>
        </div>
    );
}
