import { useState } from "react";

function RegisterForm() {
  const [formData, setFormData] = useState({ // to store our input values, we use state
    name: "",
    email: "",
    password: ""
  });

  function handleChange(e) { // to handle input changes
    setFormData({
      ...formData,           // spread operator to copy existing data,why we need to copy existing data? because when we update one field, we don't want to lose the other fields' data

      [e.target.name]: e.target.value // dynamic key to update the specific field that changed, e.target.name gives the name of the input field that triggered the event, e.target.value gives the current value of that input field
    });
  }

  function handleSubmit(e) { // to handle form submission
    e.preventDefault(); // prevents page refresh means the data is not lost
    console.log("Form Submitted:", formData);
  }

  // onSubmit event to handle form submission, when user clicks submit button, handleSubmit is called
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name" // name and value are sent as key-value pairs. server can use the name to identify the data
        placeholder="Enter name"
        onChange={handleChange}   // onChange event to capture user input, whenever user types something, handleChange is called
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
