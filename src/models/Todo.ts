export interface ITodo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

export class Todo implements ITodo {
  public id: number;
  public title: string;
  public description: string;
  public completed: boolean;
  public createdAt: Date;

  constructor(
    title: string,
    description: string = '',
    completed: boolean = false,
    id: number = -1,
    createdAt: Date = new Date(),
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = createdAt;
  }
}
