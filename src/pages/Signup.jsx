import { useForm } from "react-hook-form";
import { getUsers, saveUsers } from "../utils/localStorage";
import { Link } from "react-router-dom";

const Signup = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    const users = getUsers();

    const newUser = {
      id: crypto.randomUUID(),
      ...data,
    };

    users.push(newUser);

    saveUsers(users);

    console.log("User Saved:", newUser);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto mt-20 bg-white p-6 shadow"
    >
      <h2 className="text-xl font-bold mb-4">Signup</h2>

      <input
        {...register("name")}
        placeholder="Name"
        className="border p-2 w-full mb-3"
      />

      <input
        {...register("email")}
        placeholder="Email"
        className="border p-2 w-full mb-3"
      />

      <input
        {...register("password")}
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-3"
      />

      <select {...register("role")} className="border p-2 w-full mb-3">
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      {/* 
      <button className="bg-green-600 text-white w-full py-2">
        Signup
      </button> */}

      <div className="mt-8 text-center">
        {/* Changed to type="submit" so it triggers onSubmit */}
        <button
          type="submit"
          className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
        >
          Sign up
        </button>

        <p className="mt-4 text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-bold hover:text-indigo-700"
          >
            Login
          </Link>
        </p>
      </div>
    </form>
  );
};

export default Signup;
