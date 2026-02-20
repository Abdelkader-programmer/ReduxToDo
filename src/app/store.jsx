import { configureStore } from '@reduxjs/toolkit'
import listReducer from '../features/toDoList/listSlice'

// load from localStorage
const loadState = () => {
    try {
        const serializedState = localStorage.getItem("todos");
        if (serializedState === null) return undefined;
        return { List: JSON.parse(serializedState) };
    } catch (error) {
        console.error("Failed to load todos:", error);
        return undefined;
    }
};


// save to localStorage
const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state.List);
        localStorage.setItem("todos", serializedState);
    } catch (error) {
        console.error("Failed to load todos:", error);
    }
};

const store = configureStore({
    reducer: {
        List : listReducer ,
    },
    preloadedState: loadState()
});

store.subscribe(() => {
    saveState(store.getState());
});

export default store;