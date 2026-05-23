"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Linkedin, Instagram } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "khub.crystalparadigm@gmail.com",
    href: "mailto:khub.crystalparadigm@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Teleparadigm Towers, Hyderabad, India",
    href: "https://www.google.com/maps/place/Teleparadigm+Towers/@17.3941203,78.6214986,17z/data=!4m14!1m7!3m6!1s0x3bcb9fcca00e1c7f:0xf4e90cf1634579fa!2sTeleparadigm+Towers!8m2!3d17.3941203!4d78.6214986!16s%2Fg%2F11y686f1t5!3m5!1s0x3bcb9fcca00e1c7f:0xf4e90cf1634579fa!8m2!3d17.3941203!4d78.6214986!16s%2Fg%2F11y686f1t5?entry=ttu",
  },
];

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/crystalparadigm/" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/crystal_paradigm?igsh=NWd4dzRnMHN0d2Y%3D" },
  { icon: Mail, label: "Email", href: "mailto:khub.crystalparadigm@gmail.com" },
];

export function ContactInfo() {
  return (
    <Reveal>
      <div>
        <h1 className="page-heading mb-4 sm:mb-6">
          Get in Touch
        </h1>
        <p className="body-text mb-8 sm:mb-12">
          We&apos;d love to hear from you. Reach out for collaborations, partnerships, or any other inquiries.
        </p>

        <div className="space-y-6 sm:space-y-8">
          {contactDetails.map((detail, index) => (
            <motion.div
              key={detail.label}
              className="flex items-start gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <detail.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-heading font-semibold text-text-primary mb-1">
                  {detail.label}
                </p>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="text-sm sm:text-base text-text-secondary hover:text-primary transition-colors"
                  >
                    {detail.value}
                  </a>
                ) : (
                  <p className="text-sm sm:text-base text-text-secondary">{detail.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12">
          <p className="text-sm sm:text-base font-heading font-semibold text-text-primary mb-4">
            Follow Us
          </p>
          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/30 transition-all duration-200"
                aria-label={link.label}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
