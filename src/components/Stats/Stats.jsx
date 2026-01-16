import styles from "./Stats.module.css";

const statsData = [
  { number: "500+", label: "Courses" },
  { number: "1M+", label: "Learners" },
  { number: "10K+", label: "Hours of Content" },
  { number: "95%", label: "Success Rate" }
];

function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {statsData.map((item, index) => (
          <div key={index} className={styles.statBox}>
            <h3>{item.number}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
