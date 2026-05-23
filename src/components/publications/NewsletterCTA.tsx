"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="container-main section-padding">
        <Reveal>
          <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-background-soft to-white border border-border p-8 sm:p-12 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="section-heading mb-4 sm:mb-6">
                  Stay Updated!
                </h2>
                <p className="body-text mb-6 sm:mb-8">
                  Subscribe to our newsletter for the latest research updates and publications.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-button border border-border bg-white text-sm sm:text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  />
                  <motion.button
                    type="submit"
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-primary-soft text-white font-medium rounded-button text-sm sm:text-base shadow-button-glow hover:shadow-glow-md transition-all"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {submitted ? "Subscribed!" : "Subscribe"}
                  </motion.button>
                </form>
              </div>
              <div className="relative hidden lg:block">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-soft/5 rounded-2xl blur-[40px]" />
                <img
                  src="/images/5_Abstract_3D_Render_of_a_Molecular.png"
                  alt="Molecular Network"
                  className="relative w-full h-auto rounded-2xl"
                />
              </div>
            </div>
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/5 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary-soft/5 rounded-full blur-[80px]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
