import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import heroImg from "../assets/home-hero.png"
import thirdSecImg from "../assets/thirdSec.png"
import appetizerImg from "../assets/Appetizer photo.png"
import mainDishImg from "../assets/Main Dishes photo.png"
import dessertImg from "../assets/Dessert photo.png"

import "../styles/Home.css";


const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

const categories = [
  {
    name: "Appetizer",
    to: "/recipes?category=appetizer",
    src : appetizerImg
  },
  {
    name: "Main Dishes",
    to: "/recipes?category=main-dishes",
    src: mainDishImg,
  },
  {
    name: "Dessert",
    to: "/recipes?category=dessert",
    src: dessertImg,
  },
];

const recipes = [
  img("photo-1414235077428-338989a2e8c0", 500),
  img("photo-1467003909585-2f8a72700288", 500),
  img("photo-1544025162-d76694265947", 500),
  img("photo-1555939594-58d7cb561ad1", 500),
  img("photo-1504674900247-0877df9cc836", 500),
  img("photo-1512621776951-a57141f2eefd", 500),
];

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="home__hero">
        <div className="home__container home__hero-grid">
          <div className="home__hero-text">
            <span className="home__pill">Taste. Cook. Enjoy</span>
            <h1 className="home__h1">
              A Little Inspiration,
              <em>A Lot of Flavor!</em>
            </h1>
            <p className="home__hero-p">
              Explore delicious recipes, discover fresh ingredients, and find
              your next favorite meal. Let's make something wonderful together!
            </p>
            <Link to="/recipes" className="home__btn">
              Explore Our Recipes
            </Link>
          </div>

          <div className="home__hero-visual">
            <img
              className="home__bowl"
              src={heroImg}
              alt="Creamy pasta in a wooden bowl"
            />
            <div className="home__sauce" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home__container home__section">
        <p className="home__eyebrow">Browse by category</p>
        <h2 className="home__h2">What is in Your Mind?!</h2>

        <div className="home__cats">
          {categories.map((c) => (
            <Link to={c.to} className="home__cat" key={c.name}>
              <img src={c.src} alt={c.name} loading="lazy" />
              <div className="home__cat-foot">
                <span>{c.name}</span>
                <span className="home__arrow" aria-hidden="true">
                  <FiArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Feature banner */}
      <section className="home__container home__banner-wrap">
        <div className="home__banner">
          <div className="home__banner-text">
            <p className="home__eyebrow">From the Lezzora kitchen</p>
            <h2 className="home__h2 home__h2--lg">
              Cooking is an Art,
              <br />
              Eating is a Joy.
            </h2>
            <p className="home__banner-p">
              Discover the magic of cooking, explore delicious flavors, and turn
              every meal into a beautiful memory. Because the best moments are
              always made around good food.
            </p>
            <p className="home__script">Let's make something delicious!</p>
          </div>
          <img
            className="home__banner-img"
            src={thirdSecImg}
            alt="Plated dishes on a dark wooden table"
            loading="lazy"
          />
        </div>
      </section>

      {/* Recipes */}
      <section className="home__container home__section home__recipes">
        <div className="home__recipes-head">
          <div>
            <p className="home__eyebrow">Find your next favorite</p>
            <h2 className="home__h2">Our Recipes</h2>
          </div>
          <Link
            to="/recipes"
            className="home__arrow home__arrow--mint"
            aria-label="View all recipes"
          >
            <FiArrowRight />
          </Link>
        </div>

        <div className="home__grid">
          {recipes.map((src, i) => (
            <Link to="/recipes" className="home__thumb" key={i}>
              <img src={src} alt={`Recipe ${i + 1}`} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}