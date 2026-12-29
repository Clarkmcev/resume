import { motion } from "framer-motion";
import { rise, stagger } from "../animation/variants";
import useAnimateOnce from "../hooks/useAnimateOnce";
import RunnerGame from "../components/runner/RunnerGame";

const RESUME_URL = `${process.env.PUBLIC_URL}/ClarkMcEvoy_resume.pdf`;

function HomePage() {
  const initial = useAnimateOnce("home");

  return (
    <motion.section
      initial={initial}
      animate="visible"
      variants={stagger(0.08, 0.3)}
      className="flex flex-col md:flex-row md:items-center justify-between gap-10 min-h-[60vh]"
    >
      <div className="flex flex-col min-w-0">
        <motion.p variants={rise} className="text-third">
          Greetings passenger, my name is
        </motion.p>
        <motion.div
          variants={rise}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold text-fifth mt-2"
        >
          Clark McEvoy<span className="text-third">.</span>
        </motion.div>
        <motion.div
          variants={rise}
          className="text-4xl sm:text-6xl lg:text-7xl font-light text-third mt-2"
        >
          Full Stack Engineer
        </motion.div>
        <div className="paragraph max-w-xl">
          <motion.div variants={rise}>
            I build solid and scalable products with great user experiences.
          </motion.div>
          <motion.div variants={rise}>
            from Augsburg, Germany.
          </motion.div>
        </div>
        <motion.div variants={rise}>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button1 inline-block"
          >
            Resume
          </a>
        </motion.div>
      </div>
      <motion.div
        variants={rise}
        className="w-full max-w-sm md:w-64 lg:w-80 xl:w-96 shrink-0"
      >
        <RunnerGame />
      </motion.div>
    </motion.section>
  );
}

export default HomePage;
