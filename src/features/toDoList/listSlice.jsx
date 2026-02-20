import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from 'uuid';

const initialState = {
    toDoes : [] ,
};

export const listSlice = createSlice({
    name : "List",
    initialState : initialState,
    reducers: {
    toDoLists: (state, action) => {
    const added = {
        id: uuidv4(),
        text: action.payload,
        isCompleted: false,
    }
    state.toDoes.push(added)
    },
    toDeleteLists: (currentState , action)=>{
            currentState.toDoes = currentState.toDoes.filter(todo => todo.id !== action.payload)
    },
    completedList: (currentState , action)=>{
        const completed = currentState.toDoes.find((e)=> e.id === action.payload);
        if(completed){
            completed.isCompleted = !completed.isCompleted
        }
    }
    },
});

export const {toDoLists , toDeleteLists , completedList} = listSlice.actions;

export default listSlice.reducer;