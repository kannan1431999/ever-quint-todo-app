import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import BoardColumn from "./boardColumn";
import styles from "./taskBoards.module.scss";
import type { Board, BoardStatus } from "../../types/boards.types";
import { selectBoards } from "../../redux/boards/selector";
import { useDispatch, useSelector } from "react-redux";
import { setBoards } from "../../redux/boards/slice";
import useFilteredData from "../../hook/useFilteredData";

const TaskBoards = () => {
  const { taskBoards } = useSelector(selectBoards);
  const dispatch = useDispatch();

  const { filteredTasks } = useFilteredData();
  const todoTasks = filteredTasks.filter(
    (task: Board) => task.status === "todo"
  );

  console.log("taskBoardstaskBoards", filteredTasks);

  const inProgressTasks = filteredTasks.filter(
    (task: Board) => task.status === "inprogress"
  );

  const doneTasks = filteredTasks.filter(
    (task: Board) => task.status === "done"
  );

  const onDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    console.log("destination", destination);

    const updatedTasks = taskBoards.map((task: Board) => {
      if (task.id === Number(draggableId)) {
        return {
          ...task,
          status: destination.droppableId as BoardStatus,
          updatedAt: new Date() as Date,
        };
      }

      return task;
    });
    dispatch(setBoards({ taskBoards: updatedTasks }));
  };

  console.log("TaskBoards rendered", taskBoards);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className={styles.board}>
        <BoardColumn title="Todo" id="todo" tasks={todoTasks} />

        <BoardColumn
          title="In Progress"
          id="inprogress"
          tasks={inProgressTasks}
        />

        <BoardColumn title="Done" id="done" tasks={doneTasks} />
      </div>
    </DragDropContext>
  );
};

export default TaskBoards;
