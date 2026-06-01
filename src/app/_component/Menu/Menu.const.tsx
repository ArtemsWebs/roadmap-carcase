import {
  House,
  Map,
  Code,
  Briefcase,
  User,
  BookOpen,
  NewspaperIcon,
  type LucideIcon,
} from 'lucide-react';

export type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  subMenu?: NavItem[];
};

export const PROFILE = {
  initials: 'FR',
  name: 'Fullstack Roadmap 2026',
  role: 'Fullstack Developer',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Главная страница', href: '/', icon: House },
  { id: 'revenue', label: 'Карта знаний', href: '/roadmap', icon: Map },
  { id: 'notifications', label: 'Алгоритмы', href: '/algorithm', icon: Code },
  {
    id: 'projects',
    label: 'Проекты',
    href: '/projects',
    icon: Briefcase,
  },
  { id: 'analytics', label: 'Обо мне', href: '/about-me', icon: User },
  { id: 'likes', label: 'Учебник', href: '/tutorial', icon: BookOpen },
  {
    id: 'interesting-cases',
    label: 'Интересные кейсы',
    href: '/interesting-cases',
    icon: NewspaperIcon,
  },
];
