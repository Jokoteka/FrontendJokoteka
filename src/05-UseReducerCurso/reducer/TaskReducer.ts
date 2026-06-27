import React, { act } from 'react'

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskState {
    todos: Todo[],
    length: number,
    completed: number,
    pending: number
}

export type TaskAction =
    { type: 'ADD_TODO', payload: string } |
    { type: 'REMOVE_TODO', payload: number } |
    { type: 'TOGGLE_TODO', payload: number }

export const getTasksInitialState = (): TaskState => {

    const localStorageState = localStorage.getItem('task_state');
    if (!localStorageState) {
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending: 0
        }
    }

    return JSON.parse(localStorageState);

}
const TaskReducer = (state: TaskState, action: TaskAction): TaskState => {

    switch (action.type) {
        case 'ADD_TODO': {

            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload,
                completed: false
            }
            const newTodos = [...state.todos, newTodo]
            return {
                ...state,
                length: newTodos.length,
                todos: newTodos,
                pending: state.pending + 1
            };
        }


        case 'REMOVE_TODO': {
            const updateTodos = state.todos.filter((todo) => todo.id != action.payload);
            const completedTodos = updateTodos.filter((todo) => todo.completed)
            return {
                ...state,
                length: updateTodos.length,
                completed: completedTodos.length,
                pending: updateTodos.length - completedTodos.length,
                todos: updateTodos
            }

        }

        case 'TOGGLE_TODO':
            {
                const updateTodos = state.todos.map(todo => {
                    if (todo.id === action.payload) {
                        return { ...todo, completed: !todo.completed }
                    }

                    return todo;
                });
                const completedTodos = updateTodos.filter((todo) => todo.completed)
                return {
                    ...state,
                    completed: completedTodos.length,
                    pending: state.todos.length - completedTodos.length,
                    todos: updateTodos
                };
            }
        default: return state;
    }
    return state;
}

export default TaskReducer
