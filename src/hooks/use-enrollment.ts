import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface Course {
  id: string;
  title: string;
  description: string | null;
  category: string;
  level: string;
  duration: string | null;
  image_url: string | null;
  price: number;
  is_published: boolean;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  progress: number;
  status: "enrolled" | "in_progress" | "completed";
  enrolled_at: string;
  completed_at: string | null;
  last_accessed_at: string | null;
  course?: Course;
}

export const useEnrollment = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const enrollInCourse = async (courseId: string, userId: string) => {
    setLoading(true);
    try {
      const { data: existing } = await supabase
        .from("enrollments")
        .select("id")
        .eq("user_id", userId)
        .eq("course_id", courseId)
        .maybeSingle();

      if (existing) {
        toast({
          title: "Already Enrolled",
          description: "You are already enrolled in this course.",
          variant: "default",
        });
        return { success: false, alreadyEnrolled: true };
      }

      const { error } = await supabase.from("enrollments").insert({
        user_id: userId,
        course_id: courseId,
        progress: 0,
        status: "enrolled",
      });

      if (error) throw error;

      toast({
        title: "Enrolled Successfully!",
        description: "You have been enrolled in the course.",
      });
      return { success: true };
    } catch (error: any) {
      toast({
        title: "Enrollment Failed",
        description: error.message || "Could not enroll in course.",
        variant: "destructive",
      });
      return { success: false, error };
    } finally {
      setLoading(false);
    }
  };

  const fetchUserEnrollments = async (userId: string): Promise<Enrollment[]> => {
    const { data, error } = await supabase
      .from("enrollments")
      .select(`
        *,
        course:courses(*)
      `)
      .eq("user_id", userId)
      .order("enrolled_at", { ascending: false });

    if (error) {
      console.error("Error fetching enrollments:", error);
      return [];
    }

    return (data || []) as Enrollment[];
  };

  const updateProgress = async (enrollmentId: string, progress: number) => {
    const status = progress >= 100 ? "completed" : progress > 0 ? "in_progress" : "enrolled";
    
    const { error } = await supabase
      .from("enrollments")
      .update({
        progress,
        status,
        last_accessed_at: new Date().toISOString(),
        ...(progress >= 100 ? { completed_at: new Date().toISOString() } : {}),
      })
      .eq("id", enrollmentId);

    if (error) {
      toast({
        title: "Update Failed",
        description: "Could not update progress.",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const fetchCourses = async (): Promise<Course[]> => {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching courses:", error);
      return [];
    }

    return (data || []) as Course[];
  };

  return {
    loading,
    enrollInCourse,
    fetchUserEnrollments,
    updateProgress,
    fetchCourses,
  };
};
