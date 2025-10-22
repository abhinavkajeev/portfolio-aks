import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code2, Database, Server, Terminal } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const skills = [
    { name: 'C', icon: <Code2 className="w-6 h-6" />, color: 'from-blue-500 to-cyan-500' },
    { name: 'C++', icon: <Code2 className="w-6 h-6" />, color: 'from-purple-500 to-pink-500' },
    { name: 'Python', icon: <Terminal className="w-6 h-6" />, color: 'from-yellow-500 to-orange-500' },
    { name: 'JavaScript', icon: <Code2 className="w-6 h-6" />, color: 'from-yellow-400 to-yellow-600' },
    { name: 'React', icon: <Code2 className="w-6 h-6" />, color: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', icon: <Server className="w-6 h-6" />, color: 'from-green-500 to-emerald-600' },
    { name: 'Express.js', icon: <Server className="w-6 h-6" />, color: 'from-gray-600 to-gray-800' },
    { name: 'MongoDB', icon: <Database className="w-6 h-6" />, color: 'from-green-600 to-green-800' },
  ];

  const projects = [
    {
      title: 'Full Stack E-Commerce',
      description: 'A complete e-commerce solution with user authentication, product management, and payment integration.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      gradient: 'from-purple-600 to-pink-600'
    },
    {
      title: 'Real-time Chat Application',
      description: 'WebSocket-based chat app with real-time messaging, typing indicators, and user presence.',
      tech: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      title: 'Task Management System',
      description: 'Collaborative task management tool with drag-and-drop functionality and team features.',
      tech: ['React', 'Express', 'MongoDB'],
      gradient: 'from-orange-600 to-red-600'
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather application with real-time data visualization and forecasting.',
      tech: ['React', 'API Integration', 'JavaScript'],
      gradient: 'from-teal-600 to-blue-600'
    }
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />
        <div 
          className="absolute right-0 top-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * 0.02}px)`,
            transition: 'transform 0.3s ease-out',
            animationDelay: '1s'
          }}
        />
        <div 
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * -0.02}px)`,
            transition: 'transform 0.3s ease-out',
            animationDelay: '2s'
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div 
              className={`text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
              akshitha
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-all duration-300 hover:text-cyan-400 ${activeSection === item ? 'text-cyan-400' : 'text-gray-300'}`}
                  style={{
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0)' : 'translateY(-20px)',
                    transition: `all 0.5s ease ${index * 0.1}s`
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-6 py-3 capitalize hover:bg-slate-800 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div 
              className="overflow-hidden"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 1s ease 0.2s'
              }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700 mb-4">
                <span className="text-xs text-cyan-400">next.js</span>
                <span className="text-xs text-slate-500">|</span>
                <span className="text-xs text-purple-400">tailwindcss</span>
                <span className="text-xs text-slate-500">|</span>
                <span className="text-xs text-pink-400">typescript</span>
              </div>
            </div>
            
            <h1 
              className="text-6xl md:text-7xl font-bold"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 1s ease 0.3s'
              }}
            >
              Hello, I'm <br />
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Akshitha.
              </span>
            </h1>
            
            <p 
              className="text-xl text-gray-400 max-w-xl"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 1s ease 0.4s'
              }}
            >
              A passionate full-stack developer crafting unique digital experiences. B.Tech 3rd Year CSE Core student at SRM Ramapuram.
            </p>
            
            <div 
              className="flex space-x-4"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 1s ease 0.5s'
              }}
            >
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                Get in touch →
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 border border-slate-700 rounded-lg font-semibold hover:border-cyan-500 transition-all duration-300 hover:bg-slate-800"
              >
                View Projects
              </button>
            </div>
          </div>

          {/* 3D Illustration */}
          <div 
            className="relative"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1) rotate(0deg)' : 'scale(0.8) rotate(-10deg)',
              transition: 'all 1s ease 0.6s'
            }}
          >
            <div className="relative w-full aspect-square bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10" />
              
              {/* Abstract shapes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-60 blur-xl animate-pulse" />
                  <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-60 blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-cyan-500/30 rounded-3xl rotate-45 animate-spin" style={{ animationDuration: '20s' }} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-purple-500/30 rounded-3xl -rotate-45 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                </div>
              </div>

              {/* Code elements */}
              <div className="absolute top-8 left-8 space-y-2">
                <div className="h-2 w-16 bg-cyan-500/50 rounded animate-pulse" />
                <div className="h-2 w-24 bg-purple-500/50 rounded animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="h-2 w-12 bg-pink-500/50 rounded animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center">
            About <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate B.Tech 3rd year Computer Science Engineering (Core) student at SRM Ramapuram, with a deep interest in full-stack web development and building innovative solutions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My journey in programming started with C and C++, and has evolved to encompass modern web technologies. I love creating seamless user experiences and scalable backend systems.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                When I'm not coding, I'm exploring new technologies, contributing to open-source projects, and continuously learning to stay at the forefront of web development.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                <h3 className="text-xl font-bold text-cyan-400 mb-2">Education</h3>
                <p className="text-gray-300">B.Tech CSE Core (3rd Year)</p>
                <p className="text-gray-400">SRM Ramapuram</p>
              </div>
              
              <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                <h3 className="text-xl font-bold text-purple-400 mb-2">Focus Areas</h3>
                <p className="text-gray-300">Full-Stack Development</p>
                <p className="text-gray-400">MERN Stack & System Design</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center">
            My <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="group relative p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
                style={{
                  animation: `fadeInUp 0.6s ease forwards ${index * 0.1}s`,
                  opacity: 0
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                <div className="relative z-10 flex flex-col items-center space-y-3">
                  <div className={`p-3 bg-gradient-to-br ${skill.color} rounded-xl`}>
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group relative p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-slate-600 transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  
                  <p className="text-gray-400 mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-slate-800 rounded-full text-cyan-400 border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:akshitha@example.com"
              className="flex items-center space-x-3 px-8 py-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-500 transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-6 h-6 text-cyan-400" />
              <span>Email Me</span>
            </a>
            
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 px-8 py-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-purple-500 transition-all duration-300 hover:scale-105"
            >
              <Github className="w-6 h-6 text-purple-400" />
              <span>GitHub</span>
            </a>
            
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 px-8 py-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-blue-500 transition-all duration-300 hover:scale-105"
            >
              <Linkedin className="w-6 h-6 text-blue-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2025 Akshitha. Crafted with 💜 using React & Tailwind CSS</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
          from {
            opacity: 0;
            transform: translateY(20px);
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;