import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { User, Session } from "@supabase/supabase-js";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useEnrollment, Enrollment } from "@/hooks/use-enrollment";
import { 
  BookOpen, 
  Award, 
  Clock, 
  TrendingUp, 
  LogOut,
  GraduationCap,
  Play,
  ChevronRight,
  Crown,
  Calendar
} from "lucide-react";

interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  learning_preferences: unknown;
  subscription_plan: string;
  subscription_start_date: string | null;
  subscription_end_date: string | null;
}

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { fetchUserEnrollments, updateProgress } = useEnrollment();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, currentSession) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setLoading(false);
      if (!currentSession?.user) {
        navigate("/signin");
      } else {
        setTimeout(() => {
          fetchProfile(currentSession.user.id);
          loadEnrollments(currentSession.user.id);
        }, 0);
      }
    });

    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setLoading(false);
      if (!currentSession?.user) {
        navigate("/signin");
      } else {
        fetchProfile(currentSession.user.id);
        loadEnrollments(currentSession.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", userId)
      .single();
    
    if (data) {
      setProfile(data as Profile);
    }
  };

  const loadEnrollments = async (userId: string) => {
    const data = await fetchUserEnrollments(userId);
    setEnrollments(data);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getPlanBadgeColor = (plan: string) => {
    switch (plan) {
      case "15_days": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "1_month": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "2_months": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "3_months": return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  const getPlanDisplayName = (plan: string) => {
    switch (plan) {
      case "15_days": return "15 Days Plan";
      case "1_month": return "1 Month Plan";
      case "2_months": return "2 Months Plan";
      case "3_months": return "3 Months Plan";
      default: return "Free Plan";
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const userName = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Student";

  const completedCourses = enrollments.filter(e => e.status === "completed").length;
  const totalProgress = enrollments.length > 0 
    ? Math.round(enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length)
    : 0;

  const stats = [
    { icon: BookOpen, label: "Enrolled Courses", value: enrollments.length.toString(), color: "text-primary" },
    { icon: Award, label: "Completed", value: completedCourses.toString(), color: "text-accent" },
    { icon: Clock, label: "In Progress", value: enrollments.filter(e => e.status === "in_progress").length.toString(), color: "text-secondary" },
    { icon: TrendingUp, label: "Avg Progress", value: `${totalProgress}%`, color: "text-primary" },
  ];

  const recommendedCourses = [
    { title: "Python for Data Science", category: "Data & AI", duration: "2 months" },
    { title: "Full-Stack Web Development", category: "Web Development", duration: "3 months" },
    { title: "Cloud Computing with AWS", category: "Cloud & DevOps", duration: "1 month" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  Welcome back, <span className="text-primary">{userName}</span>!
                </h1>
                <p className="text-muted-foreground mt-2">
                  Continue your learning journey and achieve your goals.
                </p>
              </div>
              <Button variant="outline" onClick={handleSignOut} className="w-fit">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </motion.div>

          {/* Subscription Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-8"
          >
            <Card className="border-border/50 bg-gradient-to-r from-primary/5 to-accent/5 backdrop-blur-sm">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <Crown className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-foreground">Your Subscription</h3>
                        <Badge className={`${getPlanBadgeColor(profile?.subscription_plan || "free")} border`}>
                          {getPlanDisplayName(profile?.subscription_plan || "free")}
                        </Badge>
                      </div>
                      {profile?.subscription_plan !== "free" && profile?.subscription_end_date && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Valid until: {formatDate(profile.subscription_end_date)}</span>
                        </div>
                      )}
                      {profile?.subscription_plan === "free" && (
                        <p className="text-sm text-muted-foreground">Upgrade to unlock all courses and features</p>
                      )}
                    </div>
                  </div>
                  {profile?.subscription_plan === "free" && (
                    <Button variant="gradient" onClick={() => navigate("/pricing")}>
                      Upgrade Plan
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            {stats.map((stat, index) => (
              <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-primary/10 ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* My Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    My Courses
                  </CardTitle>
                  <CardDescription>Your enrolled courses and progress</CardDescription>
                </CardHeader>
                <CardContent>
                  {enrollments.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                        <BookOpen className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        No courses yet
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Start your learning journey by enrolling in a course
                      </p>
                      <Button variant="gradient" onClick={() => navigate("/courses")}>
                        Browse Courses
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {enrollments.map((enrollment) => (
                        <div
                          key={enrollment.id}
                          className="p-4 rounded-lg bg-background/50 border border-border/50 hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-start gap-4">
                            {enrollment.course?.image_url && (
                              <img
                                src={enrollment.course.image_url}
                                alt={enrollment.course?.title}
                                className="w-20 h-14 rounded-lg object-cover"
                              />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-foreground">
                                  {enrollment.course?.title}
                                </h4>
                                <Badge 
                                  variant={
                                    enrollment.status === "completed" ? "default" :
                                    enrollment.status === "in_progress" ? "secondary" : "outline"
                                  }
                                >
                                  {enrollment.status === "completed" ? "Completed" :
                                   enrollment.status === "in_progress" ? "In Progress" : "Enrolled"}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {enrollment.course?.category} • {enrollment.course?.duration}
                              </p>
                              <div className="flex items-center gap-3 mb-3">
                                <Progress value={enrollment.progress} className="flex-1 h-2" />
                                <span className="text-sm font-medium text-primary">
                                  {enrollment.progress}%
                                </span>
                              </div>
                              <Button 
                                size="sm" 
                                variant={enrollment.status === "completed" ? "outline" : "gradient"}
                                onClick={() => navigate(`/course/${enrollment.course_id}/learn`)}
                              >
                                <Play className="mr-2 h-3 w-3" />
                                {enrollment.status === "completed" ? "Review Course" : "Continue Learning"}
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Button variant="outline" className="w-full" onClick={() => navigate("/courses")}>
                        Browse More Courses
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Recommended Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Recommended
                  </CardTitle>
                  <CardDescription>Courses you might like</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recommendedCourses.map((course, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-background/50 border border-border/50 hover:border-primary/50 transition-colors cursor-pointer group"
                      onClick={() => navigate("/courses")}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {course.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">{course.category}</p>
                          <p className="text-xs text-primary mt-1">{course.duration}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full" onClick={() => navigate("/courses")}>
                    View All Courses
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <Card className="border-border/50 bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary rounded-xl">
                      <Play className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        Ready to start learning?
                      </h3>
                      <p className="text-muted-foreground">
                        Explore our courses and begin your tech career journey
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => navigate("/certificates")}>
                      View Certificates
                    </Button>
                    <Button variant="gradient" onClick={() => navigate("/courses")}>
                      Explore Courses
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
