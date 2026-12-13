"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const experiences = [
  {
    company: "CodeAlpha",
    role: "Front-End Developer Intern",
    location: "Remote",
    dates: "Oct 2025 - Nov 2025",
    responsibilities: [
      "Implemented responsive UI components using React and modern JavaScript patterns.",
      "Optimized front-end performance and accessibility for multiple pages.",
      "Collaborated on feature specifications and wrote documentation for components.",
    ],
  },
  {
    company: "Nexium",
    role: "Web Development Intern",
    location: "Remote",
    dates: "July 2025",
    responsibilities: [
      "Worked on MERN-stack assignments and project-based tasks: built backend APIs (Node/Express) and integrated with React front-ends.",
      "Implemented authentication, database models, and CRUD endpoints; participated in code reviews.",
      "Practiced Git workflows, project tracking, and remote collaboration.",
    ],
  },
  {
    company: "CoLab Point, Gujrat",
    role: "Web Development Intern",
    location: "On-site",
    dates: "July 2024",
    responsibilities: [
      "Learned and contributed to WordPress-based client projects.",
      "Developed custom themes and configured plugins to match client UI/UX requirements.",
      "Assisted in site deployments, basic troubleshooting, and content updates.",
    ],
  },
  {
    company: "Self-employed",
    role: "Freelance Web Developer / WooCommerce Specialist",
    location: "Remote",
    dates: "2024-2025",
    project: "True Luxurious",
    projectUrl: "https://trueluxurious.com",
    responsibilities: [
      "Full WooCommerce e-commerce site developed from scratch to client delivery, including UI/UX, product setup, payment/configuration, and deployment.",
      "End-to-end responsibilities: requirement gathering, design prototyping, WordPress theme customization, plugin integration, testing, and documentation.",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-emerald-500 to-green-400 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center z-10 border-4 border-background">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  <Card className="flex-1 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-500/10 dark:from-green-500/20 to-emerald-500/10 dark:to-emerald-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div>
                          <CardTitle className="text-2xl text-foreground dark:text-foreground">{exp.role}</CardTitle>
                          <p className="text-primary dark:text-primary/90 font-semibold mt-1">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.dates}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      {exp.project && (
                        <div className="mt-2">
                          <span className="text-sm font-medium">Project: </span>
                          <Button
                            asChild
                            variant="link"
                            className="p-0 h-auto text-primary"
                          >
                            <a
                              href={exp.projectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1"
                            >
                              {exp.project}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      )}
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((responsibility, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-foreground dark:text-foreground/90"
                          >
                            <span className="text-primary dark:text-primary/90 mt-1.5">•</span>
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
