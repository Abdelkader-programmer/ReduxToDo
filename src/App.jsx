import './App.css';
import BackGround from './component/bg';
import ToDoList from './component/toDo';
import LoadingPage from './component/loadingPage'

function App() {
  return (
    <>
      {/* loading Page */}
      <LoadingPage />

      {/* back ground from app */}
      <BackGround />

      {/* ToDoList */}
      <ToDoList />
    </>
  )
}

export default App
