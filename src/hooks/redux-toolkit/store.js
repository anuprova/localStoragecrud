// import { configureStore } from "@reduxjs/toolkit";
// import {authReducer} from "../../hooks/redux-toolkit/slice/authSlice.js"

// export const store = configureStore({
//     reducer:{
//         auth:authReducer,
//     },
// })


import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../hooks/redux-toolkit/slice/authSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});