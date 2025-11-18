// naming convention of reducers in redux toolkit is slice

import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{ id: 1, text: "Hello world" }],
    editingTodoId: null,
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            // todo here is an object as we know that todos array consist of objects.
            const todo = {
                id: nanoid(),
                text: action.payload   // dispatch sends the value feeded in addTodo to the addTodo reducer, stored in action object. Here we have mentioned that text will store the value of action.payload, so dispatch from AddTodo component stores it here
            }
            state.todos.push(todo)
        },   // state is the current state. Like initially state stores the value of initialState. action provides values like id and all.
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id != action.payload)
        },
        startEditingTodo: (state, action) => {
            state.editingTodoId = action.payload;
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload;
            const target = state.todos.find((todo) => todo.id === id)
            if (target) target.text = text
            state.editingTodoId = null;
        },
    }
})

// we are exporting individual functionalities/reducers as they will be used in components
export const { addTodo, removeTodo, startEditingTodo, updateTodo } = todoSlice.actions

// we need to export all reducers as the store updates its value only with the reducers registered with it

export default todoSlice.reducer