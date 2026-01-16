import styles from "./Mentors.module.css";

function MentorCard({ name, role }) {
  return (
    <div className={styles.card}>
      <div className={styles.avatar}>👤</div>
      <h4>{name}</h4>
      <p>{role}</p>
    </div>
  );
}

export default MentorCard;
