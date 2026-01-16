import styles from "./WhyChoose.module.css";
import WhyCard from "./WhyCard";

const features = [
  {
    icon: "📚",
    title: "Structured Courses",
    description: "Well-organized courses designed by experts."
  },
  {
    icon: "🎯",
    title: "Mock Tests",
    description: "Real exam-like mock tests for better preparation."
  },
  {
    icon: "👨‍🏫",
    title: "Expert Mentors",
    description: "Learn from experienced and qualified mentors."
  },
  {
    icon: "📈",
    title: "Proven Results",
    description: "Thousands of successful students every year."
  }
];

function WhyChoose() {
  return (
    <section className={styles.why}>
      <h2>Why Choose IFAS?</h2>

      <div className={styles.cards}>
        {features.map((item, index) => (
          <WhyCard
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;
