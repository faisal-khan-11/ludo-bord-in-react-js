import React from "react";
import { useState } from "react";
import  "./index.css"
export default function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    password: "",
    textArea: "",
  });

  let HandleInputs = (event) => {
    const { name, value } = event.target;

    setFormData((PrevData) => ({
      ...PrevData,
      [name]: value,
    }));
  };
  const HandleSubmit = (event) => {
     event.preventDefault();
    console.log("form data submitted");
  };

 
  return (
    <form onSubmit={HandleSubmit}className="form-container">
      <label htmlFor="Full Name">Full Name</label>
      <input
        value={formData.fullName}
        type="text"
        placeholder="Full Name"
        id="fullName"
        onChange={HandleInputs}
        name="fullName"
        className="input-field"
      />
      <br />
      <br />
      <label htmlFor="password">Password</label>
      <input
        type="password"
        value={formData.password}
        name="password"
        id="password"
        placeholder="Enter your password"
        onChange={HandleInputs}
        className="input-field"
      />
      <br />
      <br />
      <label htmlFor="Text Area">Text Area</label>
      <textarea
        name="textArea"
        id="textArea"
        value={formData.textArea}
        placeholder="Your Message"
        onChange={HandleInputs}
        className="input-field"
      ></textarea>
      <br /> <br />
     <button onSubmit={HandleSubmit} className="submit-button">submit</button>
    </form>
  )
}
