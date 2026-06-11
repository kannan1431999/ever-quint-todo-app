export type BoardStatus =
  | 'todo'
  | 'inprogress'
  | 'done';

export type Priority =
  | 'low'
  | 'medium'
  | 'high';

export type Board = {
  id: number;
  title: string;
  description: string;
  status: BoardStatus;
  priority: Priority;
  assignee: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
};

export type BoardState = {
  searchText: string;
  taskBoards: Board[];
  statusValues: string[];
  priorityValues: string;
  sortBy: string;
};

export type Option = {
  label: string;
  value: string;
};