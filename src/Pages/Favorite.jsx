import { Button, Col, Container, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import {
  FaArrowRight,
  FaHeart,
  FaRegClock,
  FaRegHeart,
  FaRegTrashAlt,
  FaStar,
} from "react-icons/fa"
import { clearFavorite, removeFromFavorite } from "../store/slices/favoriteSlice"
import "../styles/Favorite.css"
import emptyFavorite from "../assets/emptyFavorite.png"

export default function Favorite() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { recipes } = useSelector((store) => store.favoriteSlice)

  // الحقول دي مبنية على DummyJSON (mealType, rating, cookTimeMinutes, difficulty...)
  // لو الـ API عندك مختلف عدّل الأسماء هنا بس
  const getMeta = (recipe) => ({
    category: Array.isArray(recipe.mealType) ? recipe.mealType[0] : recipe.mealType || "Recipe",
    rating: recipe.rating ?? "—",
    time: (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0) || recipe.time,
    difficulty: recipe.difficulty || "Easy",
    description:
      recipe.description ||
      (recipe.ingredients
        ? `${recipe.cuisine || "Tasty"} recipe with ${recipe.ingredients.slice(0, 3).join(", ").toLowerCase()}.`
        : "A saved favorite waiting for your next meal."),
  })

  if (recipes.length === 0) {
    return (
      <section className="fav-page">
        <Container className="fav-empty">
          <header className="fav-header">
            <span className="fav-pill">
              <FaRegHeart /> Your personal recipe book
            </span>
            <h1 className="fav-title">Your recipe book is waiting</h1>
            <p className="fav-subtitle">Save the dishes you love and they'll show up right here.</p>
          </header>

          <h2 className="fav-empty__msg">No favorites yet, let's find some!</h2>

          <Button
            variant="none"
            className="fav-btn fav-btn--danger fav-empty__btn"
            onClick={() => navigate("/recipes")}
          >
            Explore Recipes <FaArrowRight />
          </Button>

          {/* حط الصورة في public/empty-favorite.jpg */}
          <img
            className="fav-empty__img"
            src={emptyFavorite}
            alt="Cooking a recipe from a tablet in the kitchen"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </Container>
      </section>
    )
  }

  return (
    <section className="fav-page">
      <Container>
        {/* Header */}
        <header className="fav-header">
          <span className="fav-pill">
            <FaHeart /> Your personal recipe book
          </span>
          <h1 className="fav-title">Good food. Lovely memories.</h1>
          <p className="fav-subtitle">All the recipes you love, tucked away in one happy place.</p>
          <p className="fav-count">
            {recipes.length} saved {recipes.length === 1 ? "recipe" : "recipes"} • A little inspiration for your next meal
          </p>
        </header>

        <div className="fav-toolbar">
          <Button variant="none" className="fav-btn fav-btn--danger" onClick={() => dispatch(clearFavorite())}>
            Clear All
          </Button>
        </div>

        {/* Grid */}
        <Row xs={1} sm={2} lg={3} className="g-4">
          {recipes.map((recipe) => {
            const m = getMeta(recipe)
            return (
              <Col key={recipe.id}>
                <article className="fav-card">
                  <div className="fav-card__media">
                    <img src={recipe.image} alt={recipe.name} loading="lazy" />
                    <span className="fav-card__heart" aria-hidden="true">
                      <FaHeart />
                    </span>
                  </div>

                  <div className="fav-card__body">
                    <div className="fav-card__top">
                      <span className="fav-card__category">{m.category}</span>
                      <span className="fav-card__rating">
                        <FaStar /> {m.rating}
                      </span>
                    </div>

                    <h3 className="fav-card__name">{recipe.name}</h3>
                    <p className="fav-card__desc">{m.description}</p>

                    <p className="fav-card__meta">
                      <FaRegClock /> {m.time} min <span>·</span> {m.difficulty}
                    </p>

                    <div className="fav-card__actions">
                      <Button variant="none"
                        className="fav-btn fav-btn--primary fav-card__view"
                        onClick={() => navigate(`/recipes-dets/${recipe.id}`)}
                      >
                        View Recipe <FaArrowRight />
                      </Button>
                      <Button variant="none"
                        className="fav-btn fav-btn--icon"
                        aria-label={`Remove ${recipe.name} from favorites`}
                        onClick={() => dispatch(removeFromFavorite(recipe))}
                      >
                        <FaRegTrashAlt />
                      </Button>
                    </div>
                  </div>
                </article>
              </Col>
            )
          })}
        </Row>

        {/* Footer banner */}
        <div className="fav-banner">
          <span className="fav-banner__icon">
            <FaHeart />
          </span>
          <div className="fav-banner__text">
            <h4>There’s always room for one more favorite.</h4>
            <p>Find something new to fall in love with. Your next go-to is waiting.</p>
          </div>
          <Button variant="none" className="fav-btn fav-btn--primary" onClick={() => navigate("/recipes")}>
            Explore recipes <FaArrowRight />
          </Button>
        </div>
      </Container>
    </section>
  )
}