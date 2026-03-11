import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { 
  Target, 
  Users, 
  Award, 
  Lightbulb,
  CheckCircle,
  Briefcase
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Industry-Ready Skills",
    description: "We focus on practical, job-ready skills that employers actually need, not just theoretical knowledge.",
  },
  {
    icon: Lightbulb,
    title: "AI-Powered Learning",
    description: "Our AI-generated content adapts to your learning style, ensuring maximum retention and engagement.",
  },
  {
    icon: Briefcase,
    title: "Real Internships",
    description: "Every student gets hands-on experience through our network of 500+ industry partners.",
  },
  {
    icon: Award,
    title: "Recognized Certifications",
    description: "Earn certificates that are valued by top tech companies worldwide.",
  },
];

const stats = [
  { value: "10,000+", label: "Students Enrolled" },
  { value: "500+", label: "Industry Partners" },
  { value: "95%", label: "Job Placement Rate" },
  { value: "50+", label: "Expert Courses" },
];

const team = [
  {
    name: "Dr. Sarah Mitchell",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop",
    bio: "Former Google engineer with 15+ years in tech education.",
  },
  {
    name: "James Chen",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    bio: "AI researcher and Stanford PhD with expertise in EdTech.",
  },
  {
    name: "Priya Sharma",
    role: "Head of Curriculum",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop",
    bio: "20+ years designing enterprise training programs.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="py-20 gradient-hero-bg relative overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-30" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-block text-sm font-semibold text-accent mb-4">
                ABOUT NEXTGEN-TECH
              </span>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-6">
                Shaping the Future of{" "}
                <span className="text-accent">Tech Education</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/70">
                We're on a mission to democratize tech education and help anyone, 
                anywhere, build a successful career in technology.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                  Our <span className="gradient-text">Mission</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  At NextGen-Tech, we believe that quality tech education should be 
                  accessible to everyone. Our AI-powered platform delivers personalized 
                  learning experiences that adapt to each student's unique needs.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  We combine cutting-edge technology with proven educational methodologies 
                  to ensure our students don't just learn—they thrive in their careers.
                </p>
                <div className="space-y-4">
                  {[
                    "Industry-aligned curriculum updated quarterly",
                    "Hands-on projects and real-world internships",
                    "24/7 mentor support and career guidance",
                    "Lifetime access to course materials",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-video rounded-2xl overflow-hidden shadow-large">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop"
                    alt="Students collaborating"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 p-6 rounded-xl bg-card border border-border shadow-large">
                  <div className="text-3xl font-display font-bold text-accent mb-1">
                    95%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Student satisfaction
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
              >
                Our <span className="gradient-text">Values</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-muted-foreground"
              >
                The principles that guide everything we do at NextGen-Tech
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
              >
                Meet Our <span className="gradient-text">Leadership</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-muted-foreground"
              >
                Industry veterans passionate about transforming tech education
              </motion.p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-accent/20 group-hover:ring-accent transition-all duration-300">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <div className="text-sm text-accent font-medium mb-2">
                    {member.role}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {member.bio}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
