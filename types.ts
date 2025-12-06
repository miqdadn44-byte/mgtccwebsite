import { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  icon: LucideIcon;
  image: string;
  features: string[];
}

export interface Project {
  client: string;
  project: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface USP {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Client {
  name: string;
  logoPlaceholder: string; // Using text for simplicity in this demo, usually an image URL
}