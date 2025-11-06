import { useState, useEffect } from 'react';
import { Github, Star, Eye, X } from 'lucide-react';
import { LazyImage } from './common/LazyImage';

const projects = [
  {
    title: "Culinary Connect",
    description: "Full-stack donation platform supporting food sharing, handling 15 users and facilitating 21 donations.",
    longDescription:
      "Programmed a full-stack donation platform supporting food sharing, handling 15 users and facilitating 21 donations. Streamlined Fetch API, Google Maps API, and Amazon S3 for real-time tracking and scalable media storage. Built a dual-table PostgreSQL schema; led a team of 4 with Agile/Scrum and GitLab; improved team efficiency by 30%. The application features responsive design, real-time updates, and secure authentication.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
    tech: ["React", "Node.js", "PostgreSQL", "Express.js", "Amazon S3", "Google Maps API", "REST APIs", "GitLab"],
    links: {
      github: "https://github.com/fakhar35/Culinary-Connect"
    },
    status: "Completed",
    featured: true,
    period: "Jan 2024 – May 2024"
  },
  {
    title: "Banking System",
    description: "Java-based banking system processing 7 command types and enforcing 50+ complex business rules.",
    longDescription:
      "Architected and implemented a Java-based banking system to process 7 command types (e.g., Create, Transfer, Pass Time) and enforce 50+ complex business rules on Checking, Savings, and CD accounts using modular Validator classes. Crafted and executed a comprehensive JUnit test suite (95% coverage), integrating with Maven CI and GitHub Actions for automated regression testing of core banking logic. Created UML diagrams and managed bugs in JIRA within Agile sprints to drive continuous quality improvements.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800",
    tech: ["Java", "JUnit", "Maven", "GitHub Actions", "CI/CD", "JIRA", "UML", "OOP", "Design Patterns", "TestNG"],
    links: {
      github: "https://github.com/fakhar784565/Banking-System"
    },
    status: "Completed",
    featured: false,
    period: "Aug 2024 – Sept 2024"
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('projects');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-emerald-400 bg-emerald-400/20';
      case 'In Development': return 'text-yellow-400 bg-yellow-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative" id="projects">
      {/* Background accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-500 to-teal-500 text-transparent bg-clip-text">
            Featured Projects
          </h2>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative rounded-2xl overflow-hidden transform transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/20 glass-effect border border-gray-700/50 hover:border-emerald-500/50 ${
                  project.featured ? 'ring-2 ring-emerald-500/50 shadow-lg shadow-emerald-500/30' : ''
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 z-10 animate-pulse">
                    <span className="px-4 py-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white text-xs font-bold rounded-full flex items-center space-x-2 shadow-lg">
                      <Star className="w-3 h-3 animate-spin" style={{ animationDuration: '3s' }} />
                      <span>Featured</span>
                    </span>
                  </div>
                )}

                {/* Status Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className={`px-4 py-2 text-xs font-bold rounded-full shadow-lg backdrop-blur-sm ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                {/* Project Image */}
                <div className="relative h-48 xs:h-56 sm:h-64 md:h-56 lg:h-64 overflow-hidden">
                  <LazyImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                    placeholderColor="#1a1a1a"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent group-hover:from-gray-900/90 transition-all duration-500"></div>
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 transition-all duration-500">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300 flex items-center">
                      {project.title}
                      {project.featured && <span className="ml-2 text-emerald-400 animate-pulse">✨</span>}
                    </h3>

                    <p className="text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 text-sm leading-relaxed max-h-0 group-hover:max-h-20 overflow-hidden">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 text-xs bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 rounded-full border border-emerald-500/30 backdrop-blur-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-4 py-2 bg-emerald-600/80 hover:bg-emerald-600 text-white rounded-lg transition-all transform hover:scale-105 hover:shadow-lg backdrop-blur-sm"
                      >
                        <Github className="w-4 h-4" />
                        <span className="text-sm font-medium">GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-emerald-600/80 to-teal-600/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center cursor-pointer backdrop-blur-sm"
                  onClick={() => setSelectedProject(index)}
                >
                  <div className="text-center text-white transform scale-75 group-hover:scale-100 transition-transform duration-500">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                      <Eye className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-bold mb-2">View Details</p>
                    <p className="text-sm opacity-90">Click to see more</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <a
              href="https://github.com/fakhar35?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full transition-all transform hover:scale-105 hover:shadow-lg font-semibold"
            >
              <Github className="w-5 h-5" />
              <span>View All Projects on GitHub</span>
            </a>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto glass-effect">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white">{projects[selectedProject].title}</h3>
                <button onClick={() => setSelectedProject(null)} className="text-gray-400 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <img
                src={projects[selectedProject].image}
                alt={projects[selectedProject].title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <p className="text-gray-300 mb-4 leading-relaxed">{projects[selectedProject].longDescription}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {projects[selectedProject].tech.map((tech, index) => (
                  <span key={index} className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex space-x-4">
                <a
                  href={projects[selectedProject].links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
