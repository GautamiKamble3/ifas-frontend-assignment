import styles from "./Testimonials.module.css";
import TestimonialCard from "./TestimonialCard";

const testimonialsData = [
  {
    name: "Ankit Sharma",
    review: "IFAS helped me crack CSIR NET in my first attempt."
  },
  {
    name: "Priya Verma",
    review: "The mentors and mock tests are extremely helpful."
  },
  {
    name: "Rahul Patil",
    review: "Well-structured courses and great guidance."
  }
];

function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <h2>What Our Students Say</h2>

      <div className={styles.grid}>
        {testimonialsData.map((item, index) => (
          <TestimonialCard
            key={index}
            name={item.name}
            review={item.review}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
