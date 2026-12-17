import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name : "auth",
    initialState : {
        user :JSON.parse(localStorage.getItem("user"))|| null,
        isLoggedIn : !!localStorage.getItem("user")
    },
    reducers : {
   
       register: (state, action) => {
            state.user = action.payload;
        state.isLoggedIn = true

       localStorage.setItem("user",JSON.stringify(state.user));

        },
        login: (state, action) => {
            state.user = action.payload;
            state.isLoggedIn = true;
       localStorage.setItem("user",JSON.stringify(state.user));


        },
        logout: (state) => {
            state.isLoggedIn = false;
            state.user = null
        localStorage.removeItem("user")
        },
    clearUser : (state,action)=>{
        state.user = null
        state.isLoggedIn = false

        localStorage.removeItem("user")
    }
    }
})

export const {login,logout,clearUser,register} = authSlice.actions
export default authSlice.reducer