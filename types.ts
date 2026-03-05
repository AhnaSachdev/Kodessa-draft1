
// Fix: Import React to resolve the 'Cannot find namespace React' error for React.ReactNode
import React from 'react';

export interface EventTrack {
  title: string;
  description: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  about?: string; // Detailed description for modals
  date: string;
  time?: string;
  platform?: string;
  location?: string;
  teamSize?: string;
  format?: string;
  results?: string;
  speaker: string;
  speakerBio?: string;
  tags: string[];
  image: string;
  tracks?: EventTrack[];
}

export interface Initiative {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedin: string;
}

export interface Member {
  name: string;
  roll: string;
  year: string;
  linkedin: string;
}

export interface DomainHead extends Member {
  image: string;
}

export interface Domain {
  name: string;
  icon: React.ReactNode;
  head: DomainHead;
  members: Member[];
}

export interface DomainGroup {
  category: string;
  domains: Domain[];
}

export interface TeacherCoordinator {
  name: string;
  department: string;
  image: string;
  linkedin?: string;
}
