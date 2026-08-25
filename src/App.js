import React, { useMemo, useState } from 'react';
import './App.css';
import { CALCULATORS } from './data';

const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

function buildInitialState() {
  const state = {};
  CALCULATORS.forEach((calc) => {
    state[calc.id] = calc.items.map((item) => {
      if (item.type === 'select') return 0;
      if (item.type === 'count') return 0;
      return false;
    });
  });
  return state;
}

// Cost of a single item given its current selection.
function itemCost(item, value) {
  if (item.type === 'select') return item.options[value].price;
  if (item.type === 'count') return item.unitPrice * value;
  return value ? item.price : 0;
}

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      type="button"
      className={`switch ${checked ? 'switch-on' : ''}`}
      onClick={onChange}
      aria-pressed={checked}
    >
      <span className="switch-knob" />
    </button>
  );
}

function OptionPill({ option, active, onClick }) {
  return (
    <button
      type="button"
      className={`option ${active ? 'option-active' : ''}`}
      onClick={onClick}
    >
      <span className="option-label">{option.label}</span>
      <span className="option-price">{option.price > 0 ? `+${money(option.price)}` : 'Included'}</span>
    </button>
  );
}

function CountStepper({ value, onChange, unitPrice, max }) {
  return (
    <div className="stepper">
      <button type="button" className="step-btn" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0}>
        &minus;
      </button>
      <span className="step-value">{value}</span>
      <button type="button" className="step-btn" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
        +
      </button>
      <span className="step-unit">{money(unitPrice)} / unit</span>
    </div>
  );
}

function ItemRow({ item, value, onChange }) {
  const isSelected = item.type === 'count' ? value > 0 : item.type === 'toggle' ? value : item.options[value].price > 0;
  const total = itemCost(item, value);

  return (
    <div className={`item ${isSelected ? 'item-selected' : ''}`}>
      <div className="item-head">
        <div>
          <div className="item-name">{item.name}</div>
          <div className="item-desc">{item.desc}</div>
        </div>
        <div className="item-total">{isSelected ? money(total) : '—'}</div>
      </div>

      {item.type === 'select' && (
        <div className="options">
          {item.options.map((opt, i) => (
            <OptionPill key={i} option={opt} active={value === i} onClick={() => onChange(i)} />
          ))}
        </div>
      )}

      {item.type === 'count' && (
        <CountStepper value={value} onChange={onChange} unitPrice={item.unitPrice} max={item.max} />
      )}

      {item.type === 'toggle' && (
        <div className="toggle-row">
          <ToggleSwitch checked={value} onChange={() => onChange(!value)} />
          <span className="toggle-hint">{value ? `Adds ${money(item.price)}` : `Add for ${money(item.price)}`}</span>
        </div>
      )}
    </div>
  );
}

function App() {
  const [selections, setSelections] = useState(buildInitialState);
  const [activeId, setActiveId] = useState(CALCULATORS[0].id);

  const active = CALCULATORS.find((c) => c.id === activeId);

  const { totals, grandTotal, selectedCount } = useMemo(() => {
    const totals = {};
    let grandTotal = 0;
    let selectedCount = 0;
    CALCULATORS.forEach((calc) => {
      let subtotal = 0;
      calc.items.forEach((item, i) => {
        const cost = itemCost(item, selections[calc.id][i]);
        subtotal += cost;
        if (cost > 0) selectedCount += 1;
      });
      totals[calc.id] = subtotal;
      grandTotal += subtotal;
    });
    return { totals, grandTotal, selectedCount };
  }, [selections]);

  const updateItem = (itemIndex, value) => {
    setSelections((prev) => {
      const next = { ...prev };
      next[activeId] = [...prev[activeId]];
      next[activeId][itemIndex] = value;
      return next;
    });
  };

  const resetAll = () => setSelections(buildInitialState());

  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <div className="brand-mark">PC</div>
          <div>
            <div className="brand-name">PriceEstimator</div>
            <div className="brand-sub">Instant quotes for every service</div>
          </div>
        </div>
        <div className="header-total">
          <div className="header-total-label">Estimated total</div>
          <div className="header-total-value">{money(grandTotal)}</div>
        </div>
      </header>

      <div className="layout">
        <nav className="nav">
          {CALCULATORS.map((calc) => {
            const activeNav = calc.id === activeId;
            return (
              <button
                key={calc.id}
                type="button"
                className={`nav-item ${activeNav ? 'nav-active' : ''}`}
                onClick={() => setActiveId(calc.id)}
              >
                <div className="nav-top">
                  <span className="nav-name">{calc.name}</span>
                  <span className="nav-total">{totals[calc.id] > 0 ? money(totals[calc.id]) : ''}</span>
                </div>
                <div className="nav-tagline">{calc.tagline}</div>
              </button>
            );
          })}
        </nav>

        <main className="panel">
          <div className="panel-head">
            <div>
              <h1 className="panel-title">{active.name}</h1>
              <p className="panel-tagline">{active.tagline}</p>
            </div>
            <div className="panel-subtotal">
              <span className="panel-subtotal-label">Subtotal</span>
              <span className="panel-subtotal-value">{money(totals[activeId])}</span>
            </div>
          </div>

          <div className="items">
            {active.items.map((item, i) => (
              <ItemRow key={i} item={item} value={selections[activeId][i]} onChange={(v) => updateItem(i, v)} />
            ))}
          </div>
        </main>

        <aside className="summary">
          <div className="summary-head">
            <span>Your estimate</span>
            <button type="button" className="reset" onClick={resetAll}>Reset</button>
          </div>

          <div className="summary-list">
            {CALCULATORS.map((calc) =>
              totals[calc.id] > 0 ? (
                <div className="summary-row" key={calc.id}>
                  <span>{calc.name}</span>
                  <span>{money(totals[calc.id])}</span>
                </div>
              ) : null
            )}
            {selectedCount === 0 && (
              <div className="summary-empty">Pick options to build your estimate.</div>
            )}
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span className="summary-total-value">{money(grandTotal)}</span>
          </div>

          <div className="summary-note">
            {selectedCount} selection{selectedCount === 1 ? '' : 's'} · one-time estimate
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
