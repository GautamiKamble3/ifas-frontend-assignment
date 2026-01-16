import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>IFAS</div>

      <nav className={styles.nav}>
        <a href="#">Home</a>
        <a href="#">Courses</a>
        <a href="#">Mentors</a>
        <a href="#">Contact</a>
      </nav>

      <button className={styles.button}>Login</button>
    </header>
  );
}

export default Header;
