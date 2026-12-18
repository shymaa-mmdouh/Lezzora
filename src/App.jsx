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
import HomeLayout from "./dashboardLayout/HomeLayout";
import DashboardLayout from "./dashboardLayout/DashboardLayout";
import AdminDashboard from "./Pages/AdminDashboard";
import AddRecipe from "./Pages/AddRecipe";
import UpdateRecipe from "./Pages/UpdateRecipe";
import NotFound from "./Pages/NotFound";


export default function App() {
  return (
    <div >
      
            <Toaster position="center-top"/>

      <Routes>
        <Route path="/" Component={HomeLayout}>
        <Route index Component={Home}/>
        <Route path="login" Component={Login}/>
        <Route path="register" Component={Register}/>
        <Route path="favorite" Component={Favorite}/>
        <Route path="about" Component={About}/>
        <Route path="recipes" Component={Recipes}/>
        <Route path="recipes-dets/:id" Component={RecipeDetails}/>
        </Route>


        <Route path="/dashboard" Component={DashboardLayout}>
        <Route index Component={AdminDashboard}/>
        <Route path="add-recipe" Component={AddRecipe}/>
        <Route path="update-recipe/:id" Component={UpdateRecipe}/>
        </Route>
        <Route path="*" Component={NotFound}/>


      </Routes>

     
    </div>
  )
}
