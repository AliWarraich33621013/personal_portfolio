"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

const profileText =
  "Hardworking and self-driven BSc Computer Science student with practical experience in full-stack web development (MERN) and WordPress. Comfortable building web applications, dashboards, and e-commerce sites from design through deployment. Skilled in problem-solving, teamwork, and adapting to new technologies. Eager to contribute to innovative projects in Industry.";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding bg-muted/30 dark:bg-muted/10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-foreground dark:text-foreground/90">
                {profileText}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
