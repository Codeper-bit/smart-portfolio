import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:olajidedaniel122@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="w-full bg-slate-950 py-14 sm:py-20 px-4 sm:px-6 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-indigo-400 font-medium text-xs sm:text-sm tracking-widest uppercase">
            Let&apos;s Connect
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            Get In Touch
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base px-2">
            Interested in an entry-level opportunity, collaboration, or simply want to connect? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left Column: Direct Contact Info & Links */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-4">
                Contact Information
              </h3>

              {/* Email */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 text-lg sm:text-xl shrink-0">
                  📧
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-400">
                    Email
                  </h4>
                  <a
                    href="mailto:olajidedaniel122@gmail.com"
                    className="text-slate-200 hover:text-indigo-400 font-medium text-sm sm:text-base transition break-all"
                  >
                    olajidedaniel122@gmail.com
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 text-lg sm:text-xl shrink-0">
                  💻
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-400">
                    GitHub
                  </h4>
                  <a
                    href="https://github.com/codeper-bit"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 hover:text-indigo-400 font-medium text-sm sm:text-base transition break-all"
                  >
                    github.com/codeper-bit
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 text-lg sm:text-xl shrink-0">
                  💼
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-400">
                    LinkedIn
                  </h4>
                  <a
                    href="https://www.linkedin.com/in/codeper-bit-8a8b3a410?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 hover:text-indigo-400 font-medium text-sm sm:text-base transition break-all"
                  >
                    linkedin.com/in/codeper-bit
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 text-lg sm:text-xl shrink-0">
                  💬
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-400">
                    WhatsApp
                  </h4>
                  <a
                    href="https://wa.me/2349139114254"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 hover:text-indigo-400 font-medium text-sm sm:text-base transition"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>


          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition"
                  />
                </div>
              </div>

              {/* Subject Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry / Job Opportunity"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition"
                />
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 transition duration-200 text-sm sm:text-base"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
