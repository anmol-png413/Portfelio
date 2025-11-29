// import { motion } from 'framer-motion';
// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { Github, Linkedin, Mail, ChevronDown, Code, Zap, Palette, Users, ArrowRight, Award } from 'lucide-react';
// import PageTransition from '../components/PageTransition';
// import { personalInfo, projects, skills } from '../data/portfolioData';

// const Home = () => {
//   const [text, setText] = useState('');
//   const fullText = personalInfo.title;
//   const [showCursor, setShowCursor] = useState(true);

//   useEffect(() => {
//     let index = 0;
//     const typingInterval = setInterval(() => {
//       if (index <= fullText.length) {
//         setText(fullText.slice(0, index));
//         index++;
//       } else {
//         clearInterval(typingInterval);
//       }
//     }, 100);

//     const cursorInterval = setInterval(() => {
//       setShowCursor((prev) => !prev);
//     }, 500);

//     return () => {
//       clearInterval(typingInterval);
//       clearInterval(cursorInterval);
//     };
//   }, []);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: { duration: 0.5 }
//     }
//   };

//   const highlights = [
//     { icon: Code, label: "6+ Projects", value: "Live & Published" },
//     { icon: Award, label: "Full Stack", value: "MERN Expert" },
//     { icon: Zap, label: "Performance", value: "Optimized" }
//   ];

//   const featuredProjects = projects.slice(0, 3);

//   return (
//     <PageTransition>
//       <div className="bg-white">
//         {/* Hero Section */}
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-16">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-screen">
//             <motion.div
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="text-center"
//             >
//               <motion.div
//                 variants={itemVariants}
//                 className="mb-8"
//               >
//                 <motion.div
//                   initial={{ scale: 0, rotate: -180 }}
//                   animate={{ scale: 1, rotate: 0 }}
//                   transition={{ duration: 0.8, type: "spring" }}
//                   className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-2xl"
//                 >
//                   <span className="text-5xl font-bold text-white">{personalInfo.name[0]}</span>
//                 </motion.div>
//               </motion.div>

//               <motion.h1
//                 variants={itemVariants}
//                 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4"
//               >
//                 Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
//                   {personalInfo.name}
//                 </span>
//               </motion.h1>

//               <motion.div
//                 variants={itemVariants}
//                 className="h-20 mb-8"
//               >
//                 <h2 className="text-3xl md:text-4xl font-semibold text-gray-700">
//                   {text}
//                   <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
//                 </h2>
//               </motion.div>

//               <motion.p
//                 variants={itemVariants}
//                 className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
//               >
//                 {personalInfo.about}
//               </motion.p>

//               <motion.div
//                 variants={itemVariants}
//                 className="flex flex-wrap justify-center gap-4 mb-12"
//               >
//                 <Link to="/projects">
//                   <motion.button
//                     whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(37, 99, 235, 0.3)" }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold shadow-lg"
//                   >
//                     View My Work
//                   </motion.button>
//                 </Link>
//                 <Link to="/contact">
//                   <motion.button
//                     whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)" }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-8 py-3 bg-white text-gray-800 rounded-full font-semibold shadow-lg border-2 border-gray-200"
//                   >
//                     Contact Me
//                   </motion.button>
//                 </Link>
//               </motion.div>

//               <motion.div
//                 variants={itemVariants}
//                 className="flex justify-center gap-6"
//               >
//                 {[
//                   { Icon: Github, link: personalInfo.social.github },
//                   { Icon: Linkedin, link: personalInfo.social.linkedin },
//                   { Icon: Mail, link: `mailto:${personalInfo.email}` }
//                 ].map(({ Icon, link }, index) => (
//                   <motion.a
//                     key={index}
//                     href={link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.2, rotate: 5 }}
//                     whileTap={{ scale: 0.9 }}
//                     className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
//                   >
//                     <Icon className="text-gray-700" size={24} />
//                   </motion.a>
//                 ))}
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1, y: [0, 10, 0] }}
//                 transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
//                 className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
//               >
//                 <ChevronDown className="text-gray-400" size={32} />
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>

