
import { Grade, Level, Subject } from './types';

export const LEVELS: { id: Level; name: string; color: string }[] = [
  { id: 'elementary', name: 'المرحلة الابتدائية', color: 'bg-green-500' },
  { id: 'intermediate', name: 'المرحلة المتوسطة', color: 'bg-blue-500' },
  { id: 'secondary', name: 'المرحلة الثانوية', color: 'bg-purple-500' },
];

export const GRADES: Grade[] = [
  // Elementary
  { id: 'e1', name: 'الصف الأول الابتدائي', level: 'elementary' },
  { id: 'e2', name: 'الصف الثاني الابتدائي', level: 'elementary' },
  { id: 'e3', name: 'الصف الثالث الابتدائي', level: 'elementary' },
  { id: 'e4', name: 'الصف الرابع الابتدائي', level: 'elementary' },
  { id: 'e5', name: 'الصف الخامس الابتدائي', level: 'elementary' },
  { id: 'e6', name: 'الصف السادس الابتدائي', level: 'elementary' },
  // Intermediate
  { id: 'i1', name: 'الصف الأول المتوسط', level: 'intermediate' },
  { id: 'i2', name: 'الصف الثاني المتوسط', level: 'intermediate' },
  { id: 'i3', name: 'الصف الثالث المتوسط', level: 'intermediate' },
  // Secondary
  { id: 's1', name: 'الصف الأول الثانوي', level: 'secondary' },
  { id: 's2', name: 'الصف الثاني الثانوي', level: 'secondary' },
  { id: 's3', name: 'الصف الثالث الثانوي', level: 'secondary' },
];

export const SUBJECTS: Subject[] = [
  { id: 'math', gradeId: 'e1', name: 'الرياضيات', icon: '🔢' },
  { id: 'science', gradeId: 'e1', name: 'العلوم', icon: '🧪' },
  { id: 'arabic', gradeId: 'e1', name: 'لغتي', icon: '📚' },
  { id: 'islamic', gradeId: 'e1', name: 'الدراسات الإسلامية', icon: '🕌' },
  { id: 'english', gradeId: 'e1', name: 'اللغة الإنجليزية', icon: '🔤' },
  // Reusable for other grades for demo
];

// Mock generic subjects for all grades for demonstration
export const getSubjectsForGrade = (gradeId: string): Subject[] => {
  return [
    { id: `${gradeId}-math`, gradeId, name: 'الرياضيات', icon: '🔢' },
    { id: `${gradeId}-science`, gradeId, name: 'العلوم', icon: '🧪' },
    { id: `${gradeId}-arabic`, gradeId, name: 'لغتي', icon: '📚' },
    { id: `${gradeId}-islamic`, gradeId, name: 'الدراسات الإسلامية', icon: '🕌' },
    { id: `${gradeId}-english`, gradeId, name: 'اللغة الإنجليزية', icon: '🔤' },
    { id: `${gradeId}-social`, gradeId, name: 'الدراسات الاجتماعية', icon: '🌍' },
    { id: `${gradeId}-art`, gradeId, name: 'التربية الفنية', icon: '🎨' },
  ];
};
