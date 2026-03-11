-- Create course_lessons table to store video lessons
CREATE TABLE public.course_lessons (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  duration_minutes INTEGER DEFAULT 10,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.course_lessons ENABLE ROW LEVEL SECURITY;

-- Anyone can view lessons for published courses
CREATE POLICY "Anyone can view lessons for published courses"
ON public.course_lessons
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.courses 
    WHERE courses.id = course_lessons.course_id 
    AND courses.is_published = true
  )
);

-- Create lesson_progress table to track user progress
CREATE TABLE public.lesson_progress (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  lesson_id UUID NOT NULL REFERENCES public.course_lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, lesson_id)
);

-- Enable RLS
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Users can view their own progress
CREATE POLICY "Users can view own lesson progress"
ON public.lesson_progress
FOR SELECT
USING (auth.uid() = user_id);

-- Users can insert their own progress
CREATE POLICY "Users can insert own lesson progress"
ON public.lesson_progress
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own progress
CREATE POLICY "Users can update own lesson progress"
ON public.lesson_progress
FOR UPDATE
USING (auth.uid() = user_id);

-- Add certificate_id to enrollments table
ALTER TABLE public.enrollments 
ADD COLUMN certificate_id TEXT;

-- Insert sample lessons for testing (will be replaced by real lessons later)
INSERT INTO public.course_lessons (course_id, title, description, video_url, duration_minutes, order_index)
SELECT 
  id as course_id,
  'Introduction to ' || title as title,
  'Welcome to this course! Learn the fundamentals.' as description,
  'https://www.youtube.com/embed/dQw4w9WgXcQ' as video_url,
  15 as duration_minutes,
  1 as order_index
FROM public.courses WHERE is_published = true;

INSERT INTO public.course_lessons (course_id, title, description, video_url, duration_minutes, order_index)
SELECT 
  id as course_id,
  'Core Concepts' as title,
  'Deep dive into the core concepts of this topic.' as description,
  'https://www.youtube.com/embed/dQw4w9WgXcQ' as video_url,
  20 as duration_minutes,
  2 as order_index
FROM public.courses WHERE is_published = true;

INSERT INTO public.course_lessons (course_id, title, description, video_url, duration_minutes, order_index)
SELECT 
  id as course_id,
  'Practical Application' as title,
  'Apply what you have learned with hands-on exercises.' as description,
  'https://www.youtube.com/embed/dQw4w9WgXcQ' as video_url,
  25 as duration_minutes,
  3 as order_index
FROM public.courses WHERE is_published = true;

INSERT INTO public.course_lessons (course_id, title, description, video_url, duration_minutes, order_index)
SELECT 
  id as course_id,
  'Advanced Techniques' as title,
  'Master advanced techniques and best practices.' as description,
  'https://www.youtube.com/embed/dQw4w9WgXcQ' as video_url,
  30 as duration_minutes,
  4 as order_index
FROM public.courses WHERE is_published = true;

INSERT INTO public.course_lessons (course_id, title, description, video_url, duration_minutes, order_index)
SELECT 
  id as course_id,
  'Final Project & Conclusion' as title,
  'Complete your final project and get certified!' as description,
  'https://www.youtube.com/embed/dQw4w9WgXcQ' as video_url,
  20 as duration_minutes,
  5 as order_index
FROM public.courses WHERE is_published = true;