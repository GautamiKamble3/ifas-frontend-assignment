import styles from "./Testimonials.module.css";

function TestimonialCard({ name, review }) {
  return (
    <div className={styles.card}>
      <p className={styles.review}>"{review}"</p>
      <h4 className={styles.name}>{name}</h4>
    </div>
  );
}

export default TestimonialCard;
