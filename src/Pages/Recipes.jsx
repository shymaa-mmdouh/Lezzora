import { useEffect, useState } from "react"
import { api } from "../api/api";
import toast from "react-hot-toast";
import { Button, Card, Container, Form } from "react-bootstrap";
import RecipeCard from "../component/RecipeCard";

export default function Recipes() {
  const [recipes,setRecipes] = useState([]);
  const [isLoading,setIsLoading] =useState(false);
  const [skip,setskip] = useState("");
  const [curentPage , setCurentPage] = useState(1);


  useEffect(()=>{
    async function getAllRecipes() {
      try {
        setIsLoading(true);
        const response = await api.get(`/recipes`)
        setRecipes(response.data.recipes)

      } catch (error) {
        console.log(error);
        toast.error("Something Went Wrong")
        
      }finally{
        setIsLoading(false)
      }
    }getAllRecipes()
  },[])
  return (
    <Container>
      <p>THE LAZZORA RECIPE COLLECTION</p>
      <h2>Explore All Recipes</h2>
      <p>Something delicious for every day. Find your next favorite, from quick breakfasts to cozy dinners.</p>
      <Form className="d-flex">
        <Form.Control type="search" placeholder="Search by recipe or ingredient"/>
        <Button variant="danger">Search</Button>
      </Form>

      <aside></aside>

      <main>
        <div>
          {recipes.map((recipe)=>(
            <RecipeCard key={recipe.id} recipe ={recipe}/>
          ))}
        </div>
      </main>
    </Container>
  )
}

