import styles from "./Mentors.module.css";
import MentorCard from "./MentorCard";

const mentorsData = [
  { name: "Dr. A. Sharma", role: "CSIR NET Mentor" },
  { name: "Prof. R. Verma", role: "GATE Expert" },
  { name: "Dr. S. Iyer", role: "IIT JAM Mentor" }
];

function Mentors() {
  return (
    <section className={styles.mentors}>
      <h2>Meet Our Mentors</h2>

      <div className={styles.grid}>
        {mentorsData.map((mentor, index) => (
          <MentorCard
            key={index}
            name={mentor.name}
            role={mentor.role}
          />
        ))}
      </div>
    </section>
  );
}

export default Mentors;
