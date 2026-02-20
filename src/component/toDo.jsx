import '../App.css';
import Typography from '@mui/material/Typography';
import ChecklistRtlIcon from '@mui/icons-material/ChecklistRtl';
import CheckIcon from '@mui/icons-material/Check';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import Button from '@mui/material/Button';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import {toDoLists , toDeleteLists , completedList} from '../features/toDoList/listSlice'

const theme = createTheme({
    palette: {
        primary: {
        main: "#000000",
        },
    },
});

export default function ToDoList(){

    const toDoesState = useSelector((state)=>{
        return state.List.toDoes ;
    });

    const dispatch = useDispatch();

    // add
    function handleAddList(){
        if(!list.trim()) return
        dispatch(toDoLists(list))
        setList("")
    }

    // delete
    function handleDeleteList(id){
        dispatch(toDeleteLists(id))
    }

    // complete
    function handleIsCompleted(id){
        dispatch(completedList(id))
    }

    const [list , setList] = useState("");

    return(
        <>
        <section className='w-full h-screen'>
            <div className='w-full grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1'>
                <div></div>
                <div className='w-full h-screen flex flex-col items-center justify-center'>
                    {/* head */}
                    <div className='w-full bg-white p-3 rounded-t-2xl'>
                        <div className='mt-4'>
                            <Typography variant="h4" gutterBottom className='text-center'>
                                To-Do List <ChecklistRtlIcon sx={{width: '50px' , height: '50px'}} />
                            </Typography>
                        </div>
                    </div>
                    {/* body */}
                    <div className='w-full border-4 border-white p-2'>
                    {
                    toDoesState.map(todo => (
                        <div key={todo.id} className='w-full bg-white p-2 mt-3 rounded-2xl grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-3'>
                        
                        <div className='w-full flex gap-2 justify-center'>
                            <button onClick={()=> handleIsCompleted(todo.id)} style={{}} className='cursor-pointer'>
                            <CheckIcon sx={{ width: 35, height: 35 , transition : '0.25s' , backgroundColor: todo.isCompleted ? "green" : "black"}} className='p-1 text-white bg-black rounded-full'/>
                            </button>

                            <button onClick={()=> handleDeleteList(todo.id)} className='cursor-pointer'>
                            <DeleteForeverIcon sx={{ width: 35, height: 35 , transition : '0.25s' }} className='p-1 text-white bg-black rounded-full hover:bg-red-600 hover:text-black'/>
                            </button>
                        </div>

                        <div className='col-span-2'>
                            <Typography variant="h5" className='text-center font-bold' style={{textDecoration : todo.isCompleted ? "line-through" : "none"}}>
                            {todo.text}
                            </Typography>
                        </div>

                        </div>
                    ))
                    }
                    </div>
                    {/* btn */}
                    <div className='w-full bg-white p-3 rounded-b-2xl'>
                        <div className='w-full bg-white p-2 rounded-2xl grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-3'>
                            <div className='w-full lg:col-span-1 md:col-span-1  sm:col-span-1 text-center flex items-center'>
                                <ThemeProvider theme={theme}>
                                    <Button variant="outlined" onClick={handleAddList} color='primary' className='w-full' sx={{padding: '12px' , fontSize: 'large'}}>ADD</Button>
                                </ThemeProvider>
                            </div>
                            <div className='w-full lg:col-span-2 md:col-span-2 sm:col-span-2 p-1'>
                                <ThemeProvider theme={theme}>
                                    <TextField value={list} onChange={(event)=>{setList(event.target.value)}} className='w-full' id="filled-basic" label="Write your list" variant="filled" />
                                </ThemeProvider>
                            </div>
                        </div>
                    </div>
                </div>
                <div></div>
            </div>
        </section>
        </>
    )
}