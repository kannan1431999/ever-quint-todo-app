import { useMemo } from "react";
import { useSelector } from "react-redux";

import { selectBoards } from "../redux/boards/selector";
import type { Board } from "../types/boards.types";
import useDebounce from "./useDebounce";

const useFilteredData = () => {
  const { taskBoards, searchText, statusValues, priorityValues, sortBy } =
    useSelector(selectBoards);

  const debouncedSearchText = useDebounce(searchText, 500);

  const filteredTasks = useMemo(() => {
    return taskBoards.filter((task: Board) => {
      const matchesSearch =
        task.title.toLowerCase().includes(debouncedSearchText.toLowerCase()) ||
        task.description
          .toLowerCase()
          .includes(debouncedSearchText.toLowerCase());

      const matchesStatus =
        statusValues.length === 0 || statusValues.includes(task.status);

      const matchesPriority =
        priorityValues.length === 0 || priorityValues.includes(task.priority);

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [taskBoards, debouncedSearchText, statusValues, priorityValues]);

  const sortedTask = useMemo(() => {
    const tasks = [...filteredTasks];

    switch (sortBy) {
      case "createdAt":
        return tasks.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

      case "updatedAt":
        return tasks.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );

      default:
        return tasks;
    }
  }, [filteredTasks, sortBy]);

  return { filteredTasks: sortedTask };
};

export default useFilteredData;
