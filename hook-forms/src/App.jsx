import { useState } from "react";

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault(); // prevents page refresh
    console.log("Form Submitted:", formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Enter name"
        onChange={handleChange}
        value={formData.name}
      />
      <input
        name="email"
        placeholder="Enter email"
        onChange={handleChange}
        value={formData.email}
      />
      <input
        name="password"
        type="password"
        placeholder="Enter password"
        onChange={handleChange}
        value={formData.password}
      />
      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterForm;
