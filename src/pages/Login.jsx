
import { useForm } from "react-hook-form";
import { Link, useNavigate} from "react-router-dom"; 
import { getUsers } from "../utils/localStorage";
import { useDispatch } from "react-redux";
import { login } from "../hooks/redux-toolkit/slice/authSlice";

const Login = () => {
  const { register, handleSubmit } = useForm();

 const dispatch = useDispatch();
  const navigate = useNavigate();
   const onSubmit = (data) => {
    const users = getUsers();

    const user = users.find(
      (u) => u.email === data.email && u.password === data.password
    );

    if (user) {
      dispatch(login(user));
       navigate("/dashboard"); 
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto mt-20 bg-white p-6 shadow rounded-lg"
    >
      <h2 className="text-xl font-bold mb-4">Login</h2>

      <input
        {...register("email", { required: true })}
        placeholder="Email"
        className="border p-2 w-full mb-3"
      />

      <input
        {...register("password", { required: true })}
        placeholder="Password"
        type="password"
        className="border p-2 w-full mb-3"
      />

      <div className="mt-8 text-center">
        {/* Changed to type="submit" so it triggers onSubmit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-indigo-600 font-bold hover:text-indigo-700">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  );
};

export default Login;