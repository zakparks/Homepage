import styles from "../styles/Home.module.css";
import Link from "next/link";
import IconLink from "./IconLink";

const Navbar = () => {
  return (
    <div className={styles.navbar}>
        <div className={styles.navbarSection}>
          <Link href="/">Home</Link>
          <Link href="/about">About Me</Link>
        </div>

        <div className={styles.navbarSection}>
          <IconLink href="https://www.linkedin.com/in/zacharyparks/" label="LinkedIn" icon="linkedin" />
          <IconLink href="https://github.com/zakparks" label="GitHub" icon="github" />
          <IconLink href="https://www.instagram.com/speedofdark8" label="Instagram" icon="instagram" />
          <div className={styles.navbarDivider} />
          <span className={styles.navbarLabel}>Resume:</span>
          <IconLink href="/dl/resume-doc" label="Resume (Word document)" icon="word" />
          <IconLink href="/dl/resume-pdf" label="Resume (PDF)" icon="pdf" />
        </div>
    </div>
  );
};

export default Navbar;