//         {/* Highlights Section */}
//         <div className="py-16 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="grid md:grid-cols-3 gap-8"
//             >
//               {highlights.map((item, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   transition={{ duration: 0.5, delay: index * 0.15 }}
//                   className="flex items-center gap-4 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-100"
//                 >
//                   <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <item.icon className="text-white" size={32} />
//                   </div>
//                   <div>
//                     <p className="text-sm font-semibold text-gray-600">{item.label}</p>
//                     <p className="text-lg font-bold text-gray-900">{item.value}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </div>

//         {/* Featured Projects Section */}
//         <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="text-center mb-16"
//             >
//               <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//                 Featured <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Projects</span>
//               </h2>
//               <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//                 Showcasing some of my recent work and technical expertise
//               </p>
//             </motion.div>

//             <div className="grid md:grid-cols-3 gap-8 mb-8">
//               {featuredProjects.map((project, index) => (
//                 <motion.div
//                   key={project.id}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.15 }}
//                   whileHover={{ y: -10 }}
//                   className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
//                 >
//                   <div className="h-40 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
//                     <span className="text-5xl font-bold text-white opacity-20">{project.id}</span>
//                   </div>
//                   <div className="p-6">
//                     <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
//                     <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
//                     <div className="flex flex-wrap gap-2 mb-4">
//                       {project.techStack.slice(0, 3).map((tech, i) => (
//                         <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                     <Link to="/projects" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
//                       View Project <ArrowRight size={16} />
//                     </Link>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               transition={{ duration: 0.6, delay: 0.5 }}
//               className="text-center"
//             >
//               <Link to="/projects">
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
//                 >
//                   View All Projects
//                 </motion.button>
//               </Link>
//             </motion.div>
//           </div>
//         </div>

//         {/* Skills Section */}
//         <div className="py-20 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="text-center mb-16"
//             >
//               <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//                 My <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Skills</span>
//               </h2>
//               <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//                 Technologies and tools I master for creating exceptional web experiences
//               </p>
//             </motion.div>

//             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
//               {skills.map((skill, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   transition={{ duration: 0.4, delay: index * 0.08 }}
//                   whileHover={{ y: -5 }}
//                   className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-100 hover:border-blue-300 transition-colors"
//                 >
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="font-semibold text-gray-900">{skill.name}</span>
//                     <span className="text-sm font-bold text-blue-600">{skill.level}%</span>
//                   </div>
//                   <div className="w-full bg-gray-200 rounded-full h-2">
//                     <motion.div
//                       initial={{ width: 0 }}
//                       whileInView={{ width: `${skill.level}%` }}
//                       transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
//                       className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
//                     />
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
//           <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//             >
//               <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
//                 Ready to Work Together?
//               </h2>
//               <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
//                 Let's build something amazing together. I'm open to new opportunities and exciting projects.
//               </p>
//               <div className="flex flex-wrap justify-center gap-4">
//                 <Link to="/contact">
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
//                   >
//                     Get In Touch
//                   </motion.button>
//                 </Link>
//                 <Link to="/projects">
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors"
//                   >
//                     View My Portfolio
//                   </motion.button>
//                 </Link>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </PageTransition>
//   );
// };

// export default Home;



import { ArrowRight, Download, Github, Linkedin, ExternalLink, Code2, Database, Layout, Wrench, Palette, Bug, Star, Quote } from 'lucide-react';
import React, { useEffect, useState } from 'react';

// ===================================
// TypeScript Interfaces for Data Structures
// ===================================

interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  demo: string;
  github: string;
}

interface Service {
  icon: React.ElementType; // Lucide icons are React components
  title: string;
  description: string;
  features: string[];
}

interface Testimonial {
  name: string;
  role: string;
  image: string;
  text: string;
  rating: number;
}

interface SkillCategory {
  icon: React.ElementType;
  title: string;
  skills: { name: string; level: number }[];
}


// ===================================
// 1. Hero Component (FunctionComponent or FC)
// ===================================

