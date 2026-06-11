import { createSelector } from "@reduxjs/toolkit";

export const selectBoards = createSelector(
  [(state) => state.boards],
  (boards) => boards
);
