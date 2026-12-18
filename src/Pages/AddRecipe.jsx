import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { LuImagePlus } from "react-icons/lu";
import { api } from "../api/api";
import "../styles/AddRecipe.css";

const CATEGORIES = ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack"];
const LEVELS = ["Easy", "Medium", "Hard"];

export default function AddRecipe() {
  const navigate = useNavigate();
  const fileRef = useRef();

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    difficulty: "",
    prepTime: "",
    cookTime: "",
    servings: "",
    tip: "",
  });
  const [ingredients, setIngredients] = useState([
    { qty: "", unit: "", name: "" },
    { qty: "", unit: "", name: "" },
    { qty: "", unit: "", name: "" },
  ]);
  const [steps, setSteps] = useState(["", "", ""]);
  const [image, setImage] = useState(null); // data URL للمعاينة
  const [dragging, setDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const setField = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  /* ---------- الصورة ---------- */
  function handleFile(file) {
    if (!file) return;
    if (!/^image\/(jpeg|png)$/.test(file.type)) {
      toast.error("Please choose a JPG or PNG photo");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("The photo must be 10 MB or smaller");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  }

  /* ---------- المكونات ---------- */
  const updateIngredient = (i, key, value) =>
    setIngredients((list) =>
      list.map((row, idx) => (idx === i ? { ...row, [key]: value } : row))
    );
  const addIngredient = () =>
    setIngredients((l) => [...l, { qty: "", unit: "", name: "" }]);
  const removeIngredient = (i) =>
    setIngredients((l) => l.filter((_, idx) => idx !== i));

  /* ---------- الخطوات ---------- */
  const updateStep = (i, value) =>
    setSteps((l) => l.map((s, idx) => (idx === i ? value : s)));
  const addStep = () => setSteps((l) => [...l, ""]);
  const removeStep = (i) => setSteps((l) => l.filter((_, idx) => idx !== i));

  function closePage() {
    navigate("/dashboard");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanIngredients = ingredients
      .filter((r) => r.name.trim())
      .map((r) => [r.qty, r.unit, r.name].filter(Boolean).join(" ").trim());
    const cleanSteps = steps.map((s) => s.trim()).filter(Boolean);

    if (cleanIngredients.length === 0) {
      toast.error("Add at least one ingredient");
      return;
    }
    if (cleanSteps.length === 0) {
      toast.error("Add at least one step");
      return;
    }

    const newRecipe = {
      name: form.name,
      description: form.description,
      mealType: [form.category],
      difficulty: form.difficulty,
      prepTimeMinutes: Number(form.prepTime),
      cookTimeMinutes: Number(form.cookTime),
      servings: Number(form.servings),
      ingredients: cleanIngredients,
      instructions: cleanSteps,
      tip: form.tip,
      image,
    };

    try {
      setIsSaving(true);
      await api.post("/recipes/add", newRecipe);
      toast.success("Recipe saved");
      closePage();
    } catch (error) {
      console.log(error);
      toast.error("Could not save the recipe");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="ar-page">
      <form className="ar-wrap" onSubmit={handleSubmit}>
        <header className="ar-head">
          <p className="ar-crumb">LEZZORA / <Link className="link"  to="/dashboard">ADMIN DASHBOARD</Link> / Add Recipe</p>
          <h1 className="ar-title">Add your next favorite recipe.</h1>
          <p className="ar-lead">
            Share something delicious with the Lezzora community. Make it yours.
          </p>
        </header>

        <div className="ar-top">
          {/* ===== Photo ===== */}
          <section className="ar-card">
            <h2 className="ar-h2">The first bite is visual.</h2>
            <p className="ar-sub">Add a photo that makes people hungry.</p>

            <div
              className={`ar-drop ${dragging ? "is-dragging" : ""} ${
                image ? "has-image" : ""
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleFile(e.dataTransfer.files[0]);
              }}
            >
              {image ? (
                <>
                  <img src={image} alt="Recipe preview" />
                  <button
                    type="button"
                    className="ar-btn-light"
                    onClick={() => fileRef.current.click()}
                  >
                    Change photo
                  </button>
                </>
              ) : (
                <>
                  <LuImagePlus size={28} className="ar-drop-icon" />
                  <strong>Drop your photo here</strong>
                  <span>or choose a file from your device</span>
                  <button
                    type="button"
                    className="ar-btn-light"
                    onClick={() => fileRef.current.click()}
                  >
                    Choose photo
                  </button>
                </>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg"
                hidden
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </div>

            <p className="ar-hint">
              JPG or PNG · Up to 10 MB
              <br />
              Landscape photos work best (4:3).
            </p>
          </section>

          {/* ===== Basics ===== */}
          <section className="ar-card">
            <h2 className="ar-h2">
              <span className="ar-num">01</span> The basics
            </h2>
            <p className="ar-sub">Every great recipe starts with a good story.</p>

            <div className="ar-field">
              <label htmlFor="name">Recipe title *</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={setField}
                placeholder="e.g. Sunday’s favorite roast chicken"
                required
              />
            </div>

            <div className="ar-field">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                rows={3}
                value={form.description}
                onChange={setField}
                placeholder="What makes this recipe special? Tell us about the flavors, the memories, or the little twist you love."
                required
              />
            </div>

            <div className="ar-row ar-row--2">
              <div className="ar-field">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={setField}
                  required
                >
                  <option value="" disabled>
                    Choose a category
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ar-field">
                <label htmlFor="difficulty">Difficulty</label>
                <select
                  id="difficulty"
                  name="difficulty"
                  value={form.difficulty}
                  onChange={setField}
                >
                  <option value="" disabled>
                    Choose a level
                  </option>
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="ar-row ar-row--3">
              <div className="ar-field">
                <label htmlFor="prepTime">Prep time *</label>
                <input
                  id="prepTime"
                  name="prepTime"
                  type="number"
                  min="0"
                  value={form.prepTime}
                  onChange={setField}
                  placeholder="0 min"
                  required
                />
              </div>
              <div className="ar-field">
                <label htmlFor="cookTime">Cook time *</label>
                <input
                  id="cookTime"
                  name="cookTime"
                  type="number"
                  min="0"
                  value={form.cookTime}
                  onChange={setField}
                  placeholder="0 min"
                  required
                />
              </div>
              <div className="ar-field">
                <label htmlFor="servings">Servings *</label>
                <input
                  id="servings"
                  name="servings"
                  type="number"
                  min="1"
                  value={form.servings}
                  onChange={setField}
                  placeholder="e.g. 2"
                  required
                />
              </div>
            </div>

            <p className="ar-hint">* Required fields</p>
          </section>
        </div>

        {/* ===== Ingredients ===== */}
        <section className="ar-card">
          <h2 className="ar-h2">
            <span className="ar-num">02</span> Ingredients
          </h2>
          <p className="ar-sub">
            A pinch of this, a spoonful of that. List everything your recipe
            needs.
          </p>

          <div className="ar-ing-head" aria-hidden="true">
            <span>Quantity</span>
            <span>Unit</span>
            <span>Ingredient</span>
          </div>

          {ingredients.map((row, i) => (
            <div
              className={`ar-ing ${ingredients.length === 1 ? "ar-ing--single" : ""}`}
              key={i}
            >
              <div className="ar-ing-field">
                <span className="ar-ing-label" aria-hidden="true">Quantity</span>
                <input
                  aria-label={`Quantity ${i + 1}`}
                  value={row.qty}
                  onChange={(e) => updateIngredient(i, "qty", e.target.value)}
                  placeholder={i === 0 ? "e.g. 2" : "—"}
                />
              </div>
              <div className="ar-ing-field">
                <span className="ar-ing-label" aria-hidden="true">Unit</span>
                <input
                  aria-label={`Unit ${i + 1}`}
                  value={row.unit}
                  onChange={(e) => updateIngredient(i, "unit", e.target.value)}
                  placeholder={i === 0 ? "e.g. tbsp" : "—"}
                />
              </div>
              <div className="ar-ing-field ar-ing-name">
                <span className="ar-ing-label" aria-hidden="true">Ingredient</span>
                <input
                  aria-label={`Ingredient ${i + 1}`}
                  value={row.name}
                  onChange={(e) => updateIngredient(i, "name", e.target.value)}
                  placeholder={i === 0 ? "e.g. olive oil" : "Ingredient name"}
                />
              </div>
              {ingredients.length > 1 && (
                <button
                  type="button"
                  className="ar-remove"
                  onClick={() => removeIngredient(i)}
                  aria-label={`Remove ingredient ${i + 1}`}
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          <button type="button" className="ar-btn-soft" onClick={addIngredient}>
            Add ingredient
          </button>
        </section>

        {/* ===== Instructions ===== */}
        <section className="ar-card">
          <h2 className="ar-h2">
            <span className="ar-num">03</span> Instructions
          </h2>
          <p className="ar-sub">
            Break it down into simple steps. Help someone cook it just like you.
          </p>

          {steps.map((text, i) => (
            <div className="ar-step" key={i}>
              <span className="ar-step-badge">{String(i + 1).padStart(2, "0")}</span>
              <div className="ar-step-body">
                <div className="ar-step-top">
                  <label htmlFor={`step-${i}`}>Step {i + 1}</label>
                  {steps.length > 1 && (
                    <button
                      type="button"
                      className="ar-remove-text"
                      onClick={() => removeStep(i)}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <textarea
                  id={`step-${i}`}
                  rows={3}
                  value={text}
                  onChange={(e) => updateStep(i, e.target.value)}
                  placeholder={
                    i === 0
                      ? "Start with the prep. What should the cook do first?"
                      : "What comes next?"
                  }
                />
              </div>
            </div>
          ))}

          <button type="button" className="ar-btn-soft" onClick={addStep}>
            Add step
          </button>

          <div className="ar-field ar-tip">
            <label htmlFor="tip">Chef’s tip (optional)</label>
            <input
              id="tip"
              name="tip"
              value={form.tip}
              onChange={setField}
              placeholder="Your secret ingredient, a handy swap, or a serving suggestion…"
            />
          </div>
        </section>

        {/* ===== Kindness banner ===== */}
        <aside className="ar-banner">
          <small>FROM OUR KITCHEN TO YOURS</small>
          <h2>A great recipe is a little act of kindness.</h2>
          <p>
            Use clear measurements. Share the little details. And don’t forget
            to tell us what makes it special.
          </p>
        </aside>

        {/* ===== Footer ===== */}
        <footer className="ar-footer">
          <div>
            <strong>Your recipe, your story.</strong>
            <p>You can always come back and edit it.</p>
          </div>
          <div className="ar-footer-actions">
            <button type="button" className="ar-btn-red" onClick={closePage}>
              Cancel
            </button>
            <button type="submit" className="ar-btn-outline" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}