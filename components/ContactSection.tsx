"use client";

import { useState, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // Simulate API request delay
    setTimeout(() => {
      console.log("Form Submission Data:", formData);
      setStatus("success");
      // Reset form
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-background-dark border-t border-border-dark/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Get In Touch<span className="text-accent font-black">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded mx-auto" />
          <p className="text-text-secondary max-w-md mx-auto mt-4 text-sm leading-relaxed">
            Have a question, feedback, or a project in mind? Drop me a message and let's collaborate.
          </p>
        </div>

        {/* Contact Form Wrapper */}
        <div className="max-w-lg mx-auto">
          {status === "success" ? (
            <div className="glass p-8 rounded-2xl text-center shadow-xl border border-accent/40 animate-fade-in">
              <span className="text-4xl inline-block mb-4">✉️</span>
              <h3 className="text-xl font-bold text-white mb-2">Message Sent Successfully!</h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                Thank you for reaching out. I've received your submission and will get back to you shortly.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="px-6 py-2 rounded-lg bg-accent text-background-dark hover:bg-accent-hover font-semibold transition-colors duration-300"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl shadow-xl space-y-6">
              {/* Form Error Message */}
              {status === "error" && (
                <div className="p-4 bg-red-950/40 border border-red-500/50 rounded-lg text-red-200 text-xs font-semibold">
                  Please fill in all fields before submitting.
                </div>
              )}

              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="w-full px-4 py-3 rounded-lg bg-background-dark/80 border border-border-dark text-white text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent disabled:opacity-50 transition-all duration-300"
                  placeholder="John Doe"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="w-full px-4 py-3 rounded-lg bg-background-dark/80 border border-border-dark text-white text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent disabled:opacity-50 transition-all duration-300"
                  placeholder="john@example.com"
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-white uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  className="w-full px-4 py-3 rounded-lg bg-background-dark/80 border border-border-dark text-white text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent disabled:opacity-50 transition-all duration-300 resize-none"
                  placeholder="Hi Alhassan, let's talk about..."
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3.5 rounded-lg bg-accent text-background-dark hover:bg-accent-hover font-semibold transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.15)] hover:shadow-[0_0_20px_rgba(34,211,238,0.35)] disabled:opacity-50 transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2"
              >
                {status === "submitting" ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-background-dark" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
