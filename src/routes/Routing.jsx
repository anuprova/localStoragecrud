import { createBrowserRouter } from "react-router-dom";
import Navbar from "../components/Navbar";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";

const Routing = createBrowserRouter ([
    {
        path:"",
         element:<Navbar/>
    },

    {
        path:"/signup",
         element:<Signup/>
    },

    {
        path:"/login",
         element:<Login/>
    },

    {
        path:"/dashboard",
        element:<Dashboard/>
    }

])


export default Routing