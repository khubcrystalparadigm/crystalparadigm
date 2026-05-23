"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Check, AlertCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  organization: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organization?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.organization.trim()) newErrors.organization = "Organization is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setSubmitError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setIsSuccess(true);
      setFormData({ name: "", email: "", organization: "", message: "" });
      setTimeout(() => setIsSuccess(false), 6000);
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <Reveal delay={0.2}>
      <div className="relative">
        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-card p-6 sm:p-8 lg:p-10 space-y-5 sm:space-y-6"
        >
          {isSuccess && (
            <motion.div
              className="flex items-center gap-3 p-4 rounded-xl bg-green-50 text-green-700 text-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Check className="w-5 h-5 flex-shrink-0" />
              Thank you! Your message has been received. We'll get back to you soon.
            </motion.div>
          )}

          {submitError && (
            <motion.div
              className="flex items-center gap-3 p-4 rounded-xl bg-red-50 text-red-700 text-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {submitError}
            </motion.div>
          )}

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Your Name <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                errors.name ? "border-red-300 focus:border-red-400" : "border-border focus:border-primary"
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs sm:text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Your Email <span className="text-primary">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                errors.email ? "border-red-300 focus:border-red-400" : "border-border focus:border-primary"
              }`}
              placeholder="mail@example.com"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs sm:text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Organization <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                errors.organization ? "border-red-300 focus:border-red-400" : "border-border focus:border-primary"
              }`}
              placeholder="Your organization"
            />
            {errors.organization && (
              <p className="mt-1.5 text-xs sm:text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.organization}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Message <span className="text-primary">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none ${
                errors.message ? "border-red-300 focus:border-red-400" : "border-border focus:border-primary"
              }`}
              placeholder="Tell us about your inquiry..."
            />
            {errors.message && (
              <p className="mt-1.5 text-xs sm:text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.message}
              </p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-soft text-white font-medium rounded-button text-sm sm:text-base shadow-button-glow hover:shadow-glow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>
      </div>
    </Reveal>
  );
}
