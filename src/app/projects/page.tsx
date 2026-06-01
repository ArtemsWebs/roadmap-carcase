import { ProjectCard } from './ProjectCard';
import { PROJECTS } from './Projects.const';

const ProjectsPage = () => {
  return (
    <div className="flex flex-1 flex-col overflow-auto p-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
