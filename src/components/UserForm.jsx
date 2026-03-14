import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const UserForm = ({ onSubmit, defaultValues, submitLabel = 'Create' }) => {
  // 1. Added 'reset' and 'formState' to the hook destructuring
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues });

  // 2. Keep form in sync when editing an existing user
  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const handleFormSubmit = (data) => {
    if (onSubmit) onSubmit(data);
    reset(); // Clears the form after successful submission
  };

  return (
    <div className="flex justify-center p-10">
      <form 
        onSubmit={handleSubmit(handleFormSubmit)} 
        className="bg-white p-4 shadow rounded space-y-3 w-80"
      >
        {/* Name Input */}
        <div>
          <input
            {...register("name", { required: "Please enter your name." })}
            placeholder="Name"
            className="border p-2 w-full"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        {/* Email Input */}
        <div>
          <input
            {...register("email", { required: "Email is required" })}
            placeholder="Email"
            className="border p-2 w-full"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>

        <button 
          type="submit" 
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          {submitLabel}
        </button>
      </form>
    </div>
  );
};

export default UserForm;


