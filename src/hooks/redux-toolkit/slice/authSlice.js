// import { createSlice } from "@reduxjs/toolkit"


// const initialState = {
//     user: currentUser || null,
//     isAuthenticated : !!currentUser,
//     role: currentUser?.role || null,
//   loading: false,
//   error: null,
// }

// const authSlice = createSlice ({
//     name: "auth",
//     initialState,
//     reducers:{
//         signup:(state,action)=>{
//             state.loading=false;
//         }
//     }
// })

// export const {signup} = authSlice.actions;
// export default authSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const initialState = {
  user: currentUser || null,
  isAuthenticated: !!currentUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state) => {
      state.loading = false;
    },

    login:(state,action)=>{
      state.user = action.payload;
      state.role=action.payload;
      state.isAuthenticated= true;

      localStorage.setItem("currentUser",JSON.stringify(action.payload))
    },
    logout:(state)=>{
      state.user= null;
      state.role= null;
      state.isAuthenticated= false;
      localStorage.removeItem("currentUser")
    }
  },
});

export const { signup,login,logout } = authSlice.actions;
export default authSlice.reducer;