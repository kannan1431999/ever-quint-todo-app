import { Draggable } from "@hello-pangea/dnd";

import styles from "./taskCard.module.scss";
import type { Board } from "../../types/boards.types";
import { getRelativeTime } from "../../utils";
import Avatar from "../../global/avatar";
import { useState } from "react";
import Modal from "../../global/modal";
import EditTaskForm from "../editTaskForm";

type Props = {
  task: Board;
  index: number;
};

const TaskCard = ({ task, index }: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<Board | null>(null);
  return (
    <>
      <Modal
        isOpen={isOpen}
        title="Create Task"
        onClose={() => setIsOpen(false)}
      >
        <EditTaskForm onClose={() => setIsOpen(false)} task={selectedTask} />
      </Modal>
      <Draggable draggableId={String(task.id)} index={index}>
        {(provided) => (
          <div
            className={styles.card}
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedTask(task);
              setIsOpen(true);
              console.log("Task clicked", task);
            }}
          >
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <div>
              Priority: <span className={styles.priority}>{task.priority}</span>
            </div>

            <div className={styles.assignee}>
              <div>Assignee:</div>
              <Avatar name={task.assignee} />

              <span>{task.assignee}</span>
            </div>
            <div className={styles.tags}>
              {task.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className={styles.timestamp}>
              Updated {getRelativeTime(task.updatedAt.toString())}
            </div>
          </div>
        )}
      </Draggable>
    </>
  );
};

export default TaskCard;
