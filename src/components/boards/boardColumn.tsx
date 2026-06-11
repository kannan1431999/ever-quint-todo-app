import { Droppable } from "@hello-pangea/dnd";

import TaskCard from "./taskCard.tsx";

import styles from "./boardColumn.module.scss";
import type { Board } from "../../types/boards.types";

type Props = {
  title: string;
  tasks: Board[];
  id: string;
};

const BoardColumn = ({ title, tasks, id }: Props) => {
  return (
    <div className={`${styles.column} ${styles[id]}`}>
      <h2 className={styles.colTitle}>{title}</h2>

      <Droppable droppableId={id}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={styles.taskList}
          >
            {tasks.length === 0 && (
              <div className={styles.emptyMessage}>No tasks yet</div>
            )}
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default BoardColumn;
