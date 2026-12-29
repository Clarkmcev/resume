import { motion } from "framer-motion";
import { easeOut } from "../animation/variants";
import { socials } from "../data/socials";

function SideBar() {
  return (
    <div className="flex flex-col items-center h-full pt-16 pb-6 text-third">
      <div className="flex flex-col items-center space-y-6">
        {socials.map(({ label, href, Icon }, i) => (
          <motion.a
            key={label}
            href={href}
            aria-label={label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.06, duration: 0.5, ease: easeOut }}
            className="group relative flex rounded-md pointer-events-auto outline-none focus-visible:ring-2 focus-visible:ring-third"
          >
            <Icon size="26px" className="link" />
            {/* aria-hidden: the link's aria-label already announces the name */}
            <span
              aria-hidden="true"
              className="sidebar-tooltip whitespace-nowrap rounded-md border border-third/30 bg-second px-2.5 py-1 text-sm text-fifth shadow-lg"
            >
              {label}
            </span>
          </motion.a>
        ))}
      </div>
      <motion.div
        className="w-px flex-1 mt-6 bg-gradient-to-b from-third/30 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ originY: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: easeOut }}
      />
    </div>
  );
}

export default SideBar;
