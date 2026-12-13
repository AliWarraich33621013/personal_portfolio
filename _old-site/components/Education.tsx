"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const education = {
  institution: "National University of Computer and Emerging Sciences",
  degree: "BSc Computer Science",
  location: "Islamabad, Pakistan",
  dates: "2022-2026",
  courses: [
    "Web Development",
    "Software Engineering",
    "C++ Programming",
    "Python Development",
    "NLP",
    "Applied AI/ML",
  ],
};

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" ref={ref} className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-500/10 dark:from-green-500/20 to-emerald-500/10 dark:to-emerald-500/20 rounded-full blur-3xl" />
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-foreground dark:text-foreground">{education.degree}</CardTitle>
                  <p className="text-muted-foreground dark:text-muted-foreground/80 mt-1">
                    {education.institution}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground dark:text-muted-foreground/80">
                <span>{education.location}</span>
                <span>•</span>
                <span>{education.dates}</span>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-foreground dark:text-foreground">Relevant Courses:</h4>
                <div className="flex flex-wrap gap-2">
                  {education.courses.map((course, index) => (
                    <motion.span
                      key={course}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.8 }
                      }
                      transition={{
                        duration: 0.3,
                        delay: 0.4 + index * 0.1,
                      }}
                      className="px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary/90 dark:font-semibold rounded-full text-sm"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
