import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../api/api";
import "../styles/AddRecipe.css"; // نفس ستايل صفحة الإضافة
import "../styles/UpdateRecipe.css"; // الفروقات الخاصة بصفحة التعديل

const CATEGORIES = ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack"];
const LEVELS = ["Easy", "Medium", "Hard"];

// "400 g Beef steak" -> { qty: "400", unit: "g", name: "Beef steak" }
// أي نص مش بالشكل ده بيتحط كله في اسم المكوّن
function parseIngredient(text) {
  const m = String(text).match(/^(\d+(?:[./]\d+)?)\s+([a-zA-Z]+)\s+(.+)$/);
  return m
    ? { qty: m[1], unit: m[2], name: m[3] }
    : { qty: "", unit: "", name: String(text) };
}

export default function UpdateRecipe() {
  const { id } = useParams();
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
  const [ingredients, setIngredients] = useState([]);
  const [steps, setSteps] = useState([]);
  const [image, setImage] = useState(null); // رابط الصورة أو data URL
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const setField = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  /* ---------- تحميل بيانات الوصفة ---------- */
  useEffect(() => {
    async function getRecipe() {
      try {
        setIsLoading(true);
        const { data } = await api.get(`/recipes/${id}`);

        setForm({
          name: data.name || "",
          description: data.description || "",
          category: (data.mealType && data.mealType[0]) || "",
          difficulty: data.difficulty || "",
          prepTime: data.prepTimeMinutes ?? "",
          cookTime: data.cookTimeMinutes ?? "",
          servings: data.servings ?? "",
          tip: data.tip || "",
        });
        setIngredients(
          (data.ingredients || []).length
            ? data.ingredients.map(parseIngredient)
            : [{ qty: "", unit: "", name: "" }]
        );
        setSteps(
          (data.instructions || []).length ? data.instructions : [""]
        );
        setImage(data.image || null);
        setFileName(data.image ? data.image.split("/").pop() : "");
      } catch (error) {
        console.log(error);
        toast.error("Could not load the recipe");
        navigate("/dashboard");
      } finally {
        setIsLoading(false);
      }
    }
    getRecipe();
  }, [id, navigate]);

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
    reader.onload = () => {
      setImage(reader.result);
      setFileName(file.name);
    };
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

    const updatedRecipe = {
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
      await api.put(`/recipes/${id}`, updatedRecipe); // التعديل بيكون PUT مش POST
      toast.success("Recipe updated");
      closePage();
    } catch (error) {
      console.log(error);
      toast.error("Could not save the recipe");
    } finally {
      setIsSaving(false);
    }
  }

  // لو الـ category الحالية مش في القائمة نضيفها عشان تظهر مختارة
  const categoryOptions = form.category
    ? Array.from(new Set([...CATEGORIES, form.category]))
    : CATEGORIES;

  if (isLoading) {
    return (
      <div className="ar-page">
        <p className="ar-loading">Loading recipe...</p>
      </div>
    );
  }

  return (
    <div className="ar-page">
      <form className="ar-wrap" onSubmit={handleSubmit}>
        <header className="ar-head">
          <p className="ar-crumb">LEZZORA /  <Link className="link"  to="/dashboard">ADMIN DASHBOARD</Link> / Edit Recipe</p>
          <h1 className="ar-title">Good recipes keep getting better.</h1>
          <p className="ar-lead">Looking delicious. Keep it or try a new shot.</p>
        </header>

        <div className="ar-top">
          {/* ===== Photo ===== */}
          <section className="ar-card">
            <h2 className="ar-h2">Your recipe photo</h2>
            <p className="ar-sub">Looking delicious. Keep it or try a new shot.</p>

            <div
              className={`ar-preview ${dragging ? "is-dragging" : ""}`}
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
                <img src={image} alt={form.name || "Recipe preview"} />
              ) : (
                <span>No photo yet</span>
              )}
            </div>

            <p className="ar-hint ar-file">
              {fileName && (
                <>
                  {fileName}
                  <br />
                </>
              )}
              JPG or PNG · Up to 10 MB
            </p>

            <button
              type="button"
              className="ar-btn-change"
              onClick={() => fileRef.current.click()}
            >
              Change photo
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              hidden
              onChange={(e) => handleFile(e.target.files[0])}
            />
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
                rows={4}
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
                  {categoryOptions.map((c) => (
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
              className={`ar-ing ar-ing--edit ${
                ingredients.length === 1 ? "ar-ing--single" : ""
              }`}
              key={i}
            >
              <div className="ar-ing-field">
                <span className="ar-ing-label" aria-hidden="true">Quantity</span>
                <input
                  aria-label={`Quantity ${i + 1}`}
                  value={row.qty}
                  onChange={(e) => updateIngredient(i, "qty", e.target.value)}
                  placeholder="—"
                />
              </div>
              <div className="ar-ing-field">
                <span className="ar-ing-label" aria-hidden="true">Unit</span>
                <input
                  aria-label={`Unit ${i + 1}`}
                  value={row.unit}
                  onChange={(e) => updateIngredient(i, "unit", e.target.value)}
                  placeholder="—"
                />
              </div>
              <div className="ar-ing-field ar-ing-name">
                <span className="ar-ing-label" aria-hidden="true">Ingredient</span>
                <input
                  aria-label={`Ingredient ${i + 1}`}
                  value={row.name}
                  onChange={(e) => updateIngredient(i, "name", e.target.value)}
                  placeholder="Ingredient name"
                />
              </div>
              {ingredients.length > 1 && (
                <button
                  type="button"
                  className="ar-remove-text ar-ing-remove"
                  onClick={() => removeIngredient(i)}
                  aria-label={`Remove ingredient ${i + 1}`}
                >
                  Remove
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
              <span className="ar-step-badge">
                {String(i + 1).padStart(2, "0")}
              </span>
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