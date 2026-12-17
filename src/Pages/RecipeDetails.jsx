import { useEffect, useState } from "react"
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../api/api";
import "../styles/RecipeDetails.css";
import { FaArrowLeft, FaRegHeart } from "react-icons/fa";
import { BiEditAlt } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorite } from "../store/slices/favoriteSlice";
import { MdFavorite } from "react-icons/md";

/* Image with a placeholder when there is no src */
function Img({ src, alt, className }) {
  return src ? (
    <img src={src} alt={alt} className={className}  />
  ) : (
    <div className={`${className} rd-img-placeholder`} role="img" aria-label={alt} />
  );
}

/* API returns ingredients as a flat list of strings.
   Also supports grouped ingredients [{name, items}] if you add them later. */
function getGroups(ingredients) {
  if (!Array.isArray(ingredients) || ingredients.length === 0) return [];
  if (ingredients[0]?.items) return ingredients;
  return [{ name: "", items: ingredients }];
}

/* item can be a string or an object { text, image } */
const labelOf = (item) => (typeof item === "string" ? item : item?.text);

export default function RecipeDetails() {
  const {id} =useParams()
  const navigate = useNavigate()
  const dispatch =useDispatch()
  const [recipe,setRecipe] = useState({})
  const [isLoading,setIsLoading] = useState(true)
  const [totalIngredient, setTotalIngrediant] =useState(0)
    const {recipes} = useSelector((store) => store.favoriteSlice);
    const isFavorite = recipes.some(
  (item) => item.id === recipe.id
);


  useEffect(()=>{
    async function getDetails() {
      try {
        setIsLoading(true)
        const response = await api.get(`recipes/${id}`);
        const data = response.data.recipe ?? response.data
        setRecipe(data)
        setTotalIngrediant(
          getGroups(data.ingredients).reduce((n, g) => n + (g.items?.length || 0), 0)
        )
      } catch (error) {
        console.log(error);
        toast.error("No Recipe Found")
        
      }finally{
        setIsLoading(false)
      }
    }getDetails()
  },[id])

  if (isLoading) {
    return <div className="rd-page"><p className="rd-status">Loading recipe...</p></div>
  }

  if (!recipe.name) {
    return <div className="rd-page"><p className="rd-status">No recipe found.</p></div>
  }

  const tip = recipe.tip || "Taste as you go and adjust the seasoning to your liking before serving."
  const groups = getGroups(recipe.ingredients)
  const instructions = Array.isArray(recipe.instructions) ? recipe.instructions : []

  // the API has no description, so we build a short line from the data we have
  const summary = [
    recipe.cuisine && `${recipe.cuisine} cuisine`,
    recipe.difficulty,
    recipe.caloriesPerServing && `${recipe.caloriesPerServing} kcal per serving`,
  ].filter(Boolean).join(" · ")

    function handelAdd(){

 if (!isFavorite) {
    dispatch(addToFavorite(recipe));
    toast.success("Your Recipe Added Successfully");
  }}

  
  return (
   <div className="rd-page">
    <div className="rd-frame">
        {/* ===== Top bar ===== */}
        <div className="rd-topbar">
          <button type="button" className="rd-icon-btn" onClick={() => navigate(-1)} aria-label="Go back">
           <FaArrowLeft />

          </button>
        <div className="d-flex gap-1">
          
            <button
            type="button"
             className={`rd-icon-btn rd-heart ${isFavorite ? "added" : ""}`}
          
            aria-label="Add to favorites"
            onClick={handelAdd}
            
          >
          {isFavorite ? <MdFavorite /> : <FaRegHeart />}

          </button>
          
        </div>
        </div>

        {/* ===== Hero ===== */}
        <section className="rd-hero">
          <div className="rd-hero-text">
            <p className="rd-eyebrow">THE LEZZORA KITCHEN</p>
            <h1 className="rd-title">{recipe.name}</h1>
            {summary && <p className="rd-desc">{summary}</p>}
            <div className="rd-chips">
              <span className="rd-chip"><b>Prep Time:</b> {recipe.prepTimeMinutes} minutes</span>
              <span className="rd-chip"><b>Cook Time:</b> {recipe.cookTimeMinutes} minutes</span>
              <span className="rd-chip"><b>Servings:</b> {recipe.servings}</span>
              {recipe.rating && (
                <span className="rd-chip"><b>Rating:</b> ★ {recipe.rating}</span>
              )}
            </div>
          </div>
          <Img src={recipe.image} alt={recipe.name} className="rd-hero-img" />
        </section>

        {/* ===== Ingredients ===== */}
        <section className="rd-section">
          <div className="rd-section-head">
            <h2>Ingredients :</h2>
            <small>{totalIngredient} ingredients</small>
          </div>

          {groups.map((group, gi) => (
            <div key={`${group.name}-${gi}`} className="rd-group">
              {group.name && <h3 className="rd-group-title">{group.name}</h3>}
              <ul className="rd-ingredients">
                {group.items.map((item, i) => {
                  // only show an image if the item has its own (the API doesn't send any)
                  const img = item?.image
                  return (
                    <li
                      key={`${labelOf(item)}-${i}`}
                      className={`rd-ingredient ${img ? "" : "rd-ingredient--text"}`}
                    >
                      {img && (
                        <Img src={img} alt={labelOf(item)} className="rd-ingredient-img" />
                      )}
                      <span>{labelOf(item)}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </section>

        {/* ===== Instructions ===== */}
        <section className="rd-section">
          <div className="rd-section-head">
            <h2>Instructions :</h2>
            <small>{instructions.length} steps</small>
          </div>

          <ol className="rd-steps">
            {instructions.map((step, i) => {
              const text = typeof step === "string" ? step : step.text
              const title = typeof step === "string" ? null : step.title
              const image = typeof step === "string" ? null : step.image
              return (
                <li key={i} className={`rd-step ${image ? "" : "rd-step--text"}`}>
                  {image && <Img src={image} alt={title || `Step ${i + 1}`} className="rd-step-img" />}
                  <span className="rd-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <p>
                    {title && <b>{title} </b>}
                    {text}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>

        {/* ===== Chef's tip (uses the API's tip if it exists, otherwise a default) ===== */}
        <div className="rd-tip">
          <span className="rd-tip-icon" aria-hidden="true">✦</span>
          <p>
            <b>Chef's Tip:</b> {tip}
          </p>
        </div>

        <p className="rd-tagline">Sweet, savory, and beautifully balanced. Enjoy with Lezzora!</p>
      </div>
   </div>
  )
}