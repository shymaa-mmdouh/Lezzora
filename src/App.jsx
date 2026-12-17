import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Recipes from "./Pages/Recipes";
import RecipeDetails from "./Pages/RecipeDetails";
import Favorite from "./Pages/Favorite";
import NavbarApp from "./component/Navbar";
import About from "./Pages/About";
import "./styles/App.css"
import FooterApp from "./component/FooterApp";
import { Toaster } from "react-hot-toast";
import UpdateRecipe from "./Pages/UpdateRecipe";
import AddRecipe from "./Pages/AddRecipe";

export default function App() {
  return (
    <div >
      <NavbarApp/>
            <Toaster position="center-top"/>

      <Routes>
        <Route path="/" Component={Home}/>
        <Route path="login" Component={Login}/>
        <Route path="register" Component={Register}/>
        <Route path="favorite" Component={Favorite}/>

        <Route path="about" Component={About}/>

        <Route path="recipes" Component={Recipes}/>
        <Route path="recipes-dets/:id" Component={RecipeDetails}/>
        {/* <Route path="*" Component={NotFound}/> */}


      </Routes>

      <FooterApp/>
    </div>
  )
}
