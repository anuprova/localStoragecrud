import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../hooks/redux-toolkit/slice/authSlice";

const Navbar = () => {
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">CRUD App</h1>

    
        <div className="flex gap-4">
          {isAuthenticated ? (
            <button
              onClick={() => { dispatch(logout()); navigate('/login'); }}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-red-500 px-3 py-1 rounded"           
            >
              Login
            </button>
          )}
        </div>

    </nav>
  );
};

export default Navbar;