import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const templateParams = {
    name: formData.name,
    email: formData.email,
    subject: formData.subject,
    message: formData.message,
  };

  emailjs
    .send(
      "service_he8isog",
      "template_8utdtnh",
      templateParams,
      "a-HtOZkQWDu-cemjJ"
    )
    .then((res) => {
      console.log("SUCCESS:", res);
      alert("Message sent successfully!");
    })
    .catch((err) => {
      console.log("ERROR:", err.text || err);
      alert("Failed to send message!");
    });
};

  return (
    <div className="min-h-screen bg-white pt-24 px-6">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
        <p className="text-gray-500 mt-3">
          Have questions? We’re here to help you.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-50 p-8 rounded-2xl shadow-sm space-y-4"
        >
          <h2 className="text-2xl font-bold mb-4">Send Message</h2>

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="5"
            className="w-full border p-3 rounded-lg resize-none"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c2a58b] text-white py-3 rounded-lg font-semibold hover:bg-[#b39276] transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>

        {/* INFO */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="border p-6 rounded-2xl flex gap-4 items-center">
            <FaPhoneAlt className="text-[#c2a58b]" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-500">+91 9516687152</p>
            </div>
          </div>

          <div className="border p-6 rounded-2xl flex gap-4 items-center">
            <FaEnvelope className="text-[#c2a58b]" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-500">support@yvenue.com</p>
            </div>
          </div>

          <div className="border p-6 rounded-2xl flex gap-4 items-center">
            <FaMapMarkerAlt className="text-[#c2a58b]" />
            <div>
              <h3 className="font-semibold">Address</h3>
              <p className="text-gray-500">Gwalior, Madhya Pradesh, India</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;