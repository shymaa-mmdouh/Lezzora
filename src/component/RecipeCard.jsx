
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaClock, FaArrowRight } from "react-icons/fa";
import "../styles/RecipeCard.css";

export default function RecipeCard({ recipe }) {
  return (
    <Card className="recipe-card">
      <div className="recipe-image-wrapper">
        <Card.Img
          src={recipe.image}
          alt={recipe.name}
          className="recipe-image"
        />

        <button className="favorite-btn" aria-label="Add to favorites">
          <FaRegHeart />
        </button>
      </div>

      <Card.Body className="recipe-card-body">
        <span className="recipe-category">
          {recipe.mealType?.[0] || "Dinner"}
        </span>

        <Card.Title className="recipe-title">
          {recipe.name}
        </Card.Title>

        <Card.Text className="recipe-description">
          {recipe.description || recipe.instructions?.[0] || "Discover this delicious recipe and enjoy making it at home."}
        </Card.Text>

        <div className="recipe-info">
          <span>
            <FaClock />
            {recipe.prepTimeMinutes || 30} min
          </span>

          <span>
            <span className="info-dot">•</span>
            {recipe.difficulty || "Easy"}
          </span>
        </div>

        <Button
          as={Link}
          to={`/recipe-details/${recipe.id}`}
          className="view-recipe-btn"
        >
          View Recipe
          <FaArrowRight />
        </Button>
      </Card.Body>
    </Card>
  );
}
