import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  todos: [],  
};


const todosSlice = createSlice({
  name: 'todos',  
  initialState,   
  reducers: {
  
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now(),          
        text: action.payload,     
        completed: false,
      };
      state.todos.push(newTodo);  
    },

   
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },


    toggleTodo: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

// Actions export kiye
export const { addTodo, deleteTodo, toggleTodo } = todosSlice.actions;

// Reducer export kiya
export default todosSlice.reducer;