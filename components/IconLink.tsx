import styles from "../styles/IconLink.module.css";
import icons, { IconName } from "./icons";

interface IconLinkProps {
  href: string;
  label: string;
  icon: IconName;
  size?: number;
}

const IconLink: React.FC<IconLinkProps> = ({ href, label, icon, size = 20 }) => {
  const Icon = icons[icon];

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.iconLink}>
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <Icon />
      </svg>
    </a>
  );
};

export default IconLink;
