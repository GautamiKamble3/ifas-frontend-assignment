import styles from "./Blogs.module.css";

function BlogCard({ title, date }) {
  return (
    <div className={styles.card}>
      <div className={styles.image}>📰</div>
      <h4>{title}</h4>
      <p className={styles.date}>{date}</p>
    </div>
  );
}

export default BlogCard;
