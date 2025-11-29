import { motion } from 'framer-motion';
import { Code, Rocket, Palette, Zap, Briefcase, Target, Lightbulb, Users } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { personalInfo, skills } from '../data/portfolioData';

const About = () => {
  const services = [
    {
      icon: Code,
      title: "Full Stack Development",
      description: "Building complete web applications from frontend to backend with modern technologies."
    },
    {
      icon: Rocket,
      title: "Performance Optimization",
      description: "Ensuring fast load times and smooth user experiences through optimized code."
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating beautiful, intuitive interfaces that users love to interact with."
    },
    {
      icon: Zap,
      title: "API Integration",
      description: "Seamlessly connecting applications with third-party services and databases."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const experience = [
    { years: "5+", label: "Years Experience", icon: Briefcase },
    { years: "50+", label: "Projects Completed", icon: Target },
    { years: "100%", label: "Client Satisfaction", icon: Users },
    { years: "10+", label: "Technologies", icon: Lightbulb }
  ];

  return (
    <PageTransition>
      <div className="bg-white">
        {/* Hero Section */}
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                About <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Me</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transforming ideas into innovative digital solutions with passion and precision
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">My Journey</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {personalInfo.about}
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    With a passion for creating seamless digital experiences, I specialize in transforming ideas into
                    reality through code. I'm constantly learning and adapting to new technologies to deliver the best
                    solutions for every project.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Whether it's building robust backend systems or crafting beautiful user interfaces, I bring creativity
                    and technical excellence to every challenge. I believe in writing clean, maintainable code and delivering
                    solutions that exceed expectations.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="grid grid-cols-2 gap-4 h-full">
                  {experience.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      whileHover={{ y: -10 }}
                      className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center text-center"
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-3"
                      >
                        <item.icon className="text-white" size={24} />
                      </motion.div>
                      <p className="text-3xl font-bold text-blue-600 mb-1">{item.years}</p>
                      <p className="text-sm text-gray-600 font-semibold">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Technical <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Skills</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Proficiency in modern technologies and tools
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-gray-900">{skill.name}</span>
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What I <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Offer</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive web development services tailored to your needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow border border-blue-100 hover:border-blue-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-6"
                  >
                    <service.icon className="text-white" size={32} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Approach Section */}
        <div className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                My Development Approach
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { step: "01", title: "Understand", desc: "Deep dive into requirements and user needs" },
                  { step: "02", title: "Design", desc: "Create intuitive and modern solutions" },
                  { step: "03", title: "Deliver", desc: "Build and deploy with quality assurance" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="text-white text-center"
                  >
                    <div className="text-5xl font-bold mb-3 opacity-30">{item.step}</div>
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-blue-100">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
