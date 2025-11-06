import { Award, Trophy, Star, Medal } from 'lucide-react';

interface AchievementBadgeProps {
  title: string;
  description?: string;
  icon?: 'award' | 'trophy' | 'star' | 'medal';
  year?: string;
}

const AchievementBadge = ({ title, description, icon = 'award', year }: AchievementBadgeProps) => {
  const iconMap = {
    award: <Award className="w-6 h-6" />,
    trophy: <Trophy className="w-6 h-6" />,
    star: <Star className="w-6 h-6" />,
    medal: <Medal className="w-6 h-6" />
  };

  return (
    <div className="glass-effect p-4 rounded-xl hover-lift group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
        <div className="flex items-start space-x-3">
          <div className="text-emerald-400 group-hover:scale-110 transition-transform duration-300">
            {iconMap[icon]}
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-white mb-1">{title}</h4>
            {description && (
              <p className="text-sm text-gray-400 mb-1">{description}</p>
            )}
            {year && (
              <p className="text-xs text-emerald-400 font-medium">{year}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementBadge;

