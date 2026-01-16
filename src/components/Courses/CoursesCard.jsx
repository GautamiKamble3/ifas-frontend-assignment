import styles from "./Courses.module.css";

function CourseCard({ title, tag }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>📘</div>
      <h4>{title}</h4>
      <span className={styles.tag}>{tag}</span>
    </div>
  );
}

export default CourseCard;
