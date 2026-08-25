"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Check, AlertCircle, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z
  .object({
    name: z
      .string()
      .transform((val) => val.trim())
      .pipe(
        z
          .string()
          .min(2, "Name must be at least 2 characters")
          .max(100, "Name must not exceed 100 characters")
          .refine(
            (val) => /[a-zA-Z\u00C0-\u024F]/.test(val),
            "Name must contain letters and cannot consist of only numbers or symbols"
          )
          .refine(
            (val) => /^[a-zA-Z\u00C0-\u024F\s'\-.]+$/.test(val),
            "Name contains invalid characters. Allowed: letters, spaces, hyphens and apostrophes"
          )
      ),
    email: z
      .string()
      .transform((val) => val.trim())
      .pipe(
        z
          .string()
          .min(1, "Email address is required")
          .email("Please enter a valid email address")
          .refine(
            (val) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val),
            "Please enter a valid email address (e.g., name@gmail.com, name@email.com, name@yahoo.com)"
          )
      ),
    collaboration_type: z.string().min(1, "Please select an inquiry type"),
    other_type: z.string().optional(),
    organization: z
      .string()
      .transform((val) => val.trim())
      .pipe(
        z
          .string()
          .min(1, "Organization is required")
          .max(100, "Organization name must not exceed 100 characters")
          .refine(
            (val) => /^[a-zA-Z0-9\s.\-&',]+$/.test(val),
            "Organization name cannot contain special characters"
          )
      ),
    message: z
      .string()
      .transform((val) => val.trim())
      .pipe(z.string().min(1, "Message is required")),
  })
  .superRefine((data, ctx) => {
    if (data.collaboration_type === "Other") {
      if (!data.other_type || data.other_type.trim().length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please specify your inquiry type (at least 2 characters)",
          path: ["other_type"],
        });
      }
    }
  });

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      collaboration_type: "",
      other_type: "",
      organization: "",
      message: "",
    },
  });

  const selectedCollaborationType = watch("collaboration_type");

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(null);
    try {
      const finalPayload = {
        name: data.name,
        email: data.email,
        collaboration_type:
          data.collaboration_type === "Other" && data.other_type
            ? `Other: ${data.other_type.trim()}`
            : data.collaboration_type,
        organization: data.organization,
        message: data.message,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalPayload),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setSubmitError(result.error || "Something went wrong. Please try again.");
        return;
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 6000);
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    }
  };

  // Helper for input styling based on validation state
  const getInputStyles = (fieldName: keyof ContactFormData) => {
    if (errors[fieldName]) return "border-red-500 focus:border-red-600 bg-red-50/50 text-gray-900 focus:ring-red-200";
    return "border-gray-300 focus:border-primary bg-white text-gray-900 focus:ring-primary/20";
  };

  return (
    <Reveal delay={0.2}>
      <div className="relative">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="glass-card rounded-card p-6 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 bg-white/90 backdrop-blur-xl shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Get in Touch</h2>
          </div>

          {isSuccess && (
            <motion.div
              className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-medium"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Check className="w-5 h-5 flex-shrink-0 text-green-600" />
              Thank you! Your message has been received. We&apos;ll get back to you soon.
            </motion.div>
          )}

          {submitError && (
            <motion.div
              className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600" />
              {submitError}
            </motion.div>
          )}

          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("name")}
              placeholder="Your full name"
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 transition-all ${getInputStyles("name")}`}
            />
            {errors.name && (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.name.message}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Your Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="mail@example.com"
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 transition-all ${getInputStyles("email")}`}
            />
            {errors.email && (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.email.message}
              </p>
            )}
          </div>

          {/* Inquiry Type Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Inquiry Type <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                {...register("collaboration_type")}
                className={`w-full px-4 sm:px-5 py-3 sm:py-4 appearance-none rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 transition-all ${getInputStyles("collaboration_type")}`}
              >
                <option value="" disabled hidden>Select inquiry type</option>
                <option value="Academic Research">Academic Research</option>
                <option value="Commercial R&D">Commercial R&D</option>
                <option value="Investor Inquiry">Investor Inquiry</option>
                <option value="Internship">Internship</option>
                <option value="Other">Other</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
            {errors.collaboration_type && (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.collaboration_type.message}
              </p>
            )}

            {/* Separate box when user selects "Other" */}
            <AnimatePresence>
              {selectedCollaborationType === "Other" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 overflow-hidden"
                >
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Specify Inquiry Type <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("other_type")}
                    placeholder="Please specify your inquiry type"
                    className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 transition-all ${getInputStyles("other_type")}`}
                  />
                  {errors.other_type && (
                    <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.other_type.message}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Organization Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Organization <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("organization")}
              placeholder="Your organization"
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 transition-all ${getInputStyles("organization")}`}
            />
            {errors.organization && (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.organization.message}
              </p>
            )}
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register("message")}
              rows={5}
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 transition-all resize-none ${getInputStyles("message")}`}
              placeholder="Tell us about your inquiry..."
            />
            {errors.message && (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.message.message}
              </p>
            )}
          </div>

          {/* Footer Area: Submit */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-6 pt-4">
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
          </div>

          <div className="pt-4 flex items-center justify-center gap-2 text-xs text-gray-500 font-medium border-t border-gray-100">
            <Lock className="w-3.5 h-3.5" />
            Your information is secure and will not be shared.
          </div>
        </form>
      </div>
    </Reveal>
  );
}

