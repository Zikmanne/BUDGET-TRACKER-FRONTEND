import { useEffect, useState } from "react";
import '../../styles/CreatePlan.css';

// Money is handled as decimals with two places (e.g. 1500.50).
// Sums are done in whole kobo internally so there are no rounding errors.
// TODO: swap these two helpers for src/utils/formatMoney.js once the team adds it.
const toKobo = (value) => {
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
};
const naira = (kobo) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(
    kobo / 100
  );

// Segment shades for the allocation bar (greys only, red is reserved for "over")
const SHADES = ["#FFFFFF", "#C9C9CE", "#9A9AA1", "#E8E8EC", "#6B6B72", "#B4B4BA"];

const starterCategories = [
  { id: 1, name: "Feeding", budget: "" },
  { id: 2, name: "Transportation", budget: "" },
  { id: 3, name: "Internet", budget: "" },
  { id: 4, name: "Housing support", budget: "" },
];

// Hard-coded mode: there is no backend, so the saved plan is kept here, in memory.
// It survives moving between pages, but a browser refresh clears it.
let savedPlan = null;

const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M6 6l1 14h10l1-14" />
    <path d="M10 11v5M14 11v5" />
  </svg>
);

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export default function CreatePlan() {
  // If a plan was already saved, open the page with it, read-only
  const [income, setIncome] = useState(savedPlan ? savedPlan.income : "");
  const [categories, setCategories] = useState(
    savedPlan ? savedPlan.categories : starterCategories
  );
  const [locked, setLocked] = useState(savedPlan !== null);
  const [saved, setSaved] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // The green tick closes by itself after a moment
  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), 2400);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const incomeKobo = toKobo(income);
  const allocatedKobo = categories.reduce((sum, c) => sum + toKobo(c.budget), 0);
  const unallocatedKobo = incomeKobo - allocatedKobo;
  const isOver = unallocatedKobo < 0;
  const allocatedPct =
    incomeKobo > 0 ? Math.round((allocatedKobo / incomeKobo) * 100) : 0;

  const hasEmptyName = categories.some((c) => c.name.trim() === "");
  const canSave =
    incomeKobo > 0 && categories.length > 0 && !isOver && !hasEmptyName;

  let status = { label: "Start planning", tone: "neutral" };
  if (incomeKobo > 0) {
    if (isOver) status = { label: "Over-allocated", tone: "over" };
    else if (unallocatedKobo === 0 && allocatedKobo > 0)
      status = { label: "Fully allocated", tone: "done" };
    else status = { label: "In progress", tone: "neutral" };
  }
  if (locked) status = { label: "Locked", tone: "done" };

  const touch = () => setSaved(false);

  const updateCategory = (id, field, value) => {
    if (locked) return;
    touch();
    setCategories((list) =>
      list.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const addCategory = () => {
    if (locked) return;
    touch();
    setCategories((list) => [
      ...list,
      { id: Date.now(), name: "", budget: "" },
    ]);
  };

  const removeCategory = (id) => {
    if (locked) return;
    touch();
    setCategories((list) => list.filter((c) => c.id !== id));
  };

  const handleSave = () => {
    if (!canSave || locked) return;
    const plan = {
      income: incomeKobo / 100,
      categories: categories.map((c) => ({
        name: c.name.trim(),
        budget: toKobo(c.budget) / 100,
      })),
    };

    console.log("Plan ready to send to the backend:", plan);

    // Remember the plan so the page opens locked next time
    savedPlan = { income, categories };
    setSaved(true);
    setLocked(true);
    setShowSuccess(true);          // big green tick in the middle of the screen
  };

  return (
    <div className="plan-page">
      <header className="plan-header">
        <h1>Create plan</h1>
        <p>Decide where this month's income goes before you spend it.</p>
      </header>

      {locked && !showSuccess && (
        <p className="plan-locked-note" role="status">
          You already have a plan for this month. It is shown below for
          reference. You can't create another plan or change it.
        </p>
      )}

      {/* Hero summary */}
      <section className="plan-hero" aria-label="Plan summary">
        <div className="hero-top">
          <label htmlFor="income" className="hero-label">
            Monthly income
          </label>
          <span className={`pill pill-${status.tone}`}>{status.label}</span>
        </div>

        <div className="income-field">
          <span aria-hidden="true">₦</span>
          <input
            id="income"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={income}
            readOnly={locked}
            onChange={(e) => {
              touch();
              setIncome(e.target.value);
            }}
          />
        </div>


        <div
          className={`alloc-bar ${isOver ? "is-over" : ""}`}
          role="img"
          aria-label={`${allocatedPct}% of income allocated`}
        >
          {!isOver &&
            incomeKobo > 0 &&
            categories.map((c, i) => {
              const k = toKobo(c.budget);
              if (!k) return null;
              return (
                <span
                  key={c.id}
                  style={{
                    width: `${(k / incomeKobo) * 100}%`,
                    background: SHADES[i % SHADES.length],
                  }}
                />
              );
            })}
        </div>

        <dl className="hero-stats">
          <div className="stat">
            <dt>Allocated</dt>
            <dd>{naira(allocatedKobo)}</dd>
          </div>
          <div className="stat">
            <dt>Unallocated</dt>
            <dd className={isOver ? "is-over" : ""}>{naira(unallocatedKobo)}</dd>
          </div>
          <div className="stat">
            <dt>Income planned</dt>
            <dd>{allocatedPct}%</dd>
          </div>
        </dl>

        {incomeKobo === 0 && !locked && (
          <p className="hero-note">
            Enter your monthly income to start planning.
          </p>
        )}
        {isOver && (
          <p className="hero-note is-over" role="alert">
            Over by {naira(Math.abs(unallocatedKobo))}. Lower a category budget
            or raise your income.
          </p>
        )}
      </section>

      {/* Categories */}
      <section className="plan-panel" aria-label="Categories">
        <div className="panel-head">
          <h2>
            Categories <span className="count">{categories.length}</span>
          </h2>
          <button
            type="button"
            className="btn-primary"
            onClick={addCategory}
            disabled={locked}
          >
            <PlusIcon /> Add category
          </button>
        </div>

        {categories.length === 0 && (
          <p className="plan-empty">
            No categories yet. Add one to start splitting your income.
          </p>
        )}

        <ul className="cat-list">
          {categories.map((c) => {
            const k = toKobo(c.budget);
            const pct = incomeKobo > 0 ? (k / incomeKobo) * 100 : 0;
            return (
              <li key={c.id} className="cat-card">
                <span className="cat-avatar" aria-hidden="true">
                  {(c.name.trim()[0] || "?").toUpperCase()}
                </span>

                <input
                  className="cat-name"
                  type="text"
                  aria-label="Category name"
                  placeholder="Category name"
                  value={c.name}
                  readOnly={locked}
                  onChange={(e) => updateCategory(c.id, "name", e.target.value)}
                />

                <div className="money-box">
                  <span aria-hidden="true">₦</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    aria-label={`Budget for ${c.name || "category"}`}
                    placeholder="0.00"
                    value={c.budget}
                    readOnly={locked}
                    onChange={(e) =>
                      updateCategory(c.id, "budget", e.target.value)
                    }
                  />
                </div>

                {!locked && (
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => removeCategory(c.id)}
                    aria-label={`Delete ${c.name || "category"}`}
                  >
                    <TrashIcon />
                  </button>
                )}

                <div className="cat-meter">
                  <div className="meter-track">
                    <span style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                  <span className="share-pill">{Math.round(pct)}% of income</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Sticky action bar */}
      <div className="plan-bar">
        <div className="bar-figure">
          <span>{isOver ? "Over by" : "Left to allocate"}</span>
          <strong className={isOver ? "is-over" : ""}>
            {naira(Math.abs(unallocatedKobo))}
          </strong>
        </div>

        <div className="bar-actions">
          {hasEmptyName && !locked && (
            <span className="bar-hint">Name every category to save.</span>
          )}
          {canSave && !locked && (
            <span className="bar-hint">Saving locks your plan for this month.</span>
          )}
          <button
            type="button"
            className="btn-primary btn-lg"
            onClick={handleSave}
            disabled={!canSave || locked}
          >
            {locked ? "Plan locked" : "Save plan"}
          </button>
        </div>
      </div>

      {/* "Plan saved": big green tick in the middle of the screen */}
      {showSuccess && (
        <div
          className="plan-saved-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-saved-title"
          onClick={() => setShowSuccess(false)}
        >
          <svg className="plan-saved-svg" viewBox="0 0 52 52" aria-hidden="true">
            <circle className="plan-saved-disc" cx="26" cy="26" r="26" />
            <path className="plan-saved-check" d="M14 27l8 8 16-17" />
          </svg>
          <h2 id="plan-saved-title" className="plan-saved-title">
            Plan saved
          </h2>
          <p className="plan-saved-text">Your plan for this month is locked.</p>
        </div>
      )}
    </div>
  );
}
