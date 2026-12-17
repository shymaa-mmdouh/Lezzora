
import { Card, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaClock, FaArrowRight } from "react-icons/fa";
import "../styles/RecipeCard.css";
import toast from "react-hot-toast";
import { useState } from "react";
import { MdFavorite } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorite } from "../store/slices/favoriteSlice";

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate()
  const dispatch =useDispatch()
  const {recipes} = useSelector((store) => store.favoriteSlice);

const isFavorite = recipes.some(
  (item) => item.id === recipe.id
);


  function handelAdd(){

 if (!isFavorite) {
    dispatch(addToFavorite(recipe));
    toast.success("Your Recipe Added Successfully");
  }}

  return (
    <Card className="recipe-card">
      <div className="recipe-image-wrapper">
        <Card.Img
          src={recipe.image}
          alt={recipe.name}
          className="recipe-image"
        />

        <button
          className={`favorite-btn ${isFavorite ? "added" : ""}`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={handelAdd}
        >
          {isFavorite ? <MdFavorite /> : <FaRegHeart />}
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
         
          className="view-recipe-btn"
          onClick={()=>navigate(`/recipes-dets/${recipe.id}`)}
        >
          View Recipe
          <FaArrowRight />
        </Button>
      </Card.Body>
    </Card>
  );
}
