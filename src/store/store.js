import favoriteReducer from "./slices/favoriteSlice"
import authReducer from "./slices/authSlice"
import { configureStore } from "@reduxjs/toolkit"


export const store =configureStore({
reducer :{
    favoriteSlice : favoriteReducer,
    authSlice : authReducer
}
})