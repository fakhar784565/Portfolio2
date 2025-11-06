import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('contact');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    { 
      icon: <Github className="w-6 h-6" />, 
      link: "https://github.com/fakhar35",
      label: "GitHub",
      color: "hover:bg-gray-700"
    },
    { 
      icon: <Linkedin className="w-6 h-6" />, 
      link: "https://www.linkedin.com/in/fakhar33/",
      label: "LinkedIn",
      color: "hover:bg-blue-600"
    },
    { 
      icon: <Mail className="w-6 h-6" />, 
      link: "mailto:fh376@drexel.edu",
      label: "Email",
      color: "hover:bg-emerald-600"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative" id="contact">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 md:mb-16 bg-gradient-to-r from-emerald-500 to-teal-500 text-transparent bg-clip-text">
            Get in Touch
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            {/* Contact Info */}
            <div className="space-y-8 animate-slide-in-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">Let's Connect</h3>
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
                  I'm always open to new opportunities and collaborations. Whether you have a project in mind, 
                  want to discuss potential opportunities, or just want to say hello, I'd love to hear from you!
                </p>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-emerald-400" />
                    <a href="mailto:fh376@drexel.edu" className="hover:text-emerald-400 transition-colors">fh376@drexel.edu</a>
                  </p>
                  <p className="flex items-center space-x-2">
                    <span className="text-emerald-400">📞</span>
                    <a href="tel:+12156692314" className="hover:text-emerald-400 transition-colors">+1 (215) 669-2314</a>
                  </p>
                  <p className="flex items-center space-x-2">
                    <span className="text-emerald-400">🌐</span>
                    <a href="https://fakharhayat.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">fakharhayat.com</a>
                  </p>
                </div>
              </div>

              {/* Contact Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-effect p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-emerald-400">24/7</div>
                  <div className="text-sm text-gray-400">Response Time</div>
                </div>
                <div className="glass-effect p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-teal-400">100%</div>
                  <div className="text-sm text-gray-400">Client Satisfaction</div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Connect with me</h4>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group p-3 rounded-full bg-gray-800 text-emerald-400 hover:text-white transition-all transform hover:scale-110 ${social.color} focus-ring`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-slide-in-right">
              <form onSubmit={handleSubmit} className="space-y-6 glass-effect p-6 sm:p-8 rounded-xl shadow-lg">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-emerald-500 text-white placeholder-gray-400 transition-all text-base sm:text-lg focus-ring"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-emerald-500 text-white placeholder-gray-400 transition-all text-base sm:text-lg focus-ring"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-emerald-500 text-white placeholder-gray-400 transition-all resize-none text-base sm:text-lg focus-ring"
                    required
                  ></textarea>
                </div>

                {/* Submit Status */}
                {submitStatus === 'success' && (
                  <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-400/10 p-3 rounded-lg border border-emerald-500/20">
                    <CheckCircle className="w-5 h-5" />
                    <span>Message sent successfully!</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center space-x-2 text-red-400 bg-red-400/10 p-3 rounded-lg">
                    <AlertCircle className="w-5 h-5" />
                    <span>Failed to send message. Please try again.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:opacity-90 transition-all text-base sm:text-lg font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed focus-ring"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-8 border-t border-gray-700/50">
            <p className="text-gray-400 text-sm">
              © 2025 Fakhar Hayyat. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Built using React & TypeScript
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;