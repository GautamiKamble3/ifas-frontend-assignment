import styles from "./Courses.module.css";
import CourseCard from "./CoursesCard";

const coursesData = [
  { title: "CSIR NET", tag: "Popular" },
  { title: "GATE", tag: "Trending" },
  { title: "IIT JAM", tag: "New" },
  { title: "SET Exam", tag: "Featured" },
  { title: "PSC Exam", tag: "Popular" },
  { title: "Research Guidance", tag: "Exclusive" }
];

function Courses() {
  return (
    <section className={styles.courses}>
      <h2>Featured Courses</h2>

      <div className={styles.grid}>
        {coursesData.map((course, index) => (
          <CourseCard
            key={index}
            title={course.title}
            tag={course.tag}
          />
        ))}
      </div>
    </section>
  );
}

export default Courses;
