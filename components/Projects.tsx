"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Content Analysis Tool",
    description: "Model training system that takes video links or transcripts and detects violations using AI/ML.",
    technologies: ["Python", "AI/ML", "NLP", "Video Processing"],
    url: "https://github.com/AliWarraich33621013/Sentraq_Fyp",
  },
  {
    title: "Inventory Management System",
    description: "Full-stack inventory management application for tracking and managing stock.",
    technologies: ["JavaScript", "Web Development", "Database"],
    url: "https://github.com/AliWarraich33621013/InventoryManagementSystem",
  },
  {
    title: "Prompt Solver Buddy",
    description: "AI-powered assistant for solving prompts and generating solutions.",
    technologies: ["TypeScript", "AI", "Web Development"],
    url: "https://github.com/AliWarraich33621013/prompt-solver-buddy",
  },
  {
    title: "Recipe Generator",
    description: "Web application for generating recipes based on available ingredients.",
    technologies: ["TypeScript", "Web Development", "API Integration"],
    url: "https://github.com/AliWarraich33621013/recipe-generator",
  },
  {
    title: "Quote Generator",
    description: "Interactive web application for generating and displaying inspirational quotes.",
    technologies: ["TypeScript", "React", "Web Development"],
    url: "https://github.com/AliWarraich33621013/Quote_Generator",
  },
  {
    title: "Personal Portfolio Website",
    description: "Personal portfolio website showcasing projects and skills.",
    technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
    url: "https://github.com/AliWarraich33621013/Aliwarraich33621013.github.io",
  },
  {
    title: "Classroom Management System (OOP)",
    description: "Student/course DB integration with object-oriented programming principles.",
    technologies: ["C++", "OOP", "Database"],
  },
  {
    title: "ShopVerse",
    description: "Online marketplace design with database backend for e-commerce functionality.",
    technologies: ["Web Development", "Database", "E-commerce"],
  },
  {
    title: "True Luxurious",
    description: "Full WooCommerce e-commerce site with custom theme and payment integration.",
    technologies: ["WordPress", "WooCommerce", "PHP", "E-commerce"],
    url: "https://trueluxurious.com",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding bg-muted/30 dark:bg-muted/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-500/10 dark:from-green-500/20 to-emerald-500/10 dark:to-emerald-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Code2 className="h-6 w-6 text-primary" />
                    </div>
                    {project.url && (
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                      >
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                  <CardTitle className="mt-4 text-foreground dark:text-foreground">{project.title}</CardTitle>
                  <CardDescription className="mt-2 text-muted-foreground dark:text-muted-foreground/80">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary/90 dark:font-semibold rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
