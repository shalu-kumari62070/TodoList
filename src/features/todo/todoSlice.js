import {createSlice, nanoid} from '@reduxjs/toolkit';   

// nanoid se runique id generate krta hai
// features ko slice bolte hai 
// slice create karne ke liye 3 chiz ki requirement hoti hai
// 1. name  2. initial state  3. reducers

const initialState = {
    todos: [ {id: 1, text: "Your first task goes here…"} ]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo:  (state, action) =>{
            const todo = {
                id: nanoid(),
                text: action.payload  // action.payload mein wo text aayega jo hum dispatch krte waqt bhejte hain
                // payload is a default property of action object
            }
            state.todos.push(todo)  // mutating the state is allowed in redux toolkit
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload)
        },
        updateTodo: (state, action) => {
            const {id, text} = action.payload
            const todo = state.todos.find(todo => todo.id === id)
        }
    }
})

export const {addTodo, removeTodo, updateTodo} = todoSlice.actions

export default todoSlice.reducer