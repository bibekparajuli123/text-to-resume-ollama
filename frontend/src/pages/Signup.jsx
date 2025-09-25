import React, { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // Handle signup logic here (e.g., API call)
    alert("Signup successful!");
  };

  return (
    <div className="container mx-auto max-w-md p-6">
      <h2 className="text-3xl mb-6">Sign Up</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required className="input input-bordered" />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required className="input input-bordered" />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="input input-bordered" />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required className="input input-bordered" />
        <button type="submit" className="btn btn-primary">Sign Up</button>
      </form>

      <p className="mt-4 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
          Log In
        </Link>
      </p>
    </div>
  );
};

export default Signup;
