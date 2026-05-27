import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project, index, compact = false }) => {
  const projectImage = project.image || project.previewFrame || project.frames?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className={`glass rounded-2xl overflow-hidden border border-blue-500/20 
                  hover:border-blue-500/40 transition-all duration-300 group
                  ${compact ? '' : 'lg:col-span-1'}`}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <img
          src={projectImage}
          alt={project.title}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Tech Stack Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {project.tech.slice(0, 3).map((tech) => (
            <span key={tech} className="px-3 py-1 text-xs rounded-full glass text-blue-300 border border-blue-500/30">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          {project.icon}
          <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
        </div>
        
        <p className="text-gray-400 mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Full Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span key={tech} className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <a 
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
                       glass hover:bg-blue-500/20 transition-all duration-300 border border-blue-500/30
                       group/btn"
          >
            <FaGithub className="group-hover/btn:scale-110 transition-transform" />
            Code
          </a>
          
          {project.live && (
            <a 
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg 
                         bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 
                         transition-all duration-300 shadow-glow"
            >
              <FaExternalLinkAlt className="group-hover:translate-x-1 transition-transform" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
