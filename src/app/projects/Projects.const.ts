export type Project = {
  id: string;
  label: string;
  href: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
  website: string;
  video: string;
  audio: string;
  document: string;
};

export const TAG_STYLES: Record<string, string> = {
  React: 'bg-sky-100 text-sky-700',
  'Next.js': 'bg-neutral-900 text-white',
  'Tailwind CSS': 'bg-teal-100 text-teal-700',
  TypeScript: 'bg-indigo-100 text-indigo-700',
};

export const PROJECTS: Project[] = [
  {
    id: 'news',
    label: 'Новости',
    href: '/projects/news',
    description: 'Описание проекта 1',
    image: '/newsProject.avif',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    link: 'https://github.com/user/project',
    github: 'https://github.com/user/project',
    website: 'https://project.com',
    video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    audio: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    document: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'chat',
    label: 'Чатик',
    href: '/projects/chat',
    description: 'Описание проекта 1',
    image: '/chatProject.png',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    link: 'https://github.com/user/project',
    github: 'https://github.com/user/project',
    website: 'https://project.com',
    video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    audio: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    document: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
];
