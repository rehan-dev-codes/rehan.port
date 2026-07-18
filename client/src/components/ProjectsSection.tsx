import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
  github?: string;
}

export default function ProjectsSection() {
  const ref = useScrollAnimation();
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce solution with real-time inventory management and seamless checkout experience.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
      github: '#',
    },
    {
      id: 2,
      title: 'Design System',
      description: 'Comprehensive component library with 50+ reusable components built with React and Tailwind CSS.',
      tags: ['React', 'Tailwind', 'Storybook', 'TypeScript'],
      link: '#',
      github: '#',
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard with interactive charts and data visualization capabilities.',
      tags: ['React', 'D3.js', 'WebSocket', 'PostgreSQL'],
      link: '#',
      github: '#',
    },
    {
      id: 4,
      title: 'Mobile App',
      description: 'Cross-platform mobile application with native performance and beautiful UI/UX.',
      tags: ['React Native', 'Firebase', 'Redux', 'Expo'],
      link: '#',
      github: '#',
    },
    {
      id: 5,
      title: 'AI Chat Interface',
      description: 'Intelligent chatbot interface with natural language processing and real-time responses.',
      tags: ['React', 'OpenAI', 'WebSocket', 'Python'],
      link: '#',
      github: '#',
    },
    {
      id: 6,
      title: 'Video Streaming',
      description: 'Scalable video streaming platform with adaptive bitrate and real-time transcoding.',
      tags: ['Next.js', 'FFmpeg', 'AWS', 'Redis'],
      link: '#',
      github: '#',
    },
  ]);

  const addProject = () => {
    const newProject: Project = {
      id: projects.length + 1,
      title: `New Project ${projects.length + 1}`,
      description: 'Click to edit project details',
      tags: ['Tag1', 'Tag2'],
      link: '#',
      github: '#',
    };
    setProjects([...projects, newProject]);
  };

  const deleteProject = (id: number) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <section id="projects" className="relative py-20 md:py-32 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent dark:via-slate-950/50">
      <div className="container">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-slate-400 dark:text-slate-500 max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in modern web development, design, and innovation.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="glass-dark dark:glass p-6 h-full rounded-xl hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20 transform hover:-translate-y-2">
                {/* Project Image Placeholder */}
                <div className="w-full h-40 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden group-hover:from-cyan-400/30 group-hover:to-purple-500/30 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-cyan-400/50 group-hover:text-cyan-400/70 transition-colors">
                      {String(project.id).padStart(2, '0')}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <h3 className="text-xl font-sora font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 dark:text-slate-500 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <a
                    href={project.link}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 rounded-lg transition-all duration-300 text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-700/30 hover:bg-slate-700/50 text-slate-300 rounded-lg transition-all duration-300 text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-all duration-300 text-sm font-medium"
                    title="Delete project"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Project Button */}
        <div className="flex justify-center">
          <button
            onClick={addProject}
            className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-400/30"
          >
            + Add New Project
          </button>
        </div>
      </div>
    </section>
  );
}
