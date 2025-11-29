// import { motion } from 'framer-motion';
// import { ExternalLink, Github } from 'lucide-react';
// import PageTransition from '../components/PageTransition';
// import { projects } from '../data/portfolioData';

// const Projects = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15
//       }
//     }
//   };

//   const cardVariants = {
//     hidden: { y: 50, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: { duration: 0.5 }
//     }
//   };

//   return (
//     <PageTransition>
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-24 pb-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-16"
//           >
//             <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
//               My <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Projects</span>
//             </h1>
//             <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-6"></div>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Explore my latest work showcasing modern web development with React, Node.js, and more
//             </p>
//           </motion.div>

//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
//           >
//             {projects.map((project) => (
//               <motion.div
//                 key={project.id}
//                 variants={cardVariants}
//                 whileHover={{ y: -10, scale: 1.02 }}
//                 className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
//               >
//                 <div className="h-48 bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center p-8">
//                   <motion.div
//                     whileHover={{ scale: 1.1, rotate: 5 }}
//                     className="text-white text-6xl font-bold opacity-20"
//                   >
//                     {project.id}
//                   </motion.div>
//                 </div>

//                 <div className="p-6">
//                   <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
//                   <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

//                   <div className="mb-4">
//                     <div className="flex flex-wrap gap-2">
//                       {project.techStack.map((tech, index) => (
//                         <span
//                           key={index}
//                           className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="flex gap-4 pt-4 border-t border-gray-200">
//                     <motion.a
//                       href={project.liveLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
//                     >
//                       <ExternalLink size={18} />
//                       Live Demo
//                     </motion.a>
//                     <motion.a
//                       href={project.githubLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
//                     >
//                       <Github size={18} />
//                       Code
//                     </motion.a>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </div>
//     </PageTransition>
//   );
// };

// export default Projects;

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { projects } from '../data/portfolioData';

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              My <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Projects</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore my latest work showcasing modern web development with React, Node.js, and more
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
              >
                {/* Image Section with Real Photos */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-500">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  {/* Gradient Overlay on Hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end justify-center p-6 gap-3"
                  >
                    <motion.a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg font-semibold shadow-lg"
                    >
                      <Github size={18} />
                      Code
                    </motion.a>
                  </motion.div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;