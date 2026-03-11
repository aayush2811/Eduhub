import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Check, X, Sparkles, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    duration: "15 Days",
    price: 49,
    description: "Perfect for trying out a single module",
    features: [
      { text: "Access to 1 course module", included: true },
      { text: "HD video lectures", included: true },
      { text: "Downloadable notes", included: true },
      { text: "Community access", included: true },
      { text: "Quizzes & assignments", included: true },
      { text: "Certificate of completion", included: false },
      { text: "Internship access", included: false },
      { text: "Mentor support", included: false },
    ],
    popular: false,
  },
  {
    name: "Professional",
    duration: "1 Month",
    price: 149,
    description: "Ideal for focused skill building",
    features: [
      { text: "Access to 1 complete course", included: true },
      { text: "HD video lectures", included: true },
      { text: "Downloadable notes", included: true },
      { text: "Community access", included: true },
      { text: "Quizzes & assignments", included: true },
      { text: "Certificate of completion", included: true },
      { text: "1-week internship access", included: true },
      { text: "Email support", included: true },
    ],
    popular: false,
  },
  {
    name: "Career",
    duration: "2 Months",
    price: 249,
    description: "Most popular for career changers",
    features: [
      { text: "Access to 2 related courses", included: true },
      { text: "HD video lectures", included: true },
      { text: "Downloadable notes & projects", included: true },
      { text: "Premium community access", included: true },
      { text: "Advanced quizzes & projects", included: true },
      { text: "Certificate of completion", included: true },
      { text: "2-week internship program", included: true },
      { text: "Live mentor sessions", included: true },
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    duration: "3 Months",
    price: 449,
    description: "Complete career transformation",
    features: [
      { text: "Unlimited course access", included: true },
      { text: "HD video lectures", included: true },
      { text: "All downloadable resources", included: true },
      { text: "VIP community access", included: true },
      { text: "Real-world capstone project", included: true },
      { text: "Multiple certificates", included: true },
      { text: "1-month paid internship", included: true },
      { text: "1-on-1 career coaching", included: true },
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24">
        {/* Header */}
        <section className="py-20 gradient-hero-bg relative overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-30" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-block text-sm font-semibold text-accent mb-4">
                PRICING PLANS
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-6">
                Invest in Your{" "}
                <span className="text-accent">Future</span>
              </h1>
              <p className="text-lg text-primary-foreground/70">
                Choose the plan that fits your learning goals. All plans include 
                lifetime access to course materials after completion.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 -mt-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative p-6 rounded-2xl bg-card border ${
                    plan.popular
                      ? "border-accent shadow-glow scale-105 z-10"
                      : "border-border"
                  } transition-all duration-300 hover:shadow-large`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-bg text-accent-foreground text-sm font-medium flex items-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      Most Popular
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-display font-bold text-foreground mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {plan.duration}
                    </p>
                    <div className="flex items-end justify-center gap-1">
                      <span className="text-4xl font-display font-bold text-foreground">
                        ${plan.price}
                      </span>
                      <span className="text-muted-foreground mb-1">/course</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground/50 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            feature.included
                              ? "text-foreground text-sm"
                              : "text-muted-foreground/50 text-sm"
                          }
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.popular ? "gradient" : "outline"}
                    className="w-full"
                    asChild
                  >
                    <Link to="/register">
                      Get Started
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ or Guarantee */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto"
            >
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                30-Day Money-Back Guarantee
              </h2>
              <p className="text-muted-foreground mb-6">
                We're confident in our courses. If you're not satisfied within 
                the first 30 days, we'll give you a full refund—no questions asked.
              </p>
              <Button variant="ghost" asChild>
                <Link to="/contact">Have questions? Contact us</Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
