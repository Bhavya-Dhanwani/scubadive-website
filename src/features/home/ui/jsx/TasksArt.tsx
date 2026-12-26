import css from '../css/TasksArt.module.css';

const tasks = [['Renaming 48 photos', 0.82], ['Sorting the mail', 0.55], ['Drafting a post', 0.28]] as const;

export function TasksArt() {
  return (
    <ul className={css.tasks}>
      {tasks.map(([name, done]) => <li key={name}>{name}<i style={{ '--done': done } as React.CSSProperties} /></li>)}
    </ul>
  );
}
