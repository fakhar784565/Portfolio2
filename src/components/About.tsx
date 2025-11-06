import { Code, Award, Users, Clock, Briefcase } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import AnimatedCounter from './common/AnimatedCounter';
import AchievementBadge from './common/AchievementBadge';

const About = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 relative" id="about">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 bg-gradient-to-r from-emerald-500 to-teal-500 text-transparent bg-clip-text">
          About Me
        </h2>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: <Code className="w-6 h-6" />, value: "Cloud Engineer", label: "PJM Interconnection", isNumber: false },
            { icon: <Users className="w-6 h-6" />, value: 55, label: "Bugs Resolved", isNumber: true },
            { icon: <Award className="w-6 h-6" />, value: 3.89, label: "CGPA", isNumber: true, decimals: 2 },
            { icon: <Clock className="w-6 h-6" />, value: "Dean's List", label: "2023-Present", isNumber: false }
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-effect p-4 rounded-lg text-center hover-lift group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-emerald-400 mb-2 flex justify-center group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
              <div className="text-2xl font-bold text-white">
                {stat.isNumber ? (
                  <AnimatedCounter 
                    value={stat.value as number} 
                    suffix={(stat.value as number) >= 50 ? '+' : ''} 
                    decimals={stat.decimals || 0}
                  />
                ) : (
                  stat.value
                )}
              </div>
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
                    I don't just write code — I architect systems that scale, perform, and evolve. ⚡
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
                  From complex requirements to elegant solutions — I turn ideas into reality. 🧠💻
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
                  Building scalable applications, writing clean code, and engineering with precision — that's my rhythm. ⚙️
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        {/* --- Enhanced About Me Content --- */}
        <div className="max-w-4xl mx-auto animate-slide-in-right">
          <div className="glass-effect p-8 sm:p-10 rounded-2xl relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl animate-pulse"></div>
            <div
              className="absolute bottom-0 left-0 w-40 h-40 bg-teal-500/10 rounded-full blur-2xl animate-pulse"
              style={{ animationDelay: '1s' }}
            ></div>

            <div className="relative z-10 space-y-6 text-center">
              {/* Summary from Resume */}
              <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
                I'm <span className="text-emerald-400 font-semibold">Fakhar Hayat</span>, a passionate Computer Science
                student at Drexel University (CGPA: 3.89) and a Cloud Software Engineer at PJM Interconnection, specializing in cloud architecture and full-stack development.
              </p>

              <p className="text-base text-gray-300 leading-relaxed">
                My journey spans cloud engineering, full-stack development, and software quality assurance. From engineering 
                serverless microservices on AWS to building scalable web applications with React and Node.js — I've created 
                solutions that are resilient, maintainable, and performant.
              </p>

              <p className="text-base text-gray-300 leading-relaxed">
                I thrive on solving complex problems, architecting cloud-native solutions, and building software that makes a 
                difference. Whether it's AWS serverless architectures, RESTful APIs, or full-stack applications, I bring passion 
                and precision to every project.
              </p>
            </div>
          </div>
        </div>

        {/* --- Education & Awards Section --- */}
        <div className="max-w-4xl mx-auto mt-16 animate-slide-in-left">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-white flex items-center justify-center gap-2">
            <Award className="w-6 h-6 text-emerald-400" /> Education & Awards
          </h3>
          <div className="glass-effect p-6 sm:p-8 rounded-2xl mb-6">
            <h4 className="text-lg sm:text-xl font-semibold text-emerald-400 mb-3">
              Drexel University — Bachelor of Science in Computer Science
            </h4>
            <p className="text-gray-300 text-sm sm:text-base mb-2">
              <span className="text-teal-400 font-medium">Sept 2023 - June 2028</span> | CGPA: 3.89
            </p>
            <div className="mt-4">
              <p className="text-gray-300 text-sm sm:text-base font-medium mb-4">Awards & Achievements:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <AchievementBadge 
                  title="Dean's List" 
                  description="Academic Excellence"
                  icon="trophy"
                  year="2023–Present"
                />
                <AchievementBadge 
                  title="A.J Drexel Scholarship" 
                  description="Merit-Based Scholarship"
                  icon="medal"
                />
                <AchievementBadge 
                  title="Drexel Future Fest 2024" 
                  description="Innovation Showcase"
                  icon="star"
                  year="2024"
                />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-gray-300 text-sm sm:text-base font-medium mb-2">Key Courses:</p>
              <p className="text-gray-300 text-sm sm:text-base">
                Data Structures & Algorithms, Intro to Software Eng & Dev, System Architecture, Advanced Programming Techniques
              </p>
            </div>
          </div>
        </div>

        {/* --- Work Experience Section --- */}
        <div className="max-w-4xl mx-auto mt-16 animate-slide-in-left">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-white flex items-center justify-center gap-2">
            <Briefcase className="w-6 h-6 text-emerald-400" /> Work Experience
          </h3>

          <div className="space-y-6">
            <div className="glass-effect p-6 sm:p-8 rounded-2xl">
              <h4 className="text-lg sm:text-xl font-semibold text-emerald-400">
                Cloud Software Engineer — PJM Interconnection (April 2025 – Present)
              </h4>
              <ul className="text-gray-300 text-sm sm:text-base list-disc list-inside mt-2 space-y-2">
                <li>Engineered and deployed an event-driven serverless alerting microservice on AWS (API Gateway, Lambda/Python, DynamoDB, SNS) to provide notification of pipeline failures, reducing time-to-resolution for production incidents.</li>
                <li>Designed and implemented a resilient RESTful API (POST /alerts, GET /incidents) via AWS API Gateway, enforcing security through production API key authentication and role-based access control.</li>
                <li>Programmed Python Lambda logic to validate payloads, normalize failure events, and ensure alert idempotency using conditional database writes, enhancing system reliability.</li>
                <li>Utilized Amazon SNS with Slack and email subscribers to automatically broadcast critical alerts to on-call teams within seconds, improving incident visibility.</li>
                <li>Resolved 55+ production bug tickets related to pipeline failures by performing root cause analysis, debugging Databricks workflows, and analyzing Spark/ADF log files.</li>
              </ul>
            </div>

            <div className="glass-effect p-6 sm:p-8 rounded-2xl">
              <h4 className="text-lg sm:text-xl font-semibold text-teal-400">
                Automation Engineer — PJM Interconnection
              </h4>
              <ul className="text-gray-300 text-sm sm:text-base list-disc list-inside mt-2 space-y-2">
                <li>Automated stewardship for 250+ Purview assets (owners, classifications, glossary terms) with Python scripts and Purview API endpoints, saving the Data Governance team approximately 10 hours per week.</li>
                <li>Generated robust KPI tables that powered annual reports and executive dashboards by leveraging advanced SQL techniques including nested CTEs, window functions, time-travel queries, and MERGE upserts.</li>
                <li>Architected API-based integrations to push metadata from Databricks and ADF into Microsoft Purview, projected to increase automated data lineage coverage across 200+ assets.</li>
              </ul>
            </div>

            <div className="glass-effect p-6 sm:p-8 rounded-2xl">
              <h4 className="text-lg sm:text-xl font-semibold text-cyan-400">
                Software Quality Engineer — Tech Overflow (June 2024 – August 2024)
              </h4>
              <ul className="text-gray-300 text-sm sm:text-base list-disc list-inside mt-2 space-y-2">
                <li>Authored and executed 120+ end-to-end test cases for a multi-tier application, utilizing Selenium WebDriver for front-end UI validation and Postman for testing RESTful API endpoints, reducing production defects by 30%.</li>
                <li>Managed containerized test environments using Docker and Kubernetes for reproducible, parallel test execution, cutting environment setup time by 75% and boosting execution efficiency.</li>
                <li>Applied Git flow branching strategies and managed test assets using Git with platforms like GitHub, ensuring version control and collaboration across test artifacts.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
