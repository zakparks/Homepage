import { ReactNode, useId, useState } from "react";
import Image from "next/image";
import styles from "../styles/collapse.module.css";

interface IProps {
  open?: boolean;
  children: ReactNode;
  title: string;
}

const Collapsible: React.FC<IProps> = ({ open = false, children, title }) => {
  const [isOpen, setIsOpen] = useState(open);
  const contentId = useId();

  return (
    <div className={styles.collapseContainer}>
      <h3 className={styles.collapseTitle}>
        <button type="button" aria-expanded={isOpen} aria-controls={contentId} onClick={() => setIsOpen((prev) => !prev)}>
          {title}
          <Image src="/chevronDown.png" alt="" width={24} height={24} className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`} />
        </button>
      </h3>

      {/* Content stays mounted so that both opening and closing can be animated with CSS */}
      <div id={contentId} className={`${styles.collapseContent} ${isOpen ? styles.collapseContentOpen : ""}`}>
        <div className={styles.collapseInner}>{children}</div>
      </div>
    </div>
  );
};

export default Collapsible;
