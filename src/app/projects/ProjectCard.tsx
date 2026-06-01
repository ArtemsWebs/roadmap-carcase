import Image from 'next/image';

import { ProjectTagBadge } from './ProjectTagBadge';
import type { Project } from './Projects.const';

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="w-full">
      <a
        href={project.href}
        className="flex flex-col gap-6 rounded-[14px] border border-black/10 bg-white p-6 transition-shadow hover:shadow-sm dark:border-white/10 dark:bg-neutral-950"
      >
        <Image
          src={project.image}
          alt={project.label}
          width={56}
          height={56}
          className="size-14 object-contain"
        />

        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-medium leading-[22px] text-neutral-950 dark:text-neutral-50">
            {project.label}
          </h3>
          <p className="text-base leading-6 text-[#717182]">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <ProjectTagBadge key={tag} tag={tag} />
          ))}
        </div>
      </a>
    </div>
  );
};
