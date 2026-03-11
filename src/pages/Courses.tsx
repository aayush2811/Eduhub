import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Clock, 
  Users, 
  Star, 
  ArrowRight,
  Filter,
  Award,
  CheckCircle,
  Loader2
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useEnrollment, Course } from "@/hooks/use-enrollment";
import { useToast } from "@/hooks/use-toast";

const categories = ["All", "Programming", "Web Development", "Data & AI", "Cloud & DevOps", "Cybersecurity", "Mobile Development"];
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced", "Expert"];

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<Set<string>>(new Set());
  const [userId, setUserId] = useState<string | null>(null);
  const [enrollingId, setEnrollingId] = useState<string | null>(null);
  const [loadingCourses, setLoadingCourses] = useState(true);
  
  const { enrollInCourse, fetchCourses, fetchUserEnrollments } = useEnrollment();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      setLoadingCourses(true);
      const coursesData = await fetchCourses();
      setCourses(coursesData);
      
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        const enrollments = await fetchUserEnrollments(user.id);
        setEnrolledCourseIds(new Set(enrollments.map(e => e.course_id)));
      }
      setLoadingCourses(false);
    };
    loadData();
  }, []);

  const handleEnroll = async (courseId: string) => {
    if (!userId) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to enroll in courses.",
        variant: "default",
      });
      navigate("/signin");
      return;
    }

    setEnrollingId(courseId);
    const result = await enrollInCourse(courseId, userId);
    if (result.success) {
      setEnrolledCourseIds(prev => new Set([...prev, courseId]));
    }
    setEnrollingId(null);
  };

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "All Levels" || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Header */}
        <section className="py-16 gradient-hero-bg">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
                Explore Our <span className="text-accent">Courses</span>
              </h1>
              <p className="text-lg text-primary-foreground/70 mb-8">
                Industry-leading courses designed to transform you into a job-ready professional
              </p>

              {/* Search */}
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-background border border-border focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters & Courses */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col lg:flex-row gap-6 mb-12"
            >
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? "gradient-bg text-accent-foreground shadow-glow"
                        : "bg-secondary text-secondary-foreground hover:bg-accent/10"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Level Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground border border-border focus:border-accent outline-none"
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>

            {/* Results Count */}
            <p className="text-muted-foreground mb-6">
              Showing {filteredCourses.length} courses
            </p>

            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {loadingCourses ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No courses found matching your criteria.</p>
              </div>
            ) : (
              filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/50 hover:shadow-large transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop"}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        Certificate
                      </span>
                    </div>
                    {enrolledCourseIds.has(course.id) && (
                      <div className="absolute bottom-3 left-3">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500 text-white flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Enrolled
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="text-xs text-accent font-medium mb-2">
                      {course.category}
                    </div>
                    <h3 className="text-lg font-display font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                      {course.title}
                    </h3>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      {course.duration && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        4.8
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="text-2xl font-bold text-foreground">
                        {course.price === 0 ? "Free" : `$${course.price}`}
                      </div>
                      {enrolledCourseIds.has(course.id) ? (
                        <Button variant="outline" size="sm" asChild>
                          <Link to="/dashboard">
                            Continue
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </Button>
                      ) : (
                        <Button 
                          variant="gradient" 
                          size="sm"
                          onClick={() => handleEnroll(course.id)}
                          disabled={enrollingId === course.id}
                        >
                          {enrollingId === course.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              Enroll
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
