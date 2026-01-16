import Outline from "../../outline/Outline";
import styles from "./Dots.module.scss";

//外から入れたいものをいくつか考えてみる

export default function Dots() {
  return (
    <Outline>
      <div className={styles.container}>
        <div className={`${styles.dot} ${styles.delay0}`} />
        <div className={`${styles.dot} ${styles.delay100}`} />
        <div className={`${styles.dot} ${styles.delay100}`} />
        <div className={`${styles.dot} ${styles.delay0}`} />
      </div>
    </Outline>
  );
}
