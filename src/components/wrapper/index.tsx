import Sidebar from "../sidebar";
import styles from "./wrapper.module.scss";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.sidebar}>
        <Sidebar />
      </div>
      <div className={styles.bodyContent}>{children}</div>
    </div>
  );
};

export default Wrapper;
