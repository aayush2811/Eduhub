-- Create courses table
CREATE TABLE public.courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'Beginner',
  duration TEXT,
  image_url TEXT,
  price DECIMAL(10,2) DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create enrollments table to track user course progress
CREATE TABLE public.enrollments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  status TEXT DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'in_progress', 'completed')),
  enrolled_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, course_id)
);

-- Enable RLS
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Courses policies (public read, admin write - for now all authenticated can read)
CREATE POLICY "Anyone can view published courses"
ON public.courses FOR SELECT
USING (is_published = true);

-- Enrollments policies
CREATE POLICY "Users can view own enrollments"
ON public.enrollments FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can enroll in courses"
ON public.enrollments FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own enrollment progress"
ON public.enrollments FOR UPDATE
USING (auth.uid() = user_id);

-- Trigger for updated_at on courses
CREATE TRIGGER update_courses_updated_at
BEFORE UPDATE ON public.courses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample courses
INSERT INTO public.courses (title, description, category, level, duration, price, image_url) VALUES
('Python Fundamentals', 'Learn Python programming from scratch with hands-on projects', 'Programming', 'Beginner', '4 weeks', 0, 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800'),
('React & TypeScript Masterclass', 'Build modern web applications with React and TypeScript', 'Web Development', 'Intermediate', '6 weeks', 49.99, 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800'),
('Machine Learning with Python', 'Introduction to ML algorithms and data science', 'Data & AI', 'Intermediate', '8 weeks', 79.99, 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800'),
('AWS Cloud Practitioner', 'Get certified in AWS cloud fundamentals', 'Cloud & DevOps', 'Beginner', '3 weeks', 39.99, 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800'),
('Cybersecurity Essentials', 'Learn ethical hacking and security fundamentals', 'Cybersecurity', 'Beginner', '5 weeks', 59.99, 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800'),
('Full Stack JavaScript', 'Master Node.js, Express, and MongoDB', 'Web Development', 'Advanced', '10 weeks', 99.99, 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800');