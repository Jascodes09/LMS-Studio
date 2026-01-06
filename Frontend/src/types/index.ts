export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorId: string;
  thumbnail: string;
  category: string;
  duration: string;
  enrolledCount: number;
  rating: number;
  progress?: number;
  isEnrolled?: boolean;
  status?: 'draft' | 'published';
}

export interface CourseSection {
  id: string;
  title: string;
  units: CourseUnit[];
}

export interface CourseUnit {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz' | 'assignment';
  duration?: string;
  completed?: boolean;
}

export interface ForumThread {
  id: string;
  courseId: string;
  title: string;
  author: string;
  authorRole: UserRole;
  content: string;
  replies: ForumReply[];
  createdAt: string;
}

export interface ForumReply {
  id: string;
  author: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Certificate {
  id: string;
  courseId: string;
  courseName: string;
  studentName: string;
  completionDate: string;
  certificateNumber: string;
}

export interface StudyGroup {
  id: string;
  courseId: string;
  name: string;
  members: number;
  description: string;
}

export interface Analytics {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  activeUsers: number;
}
