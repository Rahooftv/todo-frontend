export type TodoStatus =
  | "Pending"
  | "In-Progress"
  | "Completed";

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  status: TodoStatus;
}