import {configureStore} from '@reduxjs/toolkit' 
// configureStore redux toolkit ka ek function hai jo store create krta hai
// store ek aisi jagah hai jaha hum apne application ka sara state rakhte hai
import todoReducer from '../features/todo/todoSlice'


export const store = configureStore({
    reducer: todoReducer   //reducer se data flow hota hai store ke andar

});

// ek application always ek store hota hai (jise hum bolte hai single source of truth)