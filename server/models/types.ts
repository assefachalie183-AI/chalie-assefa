export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'archived';
  created_at?: Date;
}

export interface Project {
  id: number;
  title: string;
  desc: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: number;
}
