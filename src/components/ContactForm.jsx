import React, { useState } from "react";
import axios from "axios";


function ContactForm() {
  // State for form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // State for status messages
  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
  "http://localhost:8080/portfolio-project/backend/save_contact.php", // backend API
        formData,
        {
          headers: {
            "Content-Type": "application/json", // sending JSON
          },
        }
      );

      if (response.data.status === "success") {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // clear form
      } else {
        setStatus("❌ " + response.data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("⚠️ Server error, please try again later.");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <center>
      <h2>Contact Me</h2>
      </center>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Enter your message"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Send</button>
      </form>

      {status && <p className="status">{status}</p>}
    </section>
  );
}

export default ContactForm;
