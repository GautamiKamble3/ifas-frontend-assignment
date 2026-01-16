import styles from "./Blogs.module.css";
import BlogCard from "./BlogCard";

const blogsData = [
  {
    title: "How to Prepare for CSIR NET 2026",
    date: "Jan 10, 2026"
  },
  {
    title: "Top Mistakes Students Make in GATE",
    date: "Jan 05, 2026"
  },
  {
    title: "Effective Study Plan for IIT JAM",
    date: "Dec 28, 2025"
  }
];

function Blogs() {
  return (
    <section className={styles.blogs}>
      <h2>Latest News & Blogs</h2>

      <div className={styles.grid}>
        {blogsData.map((blog, index) => (
          <BlogCard
            key={index}
            title={blog.title}
            date={blog.date}
          />
        ))}
      </div>
    </section>
  );
}

export default Blogs;
