import React, { useState } from "react";
import "./TuitionForm.css";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    Name: "",
    FatherName: "",
    GuardianName: "",
    MotherName: "",
    DateofBirth: "",
    class1: "",
    SubjectName: "",
    School: "",
    Board: "",
    Address: "",
    ContactNo: "",
    Email: "",
    DateofJoining: "",
    AgreeToDeclaration: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/forms/", formData); 
      alert("Form submitted successfully!");
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to submit form.");
    }
  };

  return (
    <div className="form-container">
      <h1>Student Registration Form</h1>
      <form onSubmit={handleSubmit}>
        {[
          ["Name", "Full Name"],
          ["FatherName", "Father's Name"],
          ["GuardianName", "Guardian's Name (optional)"],
          ["MotherName", "Mother's Name"],
          ["DateofBirth", "Date of Birth"],
          ["class1", "Class"],
          ["SubjectName", "Subjects (comma-separated)"],
          ["School", "School Name"],
          ["Board", "Board (State/CBSE/etc.)"],
          ["Address", "Address"],
          ["ContactNo", "Contact Number"],
          ["Email", "Email Address"],
          ["DateofJoining", "Date of Joining"],
        ].map(([field, label]) => (
          <div key={field} className="form-group">
            <label>{label}</label>
            <input
              type={
                field === "DateofBirth" || field === "DateofJoining"
                  ? "date"
                  : field === "Email"
                  ? "email"
                  : "text"
              }
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required={field !== "GuardianName"}
            />
          </div>
        ))}
        <div className="form-group checkbox">
          <input
            type="checkbox"
            name="AgreeToDeclaration"
            checked={formData.AgreeToDeclaration}
            onChange={handleChange}
          />
          <label>I agree to the declaration</label>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
