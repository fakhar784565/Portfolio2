import { Brain, Code, Heart, Award, Users, Clock, Briefcase } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

const About = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 relative" id="about">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 bg-gradient-to-r from-purple-500 to-blue-500 text-transparent bg-clip-text">
          About Me
        </h2>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: <Code className="w-6 h-6" />, value: "Data Engineer", label: "PJM Interconnection" },
            { icon: <Users className="w-6 h-6" />, value: "30+", label: "Projects Completed" },
            { icon: <Award className="w-6 h-6" />, value: "100%", label: "Quality Assurance Focus" },
            { icon: <Clock className="w-6 h-6" />, value: "Always Learning", label: "" }
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-effect p-4 rounded-lg text-center hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-purple-400 mb-2 flex justify-center">{stat.icon}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* --- Enhanced Slider Starts Here --- */}
        <div className="mb-10 sm:mb-14 md:mb-16">
          <Swiper
            modules={[Autoplay, EffectFade]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            effect="fade"
            loop={true}
            spaceBetween={20}
            slidesPerView={1}
            className="w-full max-w-2xl sm:max-w-3xl md:max-w-4xl mx-auto rounded-xl shadow-lg overflow-hidden"
          >
            <SwiperSlide>
              <div className="relative bg-black rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80"
                  alt="Why Me"
                  className="w-full h-[160px] xs:h-[200px] sm:h-[250px] md:h-[300px] object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 sm:px-4">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-4">Why Me?</h3>
                  <p className="text-white text-sm sm:text-base md:text-lg">
                    I don’t just process data or test code — I build systems that *think*, scale, and evolve. ⚡
                  </p>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative bg-black rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
                  alt="Creative Design"
                  className="w-full h-[160px] xs:h-[200px] sm:h-[250px] md:h-[300px] object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center text-white text-sm sm:text-base md:text-lg font-medium px-2 sm:px-4 text-center">
                  From messy data to meaningful insights — I turn complexity into clarity. 🧠💻
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="relative bg-black rounded-xl overflow-hidden group">
                <img
                  src="/assets/aboutpic.jpg"
                  alt="Code"
                  className="w-full h-[160px] xs:h-[200px] sm:h-[250px] md:h-[300px] object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center text-white text-sm sm:text-base md:text-lg font-medium px-2 sm:px-4 text-center">
                  Building scalable pipelines, testing smarter, and engineering with precision — that’s my rhythm. ⚙️
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        {/* --- Enhanced About Me Content --- */}
        <div className="max-w-4xl mx-auto animate-slide-in-right">
          <div className="glass-effect p-8 sm:p-10 rounded-2xl relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-pulse"></div>
            <div
              className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl animate-pulse"
              style={{ animationDelay: '1s' }}
            ></div>

            <div className="relative z-10 space-y-6 text-center">
              {/* Summary from Resume */}
              <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
                I'm <span className="text-purple-400 font-semibold">Fakhar Hayat</span>, a passionate Computer Science
                student at Drexel University (CGPA 3.9), data engineer by profession, and software quality enthusiast.
              </p>

              <p className="text-base text-gray-300 leading-relaxed">
                My journey blends data engineering, cloud computing, and software testing. From architecting 35+ ETL
                pipelines in Databricks to automating 120+ end-to-end test cases using Selenium and Postman — I’ve
                designed systems that are clean, scalable, and smart.
              </p>

              <p className="text-base text-gray-300 leading-relaxed">
                I thrive on solving data puzzles, improving automation frameworks, and exploring how machine learning and
                AI can enhance everyday development workflows.
              </p>
            </div>
          </div>
        </div>

        {/* --- Work Experience Section --- */}
        <div className="max-w-4xl mx-auto mt-16 animate-slide-in-left">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-white flex items-center justify-center gap-2">
            <Briefcase className="w-6 h-6 text-purple-400" /> Work Experience
          </h3>

          <div className="space-y-6">
            <div className="glass-effect p-6 sm:p-8 rounded-2xl">
              <h4 className="text-lg sm:text-xl font-semibold text-purple-400">
                Data Engineer — PJM Interconnection (April 2025 – Present)
              </h4>
              <ul className="text-gray-300 text-sm sm:text-base list-disc list-inside mt-2 space-y-1">
                <li>Engineered 35+ ETL/ELT pipelines using Python, PySpark & SQL in Databricks for large-scale data.</li>
                <li>Created modular pipeline frameworks with templated notebooks and parameterized jobs.</li>
                <li>Implemented DQX checks for data quality, blocking corrupted data from downstream tables.</li>
                <li>Resolved 50+ production bugs, ensuring system stability and reliability.</li>
              </ul>
            </div>

            <div className="glass-effect p-6 sm:p-8 rounded-2xl">
              <h4 className="text-lg sm:text-xl font-semibold text-purple-400">
                Software Quality Engineer — Tech Overflow (June 2024 – Aug 2024)
              </h4>
              <ul className="text-gray-300 text-sm sm:text-base list-disc list-inside mt-2 space-y-1">
                <li>Developed and executed 120+ automated test cases using Selenium & Postman.</li>
                <li>Used Docker and Kubernetes to containerize test environments, reducing setup time by 75%.</li>
                <li>Implemented GitFlow branching strategy for version control and test collaboration.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
