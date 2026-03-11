import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Code, 
  Globe, 
  Smartphone, 
  Brain, 
  Cloud, 
  Shield, 
  Database, 
  Bug,
  Cpu,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    icon: Code,
    title: "Programming & Development",
    courses: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "Go", "Rust"],
    color: "from-blue-500 to-cyan-500",
    count: 8,
  },
  {
    icon: Globe,
    title: "Web Development",
    courses: ["React", "Angular", "Vue", "Node.js", "Django", "Full-Stack"],
    color: "from-green-500 to-emerald-500",
    count: 12,
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    courses: ["Android", "iOS", "Flutter", "React Native"],
    color: "from-orange-500 to-amber-500",
    count: 6,
  },
  {
    icon: Brain,
    title: "Data Science & AI",
    courses: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "MLOps"],
    color: "from-purple-500 to-pink-500",
    count: 10,
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    courses: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD"],
    color: "from-sky-500 to-blue-500",
    count: 9,
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    courses: ["Ethical Hacking", "Network Security", "Cloud Security", "Penetration Testing"],
    color: "from-red-500 to-rose-500",
    count: 7,
  },
  {
    icon: Database,
    title: "Databases & Big Data",
    courses: ["SQL", "MongoDB", "PostgreSQL", "Hadoop", "Spark"],
    color: "from-indigo-500 to-violet-500",
    count: 8,
  },
  {
    icon: Bug,
    title: "Software Testing",
    courses: ["Manual Testing", "Automation", "Selenium", "API Testing"],
    color: "from-teal-500 to-cyan-500",
    count: 6,
  },
  {
    icon: Cpu,
    title: "Emerging Technologies",
    courses: ["Blockchain", "Web3", "IoT", "AR/VR", "Generative AI"],
    color: "from-fuchsia-500 to-purple-500",
    count: 5,
  },
];

export function CourseCategoriesSection() {
  return (
    <section className="py-24 gradient-hero-bg relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-accent mb-4"
          >
            COURSE CATALOG
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6"
          >
            Explore Our{" "}
            <span className="text-accent">Learning Paths</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-primary-foreground/70"
          >
            Choose from 70+ industry-focused courses designed to take you from beginner 
            to job-ready professional in your chosen field.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative p-6 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 hover:border-accent/50 transition-all duration-300 hover:bg-primary-foreground/10"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-primary-foreground/50 mb-4">
                {category.count} courses available
              </p>
              <div className="flex flex-wrap gap-2">
                {category.courses.slice(0, 4).map((course, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-primary-foreground/10 text-primary-foreground/70"
                  >
                    {course}
                  </span>
                ))}
                {category.courses.length > 4 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">
                    +{category.courses.length - 4} more
                  </span>
                )}
              </div>
              <Link
                to={`/courses?category=${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="absolute inset-0"
                aria-label={`Explore ${category.title} courses`}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="hero" size="lg" asChild>
            <Link to="/courses">
              View All Courses
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
