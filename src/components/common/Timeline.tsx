import { Briefcase, Calendar } from 'lucide-react';

interface TimelineItem {
  title: string;
  company: string;
  period: string;
  location?: string;
  description: string[];
  color?: 'emerald' | 'teal' | 'cyan';
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => {
  const colorClasses = {
    emerald: 'border-emerald-500 text-emerald-400',
    teal: 'border-teal-500 text-teal-400',
    cyan: 'border-cyan-500 text-cyan-400'
  };

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500 opacity-30"></div>
      
      <div className="space-y-8">
        {items.map((item, index) => {
          const color = item.color || (index % 3 === 0 ? 'emerald' : index % 3 === 1 ? 'teal' : 'cyan');
          return (
            <div key={index} className="relative pl-20 group">
              {/* Timeline Dot */}
              <div className={`absolute left-6 top-2 w-4 h-4 rounded-full border-4 border-gray-900 bg-${color}-500 group-hover:scale-150 transition-transform duration-300 z-10`}></div>
              
              <div className={`glass-effect p-6 rounded-2xl border-l-4 ${colorClasses[color]} hover-lift`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-gray-300 font-medium">{item.company}</p>
                    {item.location && (
                      <p className="text-gray-400 text-sm">{item.location}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{item.period}</span>
                  </div>
                </div>
                <ul className="text-gray-300 text-sm space-y-2 mt-4">
                  {item.description.map((desc, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-emerald-400 mr-2">▹</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;

