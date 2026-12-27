import { CSSProperties } from "react";
import styles from "../styles/Home.module.css";
import Job, { Role } from "../models/Job";
import Collapsible from "./collapse";

const RoleDates = ({ role }: { role: Role }) => (
  <p className={styles.date}>
    ({role.start} - {role.end})
  </p>
);

const JobCard = ({ job }: { job: Job }) => {
  const { company, accent, roles, tasksLabel = "Tasks", tasks, details, tools } = job;
  const hasTimeline = roles.length > 1;

  return (
    <div className={styles.jobDesc} style={{ "--accent": accent } as CSSProperties} tabIndex={0}>
      <h1>{hasTimeline ? company : `${company} - ${roles[0].title}`}</h1>

      {hasTimeline ? (
        roles.map((role, i) => (
          <div key={role.title} className={styles.bulletGroup}>
            <div className={styles.bulletWrapper}>
              <div className={styles.bulletPoint} />
              {i < roles.length - 1 && <div className={styles.bulletLine} />}
            </div>
            <div className={styles.bulletContent}>
              <h2>{role.title}</h2>
              <RoleDates role={role} />
            </div>
          </div>
        ))
      ) : (
        <RoleDates role={roles[0]} />
      )}

      <h3>{tasksLabel}:</h3>
      <ul>
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>

      <Collapsible title="Job Details">
        {details.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Collapsible>

      <Collapsible title="Tools and Technologies">
        <ul>
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </Collapsible>
    </div>
  );
};

export default JobCard;
