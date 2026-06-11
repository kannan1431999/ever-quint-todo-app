import { createSlice } from "@reduxjs/toolkit";
import { mergeAllowedKeys } from "../../utils/redux";
import type { BoardState } from "../../types/boards.types";
import {
  loadFromLocalStorage,
  saveToLocalStorage,
} from "../../utils/localStorage";

const key = "boards";

const tempBoard = [
  {
    id: 1,
    title: "Implement Login Page",
    description: "Create login form with email and password validation.",
    status: "todo",
    priority: "high",
    assignee: "Kannan",
    tags: ["React", "TypeScript"],
    createdAt: "2026-06-09T09:00:00Z",
    updatedAt: "2026-06-09T09:00:00Z",
  },
  {
    id: 2,
    title: "Setup Redux Store",
    description: "Configure Redux Toolkit store and slices.",
    status: "inprogress",
    priority: "high",
    assignee: "John",
    tags: ["Redux", "TypeScript"],
    createdAt: "2026-06-08T10:30:00Z",
    updatedAt: "2026-06-09T08:15:00Z",
  },
  {
    id: 3,
    title: "Design Dashboard Layout",
    description: "Create sidebar and header layout components.",
    status: "done",
    priority: "medium",
    assignee: "Alice",
    tags: ["SCSS", "UI"],
    createdAt: "2026-06-07T11:00:00Z",
    updatedAt: "2026-06-08T14:20:00Z",
  },
  {
    id: 4,
    title: "Add Search Functionality",
    description: "Implement search filter for tasks.",
    status: "todo",
    priority: "medium",
    assignee: "David",
    tags: ["React", "Search"],
    createdAt: "2026-06-09T08:00:00Z",
    updatedAt: "2026-06-09T08:00:00Z",
  },
  {
    id: 5,
    title: "Create Modal Component",
    description: "Develop reusable modal component.",
    status: "inprogress",
    priority: "low",
    assignee: "Emma",
    tags: ["Component", "SCSS"],
    createdAt: "2026-06-08T09:45:00Z",
    updatedAt: "2026-06-09T07:50:00Z",
  },
  {
    id: 6,
    title: "Implement Task Creation",
    description: "Allow users to add new tasks to the board.",
    status: "todo",
    priority: "high",
    assignee: "Sophia",
    tags: ["CRUD", "Redux"],
    createdAt: "2026-06-09T09:10:00Z",
    updatedAt: "2026-06-09T09:10:00Z",
  },
  {
    id: 7,
    title: "Add Drag and Drop",
    description: "Enable drag-and-drop between columns.",
    status: "inprogress",
    priority: "high",
    assignee: "Michael",
    tags: ["DndKit", "UI"],
    createdAt: "2026-06-06T13:20:00Z",
    updatedAt: "2026-06-09T08:30:00Z",
  },
  {
    id: 8,
    title: "Implement Local Storage",
    description: "Persist board state in local storage.",
    status: "done",
    priority: "medium",
    assignee: "Olivia",
    tags: ["Redux", "Storage"],
    createdAt: "2026-06-05T15:00:00Z",
    updatedAt: "2026-06-07T17:00:00Z",
  },
  {
    id: 9,
    title: "Create User Profile Page",
    description: "Build profile page with editable information.",
    status: "todo",
    priority: "low",
    assignee: "William",
    tags: ["React", "Forms"],
    createdAt: "2026-06-09T09:05:00Z",
    updatedAt: "2026-06-09T09:05:00Z",
  },
  {
    id: 10,
    title: "Add Dark Mode Support",
    description: "Implement light and dark theme switching.",
    status: "done",
    priority: "medium",
    assignee: "Charlotte",
    tags: ["Theme", "SCSS"],
    createdAt: "2026-06-04T16:30:00Z",
    updatedAt: "2026-06-06T12:00:00Z",
  },
];

const getInitialState = () => {
  const storedData = loadFromLocalStorage(key);
  return {
    searchText: storedData?.searchText ? storedData?.searchText : "",
    taskBoards: storedData?.taskBoards
      ? storedData?.taskBoards
      : tempBoard || [],
    statusValues: storedData?.statusValues ? storedData?.statusValues : [],
    priorityValues: storedData?.priorityValues
      ? storedData?.priorityValues
      : "",
    sortBy: storedData?.sortBy ? storedData?.sortBy : "createdAt",
  };
};

const initialState: BoardState = getInitialState();

const boardsSlice = createSlice({
  name: "boards",
  initialState,
  reducers: {
    setBoards: (state, action) => {
      mergeAllowedKeys(state, action.payload);
      saveToLocalStorage(key, {
        taskBoards: state.taskBoards,
        searchText: state.searchText,
        statusValues: state.statusValues,
        priorityValues: state.priorityValues,
        sortBy: state.sortBy,
      });
    },
  },
});

export const { setBoards } = boardsSlice.actions;

export default boardsSlice.reducer;
