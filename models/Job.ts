export interface Role {
  title: string;
  start: string;
  end: string;
}

export default interface Job {
  company: string;
  /** Highlight color for the card's border and heading */
  accent: string;
  /** Most recent first. More than one role renders as a timeline */
  roles: Role[];
  /** Heading above the task list, defaults to "Tasks" */
  tasksLabel?: string;
  tasks: string[];
  /** One entry per paragraph */
  details: string[];
  tools: string[];
}
