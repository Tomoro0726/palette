import styles from "./Outline.module.scss";

type Props = {
  children: React.ReactNode;
};

export default function Outline({ children }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.inner}>{children}</div>
    </div>
  );
}
