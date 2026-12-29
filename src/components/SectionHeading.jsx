import { motion } from "framer-motion";
import { rise } from "../animation/variants";
import useAnimateOnce from "../hooks/useAnimateOnce";

// The section number is highlighted and jingles each time the section opens,
// matching its number in the navbar
function SectionHeading({ number, children }) {
  const initial = useAnimateOnce(`heading/${number}`);

  return (
    <motion.h1 initial={initial} animate="visible" variants={rise}>
      <span className="number number-active jingle mr-4">{number}.</span>
      {children}
    </motion.h1>
  );
}

export default SectionHeading;
