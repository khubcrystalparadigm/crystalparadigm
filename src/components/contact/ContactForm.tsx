"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Check, AlertCircle, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  collaboration_type: z.string().min(1, "Please select a collaboration type"),
  organization: z.string().min(1, "Please enter your organization"),
  message: z.string().min(1, "Please enter a message"),
  is_not_robot: z.boolean().refine((val) => val === true, "You must check this box"),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface CaptchaChallenge {
  id: string;
  target: string;
  images: {
    id: number;
    url: string;
    isCorrect: boolean;
  }[];
}

const CHALLENGES: CaptchaChallenge[] = [
  {
    id: "traffic-lights",
    target: "Traffic Lights",
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1508581940740-45318b7c3946?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Traffic Light Tokyo
      { id: 2, url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Studying
      { id: 3, url: "https://images.unsplash.com/photo-1494548162494-384bba4ab999?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Nature
      { id: 4, url: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Guitar
      { id: 5, url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Yosemite
      { id: 6, url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Forest
      { id: 7, url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Mountain
      { id: 8, url: "https://images.unsplash.com/photo-1572945289962-1459cfd7a35b?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Traffic Light City
      { id: 9, url: "https://images.unsplash.com/photo-1562158074-98442a5ec2c7?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Traffic Light UK
    ]
  },
  {
    id: "bicycles",
    target: "Bicycles",
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Bicycle 1
      { id: 2, url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Yosemite
      { id: 3, url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Bicycle 2
      { id: 4, url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Dog
      { id: 5, url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Mountain
      { id: 6, url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Path
      { id: 7, url: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // City Bus
      { id: 8, url: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Bicycle 3
      { id: 9, url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Studying
    ]
  },
  {
    id: "crosswalks",
    target: "Crosswalks",
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Yosemite
      { id: 2, url: "https://images.unsplash.com/photo-1556122071-e404be74579d?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Crosswalk 1
      { id: 3, url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Forest
      { id: 4, url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Mountain
      { id: 5, url: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Crosswalk 2
      { id: 6, url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Path
      { id: 7, url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Beach
      { id: 8, url: "https://images.unsplash.com/photo-1555881400-74d7acf9ddec?w=150&auto=format&fit=crop&q=60", isCorrect: true }, // Crosswalk 3
      { id: 9, url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=150&auto=format&fit=crop&q=60", isCorrect: false }, // Studying
    ]
  }
];

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [captchaState, setCaptchaState] = useState<'idle' | 'verifying' | 'verified'>('idle');
  
  // Custom Google-reCAPTCHA simulation states
  const [showChallenge, setShowChallenge] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<CaptchaChallenge>(CHALLENGES[0]);
  const [selectedImages, setSelectedImages] = useState<number[]>([]);
  const [challengeError, setChallengeError] = useState(false);
  const [mousePoints, setMousePoints] = useState<{ x: number; y: number }[]>([]);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePoints((prev) => {
      const newPoints = [...prev, { x: e.clientX, y: e.clientY }];
      if (newPoints.length > 30) newPoints.shift();
      return newPoints;
    });
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields },
    reset,
    setValue,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      collaboration_type: "",
      organization: "",
      message: "",
      is_not_robot: false,
    },
  });

  const handleCaptchaClick = () => {
    if (captchaState === 'verifying' || captchaState === 'verified') return;
    setCaptchaState('verifying');
    
    // Analyze mouse movement path
    // If the path length is < 4, it means no mouse movement happened (keyboard trigger or standard bot).
    const isBot = mousePoints.length < 4;

    setTimeout(() => {
      if (isBot || Math.random() < 0.45) {
        // Trigger verification challenge
        const randomChallenge = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
        setCurrentChallenge(randomChallenge);
        setSelectedImages([]);
        setChallengeError(false);
        setShowChallenge(true);
      } else {
        // Instant pass (high human score)
        setCaptchaState('verified');
        setValue("is_not_robot", true, { shouldValidate: true });
      }
    }, 1200);
  };

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setSubmitError(result.error || "Something went wrong. Please try again.");
        return;
      }

      setIsSuccess(true);
      reset();
      setCaptchaState('idle');
      setTimeout(() => setIsSuccess(false), 6000);
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    }
  };

  // Helper for input styling based on validation state
  const getInputStyles = (fieldName: keyof ContactFormData) => {
    if (errors[fieldName]) return "border-red-400 focus:border-red-500 bg-red-50/30";
    if (touchedFields[fieldName] && !errors[fieldName]) return "border-green-400 focus:border-green-500 bg-green-50/30";
    return "border-border focus:border-primary bg-white";
  };

  return (
    <Reveal delay={0.2}>
      <div className="relative" onMouseMove={handleMouseMove}>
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
              className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Check className="w-5 h-5 flex-shrink-0" />
              Thank you! Your message has been received. We'll get back to you soon.
            </motion.div>
          )}

          {submitError && (
            <motion.div
              className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {submitError}
            </motion.div>
          )}

          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Your Name <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              {...register("name")}
              placeholder="Your full name"
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${getInputStyles("name")}`}
            />
            {errors.name ? (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.name.message}
              </p>
            ) : touchedFields.name ? (
              <p className="mt-2 text-xs sm:text-sm text-green-500 flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5" /> Looks good!
              </p>
            ) : null}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Your Email <span className="text-primary">*</span>
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="mail@example.com"
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${getInputStyles("email")}`}
            />
            {errors.email ? (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email.message}
              </p>
            ) : touchedFields.email ? (
              <p className="mt-2 text-xs sm:text-sm text-green-500 flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5" /> Looks good!
              </p>
            ) : null}
          </div>

          {/* Collaboration Type Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Collaboration Type <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <select
                {...register("collaboration_type")}
                className={`w-full px-4 sm:px-5 py-3 sm:py-4 appearance-none rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${getInputStyles("collaboration_type")}`}
              >
                <option value="" disabled hidden>Select collaboration type</option>
                <option value="Academic Research">Academic Research</option>
                <option value="Commercial R&D">Commercial R&D</option>
                <option value="Investor Inquiry">Investor Inquiry</option>
                <option value="Careers">Careers</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
            {errors.collaboration_type ? (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.collaboration_type.message}
              </p>
            ) : touchedFields.collaboration_type ? (
              <p className="mt-2 text-xs sm:text-sm text-green-500 flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5" /> Looks good!
              </p>
            ) : null}
          </div>

          {/* Organization Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Organization <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              {...register("organization")}
              placeholder="Your organization"
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${getInputStyles("organization")}`}
            />
            {errors.organization ? (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.organization.message}
              </p>
            ) : touchedFields.organization ? (
              <p className="mt-2 text-xs sm:text-sm text-green-500 flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5" /> Looks good!
              </p>
            ) : null}
          </div>

          {/* Message Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Message <span className="text-primary">*</span>
            </label>
            <textarea
              {...register("message")}
              rows={5}
              className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-button border text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none ${getInputStyles("message")}`}
              placeholder="Tell us about your inquiry..."
            />
            {errors.message ? (
              <p className="mt-2 text-xs sm:text-sm text-red-500 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.message.message}
              </p>
            ) : touchedFields.message ? (
              <p className="mt-2 text-xs sm:text-sm text-green-500 flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5" /> Looks good!
              </p>
            ) : null}
          </div>

          {/* Footer Area: Checkbox and Submit */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4">
            <div className="flex flex-col gap-2">
              <input type="hidden" {...register("is_not_robot")} />
              <div 
                onClick={handleCaptchaClick}
                className="w-[302px] h-[76px] bg-[#f9f9f9] border border-[#d3d3d3] rounded-[3px] p-3 flex items-center justify-between shadow-sm cursor-pointer hover:border-[#c1c1c1] select-none transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-7 h-7 bg-white border-2 border-[#c1c1c1] rounded-[2px] flex items-center justify-center flex-shrink-0 transition-colors">
                    {captchaState === 'verifying' && (
                      <div className="w-4 h-4 border-2 border-[#4d90fe] border-t-transparent rounded-full animate-spin" />
                    )}
                    {captchaState === 'verified' && (
                      <motion.svg 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1 }} 
                        className="w-6 h-6 text-[#00a85a]" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor" 
                        strokeWidth="3.5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </motion.svg>
                    )}
                  </div>
                  <div className="text-left">
                    <span className="text-[14px] font-sans font-medium text-[#2d2d2d] block leading-none">
                      I'm not a robot
                    </span>
                    <span className="text-[10px] text-gray-500 mt-1 block leading-none">This helps us prevent spam.</span>
                  </div>
                </div>
                
                {/* reCAPTCHA Logo and Brand */}
                <div className="flex flex-col items-center justify-center pr-1 text-center select-none">
                  <svg className="w-8 h-8 text-[#4d90fe]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                  </svg>
                  <span className="text-[8px] font-bold text-[#555] tracking-wider mt-0.5 uppercase">reCAPTCHA</span>
                  <div className="flex gap-1 text-[8px] text-[#555] mt-0.5 font-sans">
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="hover:underline">Privacy</a>
                    <span>•</span>
                    <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="hover:underline">Terms</a>
                  </div>
                </div>
              </div>
              
              {errors.is_not_robot && (
                <p className="text-xs text-red-500 font-medium flex items-center gap-1.5 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.is_not_robot.message}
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
          </div>

          <div className="pt-4 flex items-center justify-center gap-2 text-xs text-gray-500 font-medium border-t border-gray-100">
            <Lock className="w-3.5 h-3.5" />
            Your information is secure and will not be shared.
          </div>
        </form>

        {/* reCAPTCHA Image Verification Modal */}
        {showChallenge && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-[9999] p-4 select-none">
            <div className="bg-white w-[352px] shadow-2xl rounded-sm border border-gray-300 flex flex-col p-2 select-none text-left">
              {/* Header */}
              <div className="bg-[#4a90e2] text-white p-6 rounded-t-sm">
                <span className="text-[13px] font-light block opacity-90 leading-tight">Select all squares with</span>
                <span className="text-[26px] font-bold block leading-none my-1.5">{currentChallenge.target}</span>
                <span className="text-[13px] font-light block opacity-90 leading-tight">If there are none, click skip</span>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-3 gap-1 mt-2 mb-2 p-1 bg-[#f5f5f5]">
                {currentChallenge.images.map((img) => {
                  const isSelected = selectedImages.includes(img.id);
                  return (
                    <div 
                      key={img.id}
                      onClick={() => {
                        setSelectedImages(prev => 
                          prev.includes(img.id) 
                            ? prev.filter(id => id !== img.id) 
                            : [...prev, img.id]
                        );
                      }}
                      className="relative aspect-square cursor-pointer overflow-hidden group select-none"
                    >
                      <img 
                        src={img.url} 
                        alt="challenge asset"
                        className={`w-full h-full object-cover transition-transform duration-200 select-none ${
                          isSelected ? 'scale-[0.88] border-4 border-[#4a90e2]' : 'group-hover:scale-105'
                        }`}
                      />
                      {isSelected && (
                        <div className="absolute top-1 left-1 bg-[#4a90e2] text-white rounded-full p-0.5 flex items-center justify-center w-5 h-5 shadow-sm border border-white">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {challengeError && (
                <div className="px-2 py-1 text-xs font-semibold text-red-500 mb-2">
                  Incorrect selection. Please check new images.
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-3 px-1 mt-1">
                {/* Helper Action Icons */}
                <div className="flex items-center gap-4 text-gray-500">
                  <button 
                    type="button"
                    onClick={() => {
                      const currentIdx = CHALLENGES.findIndex(c => c.id === currentChallenge.id);
                      const nextIdx = (currentIdx + 1) % CHALLENGES.length;
                      setCurrentChallenge(CHALLENGES[nextIdx]);
                      setSelectedImages([]);
                      setChallengeError(false);
                    }}
                    className="hover:text-gray-800 transition-colors"
                    title="Get a new challenge"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
                  </button>
                  <button type="button" className="opacity-50 cursor-not-allowed">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 10v3c0 .6.4 1 1 1h4v-5H3a1 1 0 0 0-1 1Z"/><path d="M22 10v3c0 .6-.4 1-1 1h-4v-5h4c.6 0 1 .4 1 1Z"/><path d="M14 7h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3Z"/><path d="M14 12a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z"/></svg>
                  </button>
                  <button type="button" className="opacity-50 cursor-not-allowed">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                  </button>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => {
                    const correctIds = currentChallenge.images.filter(img => img.isCorrect).map(img => img.id);
                    const isMatch = selectedImages.length === correctIds.length && 
                                    selectedImages.every(id => correctIds.includes(id));
                    
                    if (isMatch) {
                      setShowChallenge(false);
                      setCaptchaState('verified');
                      setValue("is_not_robot", true, { shouldValidate: true });
                    } else {
                      setChallengeError(true);
                      setTimeout(() => {
                        const currentIdx = CHALLENGES.findIndex(c => c.id === currentChallenge.id);
                        const nextIdx = (currentIdx + 1) % CHALLENGES.length;
                        setCurrentChallenge(CHALLENGES[nextIdx]);
                        setSelectedImages([]);
                      }, 1200);
                    }
                  }}
                  className="px-6 py-2.5 bg-[#4a90e2] hover:bg-[#357abd] text-white text-xs font-bold rounded-sm tracking-wide shadow-sm transition-colors uppercase"
                >
                  {selectedImages.length === 0 ? "Skip" : "Verify"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Reveal>
  );
}
