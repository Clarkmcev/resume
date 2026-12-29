import { motion } from "framer-motion";
import { rise, stagger } from "../animation/variants";
import useAnimateOnce from "../hooks/useAnimateOnce";
import SectionHeading from "./SectionHeading";

function Contact() {
  const initial = useAnimateOnce("contact");

  return (
    <section className="content">
      <SectionHeading number="05">Contact</SectionHeading>
      <motion.div
        initial={initial}
        animate="visible"
        variants={stagger(0.08, 0.15)}
      >
        <motion.p variants={rise} className="paragraph max-w-2xl">
          Want to know more? Don't hesitate to reach out.
        </motion.p>
        <motion.div variants={rise}>
          <a
            href="mailto:mcevoyclark@gmail.com"
            className="button1 inline-block"
          >
            Contact me
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Contact;
