import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>
          Achieve Success <br />
          with India’s No.1 <br />
          Online Exam Institute
        </h1>

        <p>
          Learn from expert mentors with structured courses, mock tests,
          and complete guidance for your exam success.
        </p>

        <button className={styles.button}>Get Started</button>
      </div>

      <div className={styles.image}>
        {/* Image placeholder */}
        <div className={styles.imageBox}>Hero Image</div>
      </div>
    </section>
  );
}

export default Hero;
