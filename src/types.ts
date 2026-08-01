export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
  category: string;
}

export type FilterStatus = 'all' | 'active' | 'completed';
export type FilterPriority = 'all' | 'low' | 'medium' | 'high';

export interface FilterState {
  status: FilterStatus;
  priority: FilterPriority;
}