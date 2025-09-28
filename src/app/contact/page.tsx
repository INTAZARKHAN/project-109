"use client";
import React, { useState } from "react";

const CONTACT_EMAIL = "abbasnafees682@gmail.com";

const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject || `Message from ${name || "Website Visitor"}`
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name}`)}`;
    window.location.href = mailto;
  };

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Get in touch</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-xl space-y-4">
        <input className="w-full p-3 border rounded" placeholder="Name *" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="w-full p-3 border rounded" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <textarea className="w-full p-3 border rounded h-40" placeholder="Message *" value={message} onChange={(e) => setMessage(e.target.value)} required />
        <div>
          <label className="text-sm"><input type="checkbox" className="mr-2" required/> I allow this website to store my submission so they can respond to my inquiry.</label>
        </div>
        <button type="submit" className="bg-sky-600 text-white px-5 py-3 rounded">Submit</button>
      </form>

      <div className="mt-6 text-sm text-gray-700">
        <p>Phone: +92 345 5620621</p>
        <p>Email: <a href="mailto:abbasnafees682@gmail.com" className="text-sky-600">abbasnafees682@gmail.com</a></p>
        <p>Location: Lahore, PB PK</p>
      </div>
    </section>
  );
};

export default ContactPage;
