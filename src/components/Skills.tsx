import { useState, useEffect } from 'react';
import { Database, Palette, Zap } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('frontend');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('skills');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      id: 'frontend',
      name: 'Frontend',
      icon: <Palette className="w-6 h-6" />,
      skills: [
        { name: 'React.js', level: 90, color: '#61DAFB' },
        { name: 'JavaScript (ES6+)', level: 88, color: '#F7DF1E' },
        { name: 'HTML5', level: 95, color: '#E34F26' },
        { name: 'CSS3', level: 92, color: '#1572B6' },
        { name: 'Tailwind CSS', level: 85, color: '#06B6D4' },
        { name: 'Swiper.js', level: 80, color: '#6332F6' },
        { name: 'Lucide-react', level: 85, color: '#8B5CF6' }
      ]
    },
    {
      id: 'backend',
      name: 'Backend & Languages',
      icon: <Database className="w-6 h-6" />,
      skills: [
        { name: 'Python', level: 90, color: '#3776AB' },
        { name: 'Java', level: 88, color: '#ED8B00' },
        { name: 'JavaScript (ES6+)', level: 88, color: '#F7DF1E' },
        { name: 'C', level: 80, color: '#A8B9CC' },
        { name: 'C++', level: 82, color: '#00599C' },
        { name: 'Node.js', level: 85, color: '#339933' },
        { name: 'Express.js', level: 85, color: '#000000' },
        { name: 'RESTful APIs', level: 92, color: '#FF6B6B' },
        { name: 'PostgreSQL', level: 85, color: '#336791' },
        { name: 'DynamoDB', level: 80, color: '#4053D6' }
      ]
    },
    {
      id: 'tools',
      name: 'DevOps & Tools',
      icon: <Zap className="w-6 h-6" />,
      skills: [
        { name: 'AWS', level: 88, color: '#FF9900' },
        { name: 'Azure', level: 75, color: '#0078D4' },
        { name: 'Git/GitHub', level: 90, color: '#F05032' },
        { name: 'GitHub Actions (CI/CD)', level: 88, color: '#2088FF' },
        { name: 'Docker', level: 85, color: '#2496ED' },
        { name: 'Kubernetes', level: 78, color: '#326CE5' },
        { name: 'Databricks', level: 82, color: '#FF3621' },
        { name: 'Postman', level: 90, color: '#FF6C37' },
        { name: 'Swagger/OpenAPI', level: 85, color: '#85EA2D' },
        { name: 'Selenium WebDriver', level: 88, color: '#43B02A' },
        { name: 'JIRA', level: 85, color: '#0052CC' },
        { name: 'VS Code', level: 92, color: '#007ACC' },
        { name: 'IntelliJ IDEA', level: 88, color: '#000000' },
        { name: 'Jupyter Notebook', level: 80, color: '#F37626' },
        { name: 'Katalon Studio', level: 75, color: '#FF6B35' },
        { name: 'TestNG/JUnit', level: 85, color: '#25A162' }
      ]
    }
  ];

  const currentSkills = skillCategories.find(cat => cat.id === activeCategory)?.skills || [];

  return (
    <section className="py-12 sm:py-16 md:py-20 relative" id="skills">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16 bg-gradient-to-r from-emerald-500 to-teal-500 text-transparent bg-clip-text">
            Skills & Expertise
          </h2>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 focus-ring ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                {category.icon}
                <span className="font-medium">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {currentSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="glass-effect p-6 rounded-xl hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                  <span className="text-sm text-gray-400">{skill.level}%</span>
                </div>
                
                <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                  <div
                    className="h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${skill.level}%`,
                      backgroundColor: skill.color,
                      boxShadow: `0 0 10px ${skill.color}40`
                    }}
                  ></div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: skill.color }}
                  ></div>
                  <span className="text-sm text-gray-400">
                    {skill.level >= 90 ? 'Expert' : 
                     skill.level >= 80 ? 'Advanced' : 
                     skill.level >= 70 ? 'Intermediate' : 'Beginner'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-white mb-8">Certifications</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {[
                'AWS Certified Cloud Practitioner',
                'AWS Solutions Architect Associate',
                'Certified Python Developer',
                'Python Silver Badge (HackerRank)',
                'Databricks Professional'
              ].map((cert, index) => (
                <span
                  key={cert}
                  className="px-4 py-2 bg-emerald-500/20 text-emerald-300 rounded-full text-sm border border-emerald-500/30 hover:border-emerald-400 hover:text-emerald-200 transition-all duration-300 font-medium"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Additional Skills */}
          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-white mb-8">Other Skills & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {[
                'Agile (Scrum)', 'System Design', 'Software Architecture', 'Object-Oriented Design', 'Design Patterns',
                'API Testing', 'Responsive Design', 'Version Control', 'Code Review',
                'CI/CD Pipelines', 'Cloud Deployment', 'Microservices', 'Serverless Architecture', 'Event-Driven Architecture',
                'Software Testing', 'Test-Driven Development', 'UML Diagrams', 'Documentation', 'Excel'
              ].map((skill, index) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-800/50 text-gray-300 rounded-full text-sm border border-gray-700 hover:border-emerald-500 hover:text-emerald-400 transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;