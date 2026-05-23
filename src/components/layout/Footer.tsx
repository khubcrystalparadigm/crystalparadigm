"use client";

import Link from "next/link";
import Image from "next/image";
import { Linkedin, Instagram, Mail, Mail as MailIcon, ExternalLink } from "lucide-react";
import { footerLinks, socialLinks } from "@/data/nav";

const iconMap: Record<string, React.ReactNode> = {
  linkedin: <Linkedin className="w-5 h-5" />,
  instagram: <Instagram className="w-5 h-5" />,
  mail: <Mail className="w-5 h-5" />,
};

const MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.122!2d78.6214986!3d17.3941203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9fcca00e1c7f%3A0xf4e90cf1634579fa!2sTeleparadigm+Towers!5e0!3m2!1sen!2sin!4v1716380000000!5m2!1sen!2sin";
const MAPS_LINK = "https://www.google.com/maps/place/Teleparadigm+Towers/@17.3941203,78.6214986,17z/data=!4m14!1m7!3m6!1s0x3bcb9fcca00e1c7f:0xf4e90cf1634579fa!2sTeleparadigm+Towers!8m2!3d17.3941203!4d78.6214986!16s%2Fg%2F11y686f1t5!3m5!1s0x3bcb9fcca00e1c7f:0xf4e90cf1634579fa!8m2!3d17.3941203!4d78.6214986!16s%2Fg%2F11y686f1t5?entry=ttu";

export function Footer() {
  return (
    <footer className="relative bg-[#f0f2f8] border-t border-slate-200">
      {/* Subtle top accent gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent" />

      <div className="container-main section-padding py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">

          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div
                className="relative w-10 h-10 sm:w-12 sm:h-12 overflow-hidden flex-shrink-0"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <Image
                  src="/images/logo.png"
                  alt="Crystal Paradigm Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-heading font-bold text-base sm:text-lg text-slate-800">
                CRYSTAL PARADIGM
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              AI-driven materials research for a sustainable energy future.
            </p>

            {/* Socials */}
            <div>
              <h5 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">
                SOCIALS
              </h5>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-500 hover:text-indigo-500 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
                    aria-label={link.label}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {iconMap[link.icon]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-xs text-indigo-400 uppercase tracking-wider mb-5">
              QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-indigo-600 transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-indigo-500/60 group-hover:bg-indigo-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-xs text-indigo-400 uppercase tracking-wider mb-5">
              CONTACT
            </h4>
            <div className="space-y-4">
              <div className="text-sm text-slate-500 leading-relaxed">
                <p>SY No 32/A & 32/E2,</p>
                <p>Near NGIT College, Uppal,</p>
                <p>Hyderabad, Telangana – 500088</p>
              </div>
              <a
                href="mailto:khub.crystalparadigm@gmail.com"
                className="text-sm text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2 group"
              >
                <MailIcon className="w-4 h-4 text-indigo-500 group-hover:text-indigo-400 transition-colors" />
                <span>khub.crystalparadigm@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Find Us – Google Map */}
          <div>
            <h4 className="font-heading font-semibold text-xs text-indigo-400 uppercase tracking-wider mb-5">
              FIND US
            </h4>
            <div className="rounded-xl overflow-hidden border border-slate-200 h-40 sm:h-44 relative shadow-md shadow-slate-200">
              <iframe
                title="Crystal Paradigm Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={MAPS_EMBED}
                allowFullScreen
                aria-hidden="false"
              />
            </div>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors mt-3 inline-flex items-center gap-1.5"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Crystal Paradigm. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Built with AI · Materials Science · Innovation
          </p>
        </div>
      </div>
    </footer>
  );
}
