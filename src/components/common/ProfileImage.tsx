import { LazyImage } from './LazyImage';

interface ProfileImageProps {
  src: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const ProfileImage = ({ src, alt = 'Profile', size = 'lg', className = '' }: ProfileImageProps) => {
  const sizeClasses = {
    sm: 'w-36 h-36 sm:w-44 sm:h-44',
    md: 'w-44 h-44 sm:w-52 sm:h-52',
    lg: 'w-52 h-52 sm:w-72 sm:h-72 md:w-80 md:h-80',
    xl: 'w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96'
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className} mx-auto`}>
      {/* Modern Glassmorphism Container */}
      <div className="relative w-full h-full group">
        {/* Outer Glow - Subtle and Modern */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/40 via-teal-500/40 to-cyan-500/40 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Glass Effect Border */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10"></div>
        
        {/* Main Image Container - Modern Rounded Square with Clip Path */}
        <div className="relative w-full h-full rounded-3xl overflow-hidden transform transition-all duration-500 group-hover:scale-[1.02] group-hover:rotate-1">
          {/* Image with Modern Filter */}
          <div className="absolute inset-0">
            <LazyImage
              src={src}
              alt={alt}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              placeholderColor="#0a1f1a"
            />
          </div>
          
          {/* Modern Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Animated Light Streak */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          
          {/* Inner Glow on Hover */}
          <div className="absolute inset-1 rounded-3xl border border-emerald-400/0 group-hover:border-emerald-400/30 transition-all duration-500"></div>
        </div>
        
        {/* Modern Corner Badges */}
        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
          <div className="w-3 h-3 rounded-full bg-white"></div>
        </div>
        <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 shadow-lg transform group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: '0.1s' }}></div>
        
        {/* Floating Tech Elements - Modern Style */}
        <div className="absolute -inset-6 pointer-events-none">
          {[...Array(6)].map((_, i) => {
            const angle = (i * 60);
            const radius = 75;
            const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
            const y = 50 + radius * Math.sin((angle * Math.PI) / 180);
            
            return (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-emerald-400/80 blur-sm group-hover:bg-teal-400 transition-colors duration-300"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: 'translate(-50%, -50%)',
                  animation: `float ${3 + (i % 2)}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`
                }}
              />
            );
          })}
        </div>
      </div>
      
      {/* Modern Shadow Effect */}
      <div className="absolute inset-0 rounded-3xl shadow-2xl shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow duration-500 -z-10"></div>
    </div>
  );
};

export default ProfileImage;

