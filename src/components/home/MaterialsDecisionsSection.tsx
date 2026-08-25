"use client";



import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import { Minus, Plus } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";

import { smoothEase } from "@/lib/utils";



const workflowSteps = [
  {
    title: "Accelerate Screening",
    description:
      "Rapid identification and Screening of  promising materials",
    gradient: "bg-gradient-to-br from-primary to-primary-soft",
  },
  {
    title: "Evaluate Potential",
    description: "Assess key performance, cost of materials",
    gradient: "bg-gradient-to-br from-primary-soft to-indigo-600",
  },
  {
    title: "Predict Performance",
    description: "Gain insights before moving to experimental validation",
    gradient: "bg-gradient-to-br from-indigo-600 to-blue-500",
  },
  {
    title: "Prioritize with Confidence",
    description: "Move from candidate exploration to informed material selection",
    gradient: "bg-gradient-to-br from-[#5548ff] to-[#4184ff]",
  },
];



const bodyParagraphs = [
  "CrystalParadigm brings together AI, data-driven modelling, scientific computing and computational materials science to help industries, R&D organizations, universities, research laboratories and technology startups identify promising materials, predict their performance and prioritize candidates for experimental validation.",
  "From initial screening to data-driven decision-making, we help reduce trial-and-error, shorten development cycles and improve confidence in materials research.",
];



function WorkflowCard({

  step,

  index,

  isOpen,

  onToggle,

}: {

  step: (typeof workflowSteps)[0];

  index: number;

  isOpen: boolean;

  onToggle: () => void;

}) {

  return (

    <motion.div

      className={`flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl ${step.gradient} shadow-sm transition-shadow duration-300 hover:shadow-md hover:shadow-primary/20 self-start`}

      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}

      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}

      viewport={{ once: true, margin: "-40px" }}

      transition={{ duration: 0.55, delay: index * 0.1, ease: smoothEase }}

    >

      <button

        type="button"

        onClick={onToggle}

        className="flex w-full items-center justify-between gap-3 px-4 py-5 text-left sm:px-5 sm:py-6"

        aria-expanded={isOpen}

      >

        <span className="text-sm font-semibold leading-snug text-white sm:text-[15px] tracking-tight">

          {step.title}

        </span>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white transition-transform duration-300">

          {isOpen ? (

            <Minus className="h-4 w-4 stroke-[2.5]" />

          ) : (

            <Plus className="h-4 w-4 stroke-[2.5]" />

          )}

        </span>

      </button>



      <AnimatePresence initial={false}>

        {isOpen && (

          <motion.div

            initial={{ height: 0, opacity: 0 }}

            animate={{ height: "auto", opacity: 1 }}

            exit={{ height: 0, opacity: 0 }}

            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}

            className="overflow-hidden"

          >

            <p className="border-t border-white/20 px-4 pb-5 text-sm leading-relaxed text-white/95 sm:px-5 sm:pb-6">

              {step.description}

            </p>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.div>

  );

}



export function MaterialsDecisionsSection() {

  const [openIndex, setOpenIndex] = useState<number | null>(0);



  const toggleCard = (index: number) => {

    setOpenIndex((prev) => (prev === index ? null : index));

  };



  return (

    <section className="pb-8 sm:pb-10 lg:pb-12">

      <div className="container-main section-padding">

        <Reveal>

          <div className="max-w-3xl">


            <motion.h2

              className="mb-6 font-heading text-3xl font-bold leading-[1.15] text-slate-900 sm:text-4xl lg:text-[2.65rem] tracking-tight"

              initial="hidden"

              whileInView="visible"

              viewport={{ once: true, margin: "-60px" }}

              variants={{

                hidden: {},

                visible: { transition: { staggerChildren: 0.08 } },

              }}

            >

              {[
                { text: "Accelerating ", highlight: false },
                { text: "Materials Discovery", highlight: true },
                { text: " with ", highlight: false },
                { text: "AI and Computational Science", highlight: true },
              ].map((segment, index) => (

                <motion.span

                  key={index}

                  className={segment.highlight ? "gradient-text-shimmer" : ""}

                  variants={{

                    hidden: { opacity: 0, y: 18, filter: "blur(8px)" },

                    visible: {

                      opacity: 1,

                      y: 0,

                      filter: "blur(0px)",

                      transition: { duration: 0.6, ease: smoothEase },

                    },

                  }}

                >

                  {segment.text}

                </motion.span>

              ))}

            </motion.h2>



            <motion.div

              className="max-w-2xl space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base"

              initial="hidden"

              whileInView="visible"

              viewport={{ once: true, margin: "-60px" }}

              variants={{

                hidden: {},

                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },

              }}

            >

              {bodyParagraphs.map((paragraph, index) => (

                <motion.p

                  key={index}

                   className=""

                  variants={{

                    hidden: { opacity: 0, y: 16, filter: "blur(6px)" },

                    visible: {

                      opacity: 1,

                      y: 0,

                      filter: "blur(0px)",

                      transition: { duration: 0.55, ease: smoothEase },

                    },

                  }}

                >

                  {paragraph}

                </motion.p>

              ))}

            </motion.div>

          </div>

        </Reveal>



        <div className="mt-10 grid grid-cols-1 items-start gap-4 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">

          {workflowSteps.map((step, index) => (

            <WorkflowCard

              key={step.title}

              step={step}

              index={index}

              isOpen={openIndex === index}

              onToggle={() => toggleCard(index)}

            />

          ))}

        </div>

      </div>

    </section>

  );

}


