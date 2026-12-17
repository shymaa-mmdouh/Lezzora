import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const favoriteSlice = createSlice({
    name : "favorite",
    initialState:{
        recipes : JSON.parse(localStorage.getItem("recipe")) || []
    },
    reducers:{
        addToFavorite : (state,action)=>{
            const recipe = action.payload
            const item = state.recipes.find((item)=> item.id === recipe.id)
           if(!item){
            state.recipes.push(recipe);
               localStorage.setItem("recipe" , JSON.stringify(state.recipes))
           }


        },

        removeFromFavorite : (state,action)=>{
           const recipe = action.payload
           state.recipes = state.recipes.filter((item)=> item.id !== recipe.id)
           toast.success("Your Recipe Removed")
           localStorage.setItem("recipe", JSON.stringify(state.recipes))
        },

        clearFavorite :(state,action)=>{
            state.recipes = []
            localStorage.removeItem("recipe")
        }
    }
})


export const {addToFavorite,removeFromFavorite,clearFavorite} = favoriteSlice.actions
export default favoriteSlice.reducer