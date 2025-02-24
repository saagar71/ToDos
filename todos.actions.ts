import { createAction } from '@reduxjs/toolkit';
import { ToDo } from './todos.reducer';

export const ToDoActions = {
    ADD_TODO: createAction<ToDo>('ADD_TODO'),/* Here payload is of type ToDo 
inteface defined in reducer file  */
    REMOVE_TODO: createAction<string>('REMOVE_TODO'), // Pass `id` as a string
};