const Hero: React.FC = () => {
  // useState hook में explicit type की ज़रूरत नहीं, पर यह सही है
  const [isVisible, setIsVisible] = useState(false); 

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Background Blobs (Requires Tailwind Config) */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className={`space-y-6 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
          <div className="inline-block">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              Available for Freelance
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Alex Morgan</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-slate-700">
            MERN Stack Developer | Frontend Specialist | Freelancer
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            Crafting exceptional digital experiences with modern web technologies.
            Transforming ideas into scalable, high-performance applications.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              Hire Me
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#projects"
              className="px-8 py-4 bg-white text-slate-900 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-slate-200"
            >
              View Projects
            </a>
          </div>

          <div className="flex gap-4 pt-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
               className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300">
              <Github className="w-5 h-5 text-slate-700" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300">
              <Linkedin className="w-5 h-5 text-blue-600" />
            </a>
            <a href="#contact"
               className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300">
              <Download className="w-5 h-5 text-slate-700" />
            </a>
          </div>
        </div>

        <div className={`relative transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
          <div className="relative w-full max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl transform rotate-6 scale-105 opacity-20"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-1 shadow-2xl">
              <div className="bg-white rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-xl">
                  AM
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================================
// 2. Projects Component
// ===================================

const Projects: React.FC = () => {
  // Array of Project objects, typed using the interface
  const projects: Project[] = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform with payment integration and admin dashboard',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      demo: '#',
      github: '#',
    },
    {
      title: 'Project Management Tool',
      description: 'Collaborative project management app with real-time updates and team features',
      tech: ['Next.js', 'Express', 'PostgreSQL', 'Socket.io'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      demo: '#',
      github: '#',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for tracking social media metrics across multiple platforms',
      tech: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      demo: '#',
      github: '#',
    },
    {
      title: 'Healthcare Portal',
      description: 'Patient management system with appointment scheduling and medical records',
      tech: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      demo: '#',
      github: '#',
    },
    {
      title: 'Real Estate Platform',
      description: 'Property listing platform with advanced search and virtual tour features',
      tech: ['React', 'Express', 'MongoDB', 'Mapbox'],
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      demo: '#',
      github: '#',
    },
    {
      title: 'Learning Management System',
      description: 'Educational platform with video courses, quizzes, and progress tracking',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'AWS S3'],
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      demo: '#',
      github: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Showcasing my best work and successful client projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.demo}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================================
// 3. Services Component
// ===================================

const Services: React.FC = () => {
  // Array of Service objects, typed using the interface
  const services: Service[] = [
    {
      icon: Layout,
      title: 'Website Development',
      description: 'Custom websites built with modern technologies, optimized for performance and SEO',
      features: ['Responsive Design', 'Fast Loading', 'SEO Optimized', 'Cross-browser Compatible'],
    },
    {
      icon: Code2,
      title: 'MERN Stack Applications',
      description: 'Full-stack web applications using MongoDB, Express, React, and Node.js',
      features: ['Scalable Architecture', 'Real-time Features', 'Secure Authentication', 'API Integration'],
    },
    {
      icon: Database,
      title: 'API Development',
      description: 'RESTful and GraphQL APIs with robust security and comprehensive documentation',
      features: ['REST APIs', 'GraphQL', 'Authentication', 'Rate Limiting'],
    },
    {
      icon: Palette,
      title: 'Dashboard / Admin Panels',
      description: 'Intuitive admin interfaces with data visualization and management features',
      features: ['Data Analytics', 'User Management', 'Reports & Charts', 'Role-based Access'],
    },
    {
      icon: Wrench,
      title: 'UI/UX Modernization',
      description: 'Transform outdated interfaces into modern, user-friendly experiences',
      features: ['Modern Design', 'Better UX', 'Brand Consistency', 'Mobile First'],
    },
    {
      icon: Bug,
      title: 'Fixing Bugs & Optimization',
      description: 'Debug, fix issues, and optimize performance for existing applications',
      features: ['Bug Fixes', 'Performance Tuning', 'Code Refactoring', 'Security Updates'],
    },
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Services I Provide
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive web development solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                {/* Custom component render using service.icon */}
                <service.icon className="w-8 h-8 text-white" /> 
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-slate-700">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



// ===================================
// 4. Skills Component
// ===================================

const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      icon: Layout,
      title: 'Frontend',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js', level: 90 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'TypeScript', level: 85 },
      ],
    },
    {
      icon: Code2,
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 90 },
        { name: 'REST APIs', level: 95 },
        { name: 'GraphQL', level: 80 },
      ],
    },
    {
      icon: Database,
      title: 'Database',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Firebase', level: 80 },
        { name: 'Redis', level: 75 },
      ],
    },
    {
      icon: Wrench,
      title: 'Tools & Tech',
      skills: [
        { name: 'Git & GitHub', level: 95 },
        { name: 'Docker', level: 80 },
        { name: 'AWS', level: 75 },
        { name: 'CI/CD', level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Proficient in modern web technologies with a focus on building scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <category.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-6">{category.title}</h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                      <span className="text-sm font-medium text-blue-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===================================
// 5. Testimonials Component  ← AB YE NUMBER 5 HO GAYA
// ===================================

// // ===================================
// 5. Testimonials Component with Auto-Sliding Carousel
// ===================================

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Array of Testimonial objects
  const testimonials: Testimonial[] = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Alex delivered an outstanding e-commerce platform that exceeded our expectations. His attention to detail and technical expertise is remarkable. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager, Digital Solutions',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Working with Alex was a pleasure. He understood our requirements perfectly and delivered a robust project management tool. Great communication throughout!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, HealthCare Plus',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Alex transformed our healthcare portal into a modern, user-friendly platform. His professionalism and coding skills are top-notch. Will definitely work again!',
      rating: 5,
    },
    {
      name: 'David Thompson',
      role: 'CTO, FinanceHub',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Exceptional work on our financial dashboard. Alex delivered clean, maintainable code and met all deadlines. A true professional in every aspect!',
      rating: 5,
    },
    {
      name: 'Jessica Williams',
      role: 'Marketing Director, BrandCo',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Outstanding developer with great communication skills. The website he built for us increased our conversion rate by 40%. Highly professional!',
      rating: 5,
    },
    {
      name: 'Robert Martinez',
      role: 'Founder, StartupHub',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Alex is a true professional. He delivered our MVP ahead of schedule with exceptional quality. His expertise in the MERN stack is impressive!',
      rating: 5,
    },
    {
      name: 'Amanda Lee',
      role: 'CEO, EduTech Solutions',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Working with Alex was seamless. He understood our educational platform requirements and delivered a robust, scalable solution. Excellent work!',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'CTO, DataAnalytics Pro',
      image: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=200',
      text: 'Alex built our complex data visualization dashboard with precision. His attention to performance optimization and clean code is remarkable!',
      rating: 5,
    },
  ];

  // Auto-slide effect - har 3 seconds mein slide change
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 4 ? 0 : prevIndex + 1
      );
    }, 3000); // 3000ms = 3 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Manual navigation functions
  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 4 ? 0 : prevIndex + 1
    );
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 4 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="py-20 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Client Testimonials
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            What my clients say about working with me
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Testimonials Slider */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 25}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="min-w-[25%] px-3"
                >
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 relative h-full">
                    <Quote className="absolute top-4 right-4 w-10 h-10 text-blue-200" />

                    <div className="flex items-center gap-3 mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-4 border-white shadow-md"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
                        <p className="text-xs text-slate-600">{testimonial.role}</p>
                      </div>
                    </div>

                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    <p className="text-slate-700 leading-relaxed text-sm relative z-10">
                      "{testimonial.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
          >
            <ArrowRight className="w-6 h-6 text-slate-700 rotate-180" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
          >
            <ArrowRight className="w-6 h-6 text-slate-700" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(testimonials.length - 3)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index 
                  ? 'bg-blue-600 w-8' 
                  : 'bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio: React.FC = () => {
  return (
    <div className="font-sans">
      <Hero />
      <Services />
      <Projects />
         <Skills />   
      <Testimonials />
    </div>
  );
}

export default Portfolio;