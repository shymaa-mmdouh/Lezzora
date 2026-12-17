import { useEffect, useState } from "react"
import { api } from "../api/api";
import toast from "react-hot-toast";
import { Button, Card, Container, Form, Pagination } from "react-bootstrap";
import RecipeCard from "../component/RecipeCard";
import "../styles/Recipes.css"
import { useNavigate } from "react-router-dom";


export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [skip, setskip] = useState(0);
  const [search, setSearch] = useState("")
  const [currentPage, setCurentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0)
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [order, setOrder] = useState("asc")
  const [meal, setMeal] = useState("all")

  const LIMITED_SIZE = 10;


  function handelSearch(e) {
    e.preventDefault()
    setSearch("")
    setskip("")
  }

  function calcSkip(page) {
    setCurentPage(page)
    setskip((page - 1) * LIMITED_SIZE)

  }



  useEffect(() => {
    async function getAllRecipes() {
      try {
        setIsLoading(true);

        const url = meal === "all"
          ? `/recipes/search?q=${search}&limit=${LIMITED_SIZE}&skip=${skip}&sortBy=rating&order=${order}`
          : `/recipes/meal-type/${meal}?limit=${LIMITED_SIZE}&skip=${skip}&sortBy=rating&order=${order}`;

        const response = await api.get(url);

        setRecipes(response.data.recipes);
        setTotalRecipes(response.data.total);
        setTotalPage(Math.ceil(response.data.total / LIMITED_SIZE));

      } catch (error) {
        console.log(error);
        toast.error("Something Went Wrong");
      } finally {
        setIsLoading(false);
      }
    }

    getAllRecipes();
  }, [search, skip, order, meal]);


  return (
    <Container fluid="lg" className="recipes-page">
      {/* ===== Hero ===== */}
      <header className="recipes-hero text-center">
        <p className="recipes-eyebrow">THE LAZZORA RECIPE COLLECTION</p>
        <h2 className="recipes-title">
          Explore All <em>Recipes</em>
        </h2>
        <p className="recipes-subtitle">
          Something delicious for every day. Find your next favorite, from quick breakfasts to cozy dinners.
        </p>

        <Form className="d-flex recipes-search" onSubmit={handelSearch}>
          <Form.Control type="search" placeholder="Search by recipe or ingredient"
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="danger" type="submit">Search</Button>
        </Form>
      </header>

      {/* ===== Browse bar ===== */}
      <div className="recipes-browse">
        <div>
          <h3 className="recipes-browse-title">Browse recipes</h3>
          <small className="text-muted">  Showing {skip + recipes.length} of {totalRecipes} recipes</small>
        </div>

        <div className="recipes-sort">
          <span>Sort by</span>
          <button type="button" className={`sort-pill ${order === "asc" ? "active" : ""}`}
            onClick={() => {
              setOrder("asc");
              calcSkip(1);
            }}
          >Most Popular</button>
          

          <button type="button"
            className={`sort-pill ${order === "desc" ? "active" : ""}`}

            onClick={() => {
              setOrder("desc");
              calcSkip(1);
            }}>Newest</button>
            
          
        </div>
      </div>

      {/* ===== Sidebar + Grid ===== */}
      <div className="recipes-layout">
        <div>
          <aside className="recipes-filters">
            <h6 className="filters-title">Filters</h6>
            <small className="filters-label">Category</small>
            <ul className="filters-list">
              <li><button type="button"
                className={`filter-item ${meal === "all" ? "active" : ""}`}
                onClick={() => {
                  setMeal("all");
                  setskip(0);
                }}
              >All Recipes</button></li>

              <li><button type="button"
                className={`filter-item ${meal === "breakfast" ? "active" : ""}`}
                onClick={() => {
                  setMeal("breakfast");
                  setskip(0);
                  setCurentPage(1);
                }}>Breakfast</button></li>

              <li><button type="button"
                className={`filter-item ${meal === "lunch" ? "active" : ""}`}
                onClick={() => {setMeal("lunch");
  setskip(0);
  setCurentPage(1);}}>Lunch</button></li>

              <li><button type="button"
                className={`filter-item ${meal === "dinner" ? "active" : ""}`}
                onClick={() => {setMeal("dinner");
  setskip(0);
  setCurentPage(1);}}>Dinner</button></li>

              <li><button type="button"
                className={`filter-item ${meal === "dessert" ? "active" : ""}`}
                onClick={() => {setMeal("dessert");
  setskip(0);
  setCurentPage(1);}}>Desserts</button></li>

              <li><button type="button"
                className={`filter-item ${meal === "snack" ? "active" : ""}`}
                onClick={() => {setMeal("snack");
  setskip(0);
  setCurentPage(1);}}>Snacks</button></li>


            </ul>
          </aside>
        </div>

        <main className="recipes-main">
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          {/* ===== Pagination ===== */}

          {!isLoading && recipes.length !== 0 && (
            <nav className="recipes-pagination"
              aria-label="Recipes pages">
              <Pagination aria-label="First page">

                {currentPage !== 1 && (
                  <Pagination.First className="pagination-btn"
                    onClick={() => calcSkip(1)} />

                )}
                <Pagination.Prev className="pagination-btn"
                  onClick={() => calcSkip(currentPage - 1)}
                  disabled={currentPage == 1} />


                {Array.from({ length: totalPage }).map((_, index) => (
                  <Pagination.Item className="pagination-btn"
                    active={currentPage == index + 1}
                    key={index}
                    onClick={() => calcSkip(index + 1)}>
                    {index + 1}
                  </Pagination.Item>

                ))}

                <Pagination.Next className="pagination-btn"
                  onClick={() => calcSkip(currentPage + 1)}
                  disabled={currentPage == totalPage} />

                {currentPage !== totalPage && (
                  <Pagination.Last className="pagination-btn" onClick={() => calcSkip(totalPage)} />

                )}
              </Pagination>
            </nav>
          )}
        </main>
      </div>
    </Container>
  )
}