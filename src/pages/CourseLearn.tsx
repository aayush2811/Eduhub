import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Play, 
  CheckCircle, 
  Lock, 
  Award, 
  Clock, 
  ArrowLeft,
  BookOpen
} from "lucide-react";
import { generateCertificatePDF, generateCertificateId } from "@/lib/certificate-generator";

interface Lesson {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  video_url: string | null;
  duration_minutes: number;
  order_index: number;
}

interface LessonProgress {
  lesson_id: string;
  completed: boolean;
}

interface Course {
  id: string;
  title: string;
  description: string | null;
  category: string;
  level: string;
  duration: string | null;
  image_url: string | null;
}

interface Enrollment {
  id: string;
  progress: number;
  status: string;
  certificate_id: string | null;
}

const CourseLearn = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([]);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/signin");
        return;
      }
      setUserId(user.id);

      // Get user profile for name
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("user_id", user.id)
        .single();
      
      setUserName(profile?.full_name || user.email?.split("@")[0] || "Student");

      // Check enrollment
      const { data: enrollmentData } = await supabase
        .from("enrollments")
        .select("id, progress, status, certificate_id")
        .eq("user_id", user.id)
        .eq("course_id", courseId)
        .single();

      if (!enrollmentData) {
        toast({
          title: "Not Enrolled",
          description: "You need to enroll in this course first.",
          variant: "destructive",
        });
        navigate("/courses");
        return;
      }
      setEnrollment(enrollmentData);

      // Fetch course
      const { data: courseData } = await supabase
        .from("courses")
        .select("*")
        .eq("id", courseId)
        .single();
      
      if (courseData) {
        setCourse(courseData);
      }

      // Fetch lessons
      const { data: lessonsData } = await supabase
        .from("course_lessons")
        .select("*")
        .eq("course_id", courseId)
        .order("order_index", { ascending: true });

      if (lessonsData) {
        setLessons(lessonsData);
        if (lessonsData.length > 0) {
          setCurrentLesson(lessonsData[0]);
        }
      }

      // Fetch progress
      const lessonIds = lessonsData?.map(l => l.id) || [];
      if (lessonIds.length > 0) {
        const { data: progressData } = await supabase
          .from("lesson_progress")
          .select("lesson_id, completed")
          .eq("user_id", user.id)
          .in("lesson_id", lessonIds);

        if (progressData) {
          setLessonProgress(progressData);
        }
      }

      setLoading(false);
    };

    loadData();
  }, [courseId, navigate, toast]);

  const isLessonCompleted = (lessonId: string) => {
    return lessonProgress.some(p => p.lesson_id === lessonId && p.completed);
  };

  const completedCount = lessonProgress.filter(p => p.completed).length;
  const progressPercentage = lessons.length > 0 ? (completedCount / lessons.length) * 100 : 0;
  const isAllComplete = lessons.length > 0 && completedCount === lessons.length;

  const handleMarkComplete = async () => {
    if (!currentLesson || !userId) return;

    const { error } = await supabase
      .from("lesson_progress")
      .upsert({
        user_id: userId,
        lesson_id: currentLesson.id,
        completed: true,
        completed_at: new Date().toISOString(),
      }, {
        onConflict: "user_id,lesson_id"
      });

    if (error) {
      toast({
        title: "Error",
        description: "Could not mark lesson as complete.",
        variant: "destructive",
      });
      return;
    }

    // Update local state
    setLessonProgress(prev => {
      const existing = prev.find(p => p.lesson_id === currentLesson.id);
      if (existing) {
        return prev.map(p => 
          p.lesson_id === currentLesson.id ? { ...p, completed: true } : p
        );
      }
      return [...prev, { lesson_id: currentLesson.id, completed: true }];
    });

    // Update enrollment progress
    const newProgress = Math.round(((completedCount + 1) / lessons.length) * 100);
    await supabase
      .from("enrollments")
      .update({
        progress: newProgress,
        status: newProgress >= 100 ? "completed" : "in_progress",
        last_accessed_at: new Date().toISOString(),
        ...(newProgress >= 100 ? { completed_at: new Date().toISOString() } : {}),
      })
      .eq("id", enrollment?.id);

    toast({
      title: "Lesson Completed!",
      description: "Great progress! Keep going!",
    });

    // Move to next lesson
    const currentIndex = lessons.findIndex(l => l.id === currentLesson.id);
    if (currentIndex < lessons.length - 1) {
      setCurrentLesson(lessons[currentIndex + 1]);
    }
  };

  const handleGetCertificate = async () => {
    if (!course || !enrollment) return;

    let certId = enrollment.certificate_id;
    
    // Generate new certificate ID if not exists
    if (!certId) {
      certId = generateCertificateId();
      await supabase
        .from("enrollments")
        .update({ certificate_id: certId })
        .eq("id", enrollment.id);
    }

    generateCertificatePDF({
      studentName: userName,
      courseName: course.title,
      completionDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      duration: course.duration || "4 weeks",
      certificateId: certId,
      hasInternship: false,
    });

    toast({
      title: "Certificate Generated!",
      description: "Your certificate has been downloaded.",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/dashboard")}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  {course?.title}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {course?.category} • {course?.level}
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Progress</p>
                  <p className="text-lg font-semibold text-primary">
                    {Math.round(progressPercentage)}%
                  </p>
                </div>
                <div className="w-32">
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Video Player Area */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted relative">
                  {currentLesson?.video_url ? (
                    <iframe
                      src={currentLesson.video_url}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">
                        {currentLesson?.title}
                      </h2>
                      <p className="text-muted-foreground mt-2">
                        {currentLesson?.description}
                      </p>
                      <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {currentLesson?.duration_minutes} min
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          Lesson {currentLesson?.order_index} of {lessons.length}
                        </span>
                      </div>
                    </div>
                    
                    {currentLesson && !isLessonCompleted(currentLesson.id) && (
                      <Button onClick={handleMarkComplete}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Mark Complete
                      </Button>
                    )}
                    
                    {currentLesson && isLessonCompleted(currentLesson.id) && (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Completed</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Certificate Section */}
              {isAllComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="border-primary bg-primary/5">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-primary/10 rounded-full">
                            <Award className="h-8 w-8 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">
                              Congratulations! 🎉
                            </h3>
                            <p className="text-muted-foreground">
                              You've completed all lessons. Download your certificate!
                            </p>
                          </div>
                        </div>
                        <Button onClick={handleGetCertificate} size="lg">
                          <Award className="mr-2 h-4 w-4" />
                          Get Certificate
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Lesson List Sidebar */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Course Content
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {completedCount} of {lessons.length} lessons completed
                  </p>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {lessons.map((lesson) => {
                      const completed = isLessonCompleted(lesson.id);
                      const isCurrent = currentLesson?.id === lesson.id;
                      
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setCurrentLesson(lesson)}
                          className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                            isCurrent ? "bg-primary/10" : ""
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`mt-0.5 p-1.5 rounded-full ${
                              completed 
                                ? "bg-green-100 text-green-600" 
                                : isCurrent 
                                  ? "bg-primary/20 text-primary" 
                                  : "bg-muted text-muted-foreground"
                            }`}>
                              {completed ? (
                                <CheckCircle className="h-4 w-4" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`font-medium truncate ${
                                completed ? "text-muted-foreground" : "text-foreground"
                              }`}>
                                {lesson.title}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {lesson.duration_minutes} min
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseLearn;
