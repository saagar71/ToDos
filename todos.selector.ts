import { ToDosReducer } from './todos.reducer';


// Selector to get the todos array
export const selectTodos = (state: ToDosReducer) => state.todos.todosArr;
