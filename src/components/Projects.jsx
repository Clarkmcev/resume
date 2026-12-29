import { motion } from "framer-motion";
import { stagger } from "../animation/variants";
import projects from "../data/projects";
import useAnimateOnce from "../hooks/useAnimateOnce";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

function Projects() {
  const initial = useAnimateOnce("projects");

  return (
    <section className="content">
      <SectionHeading number="04">My projects</SectionHeading>
      <motion.div
        initial={initial}
        animate="visible"
        variants={stagger(0.08, 0.15)}
        className="projects"
      >
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;
