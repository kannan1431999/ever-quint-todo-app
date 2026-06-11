import { useState } from "react";
import styles from "./sidebar.module.scss";
const Sidebar = () => {
  const [activeBoard] = useState<string>("boards");
  return (
    <>
      <div className={styles.sidebar}>
        <div>Team Workflow Board</div>
        <div>
          <div className={`${activeBoard === "boards" && styles.active}`}>
            Boards
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
