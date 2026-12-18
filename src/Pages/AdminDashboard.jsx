import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";
import "../styles/AdminDashboard.css";

const LIMITED_SIZE = 5;

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [totalRecipes, setTotalRecipes] = useState(0);

  // البحث بيشتغل وانت بتكتب (debounce) أو بالـ Enter
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim());
      setSkip(0);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  function goToPage(page) {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
    setSkip((page - 1) * LIMITED_SIZE);
  }

  useEffect(() => {
    async function getAllRecipes() {
      try {
        setIsLoading(true);
        const url = `/recipes/search?q=${search}&limit=${LIMITED_SIZE}&skip=${skip}`;
        const response = await api.get(url);
        setRecipes(response.data.recipes);
        setTotalRecipes(response.data.total);
        setTotalPage(Math.ceil(response.data.total / LIMITED_SIZE));
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong");
      } finally {
        setIsLoading(false);
      }
    }
    getAllRecipes();
  }, [search, skip]);

  async function handleDelete(recipe) {
    if (!window.confirm(`Delete "${recipe.name}"?`)) return;
    try {
      await api.delete(`/recipes/${recipe.id}`);
      setRecipes((prev) => prev.filter((r) => r.id !== recipe.id));
      setTotalRecipes((n) => n - 1);
      toast.success("Recipe deleted");
    } catch (error) {
      console.log(error);
      toast.error("Could not delete the recipe");
    }
  }

  // الـ API مفيهوش status، فلو الريسيبي معاها status = "draft" هتتحسب مسودة
  const isDraft = (r) => String(r.status || "").toLowerCase() === "draft";
  const drafts = recipes.filter(isDraft).length;
  const published = totalRecipes - drafts;
  const pad = (n) => String(n).padStart(2, "0");

  // أرقام الصفحات: نعرض 4 بحد أقصى حوالين الصفحة الحالية
  const start = Math.max(1, Math.min(currentPage - 1, totalPage - 3));
  const pages = Array.from(
    { length: Math.min(4, totalPage) },
    (_, i) => start + i
  );

  const shownFrom = totalRecipes === 0 ? 0 : skip + 1;
  const shownTo = Math.min(skip + recipes.length, totalRecipes);

  return (
    <div className="ad-page">
      <div className="ad-wrap">
        <header className="ad-header">
          <div>
            <h1 className="ad-title">Recipe management</h1>
            <p className="ad-subtitle">
              All your recipes in one place. Create, edit and inspire.
            </p>
          </div>
          <button
            type="button"
            className="ad-btn-primary"
            onClick={() => navigate("/dashboard/add-recipe")}
          >
            Add new recipe
          </button>
        </header>

        <section className="ad-stats" aria-label="Recipe statistics">
          <div className="ad-stat">
            <div>
              <h2>Total recipes</h2>
              <p>Your next recipe starts here</p>
            </div>
            <strong>{pad(totalRecipes)}</strong>
          </div>
          <div className="ad-stat">
            <div>
              <h2>Published recipes</h2>
              <p>Now available to visitors</p>
            </div>
            <strong>{pad(published)}</strong>
          </div>
          <div className="ad-stat">
            <div>
              <h2>Drafts</h2>
              <p>Waiting for the finishing touch</p>
            </div>
            <strong>{pad(drafts)}</strong>
          </div>
        </section>

        <section className="ad-library">
          <div className="ad-library-head">
            <h2>Recipe library</h2>
            <span className="ad-count">
              Showing {recipes.length} of {totalRecipes} recipes
            </span>
          </div>

          <input
            type="search"
            className="ad-search"
            placeholder="Search by recipe name or ingredient..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search recipes"
          />

          <div className="ad-table-head" aria-hidden="true">
            <span>Recipe / Category</span>
            <span className="ad-col-status">Status</span>
            <span className="ad-col-actions">Actions</span>
          </div>

          {isLoading && <p className="ad-empty">Loading recipes...</p>}

          {!isLoading && recipes.length === 0 && (
            <p className="ad-empty">
              No recipes match your search. Try another name or ingredient.
            </p>
          )}

          {!isLoading && (
            <ul className="ad-list">
              {recipes.map((recipe) => (
                <li key={recipe.id} className="ad-row">
                  <div className="ad-recipe">
                    <img src={recipe.image} alt={recipe.name} />
                    <div>
                      <h3>{recipe.name}</h3>
                      <p>
                        {(recipe.mealType && recipe.mealType[0]) || "Recipe"} ·{" "}
                        {recipe.cookTimeMinutes} minutes
                      </p>
                    </div>
                  </div>

                  <div className="ad-col-status">
                    <span
                      className={`ad-badge ${
                        isDraft(recipe) ? "is-draft" : "is-published"
                      }`}
                    >
                      {isDraft(recipe) ? "Draft" : "Published"}
                    </span>
                  </div>

                  <div className="ad-col-actions ad-actions">
                    <button
                      type="button"
                      className="ad-link ad-edit"
                      onClick={() =>
                        navigate(`/dashboard/update-recipe/${recipe.id}`)
                      }
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="ad-link ad-delete"
                      onClick={() => handleDelete(recipe)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {totalPage > 0 && (
            <footer className="ad-footer">
              <span className="ad-page-info">
                Page {currentPage} of {totalPage}
              </span>
              <nav className="ad-pagination" aria-label="Recipes pages">
                {pages.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`ad-page-btn ${
                      p === currentPage ? "is-active" : ""
                    }`}
                    aria-current={p === currentPage ? "page" : undefined}
                    onClick={() => goToPage(p)}
                  >
                    {p}
                  </button>
                ))}
                <button
                  type="button"
                  className="ad-page-btn ad-next"
                  disabled={currentPage === totalPage}
                  onClick={() => goToPage(currentPage + 1)}
                >
                  Next
                </button>
              </nav>
              <small className="ad-note">
                Recipes will only be deleted after confirmation.
              </small>
            </footer>
          )}
        </section>
      </div>
    </div>
  );
}