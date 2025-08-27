import './App.css';
import { useState, useEffect } from 'react';
import Task from './components/Task/Task';
import TaskForm from './components/TaskForm/TaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setErrorMessage('');
        const response = await fetch(`http://localhost:3000/tasks`);
        if (!response.ok) {
          throw new Error('Error al obtener las tareas');
        }
        const res = await response.json();
        setTasks(res);
        setLoading(false);
      } catch (error) {
        console.log('Error al obtener las tareas:', error)
        setErrorMessage('No se han podido obtener las tareas');
      }
    }
    
      fetchTasks()
  }, [])

  return (
    <>
     {loading ? <p>Cargando...</p> : 
      ( tasks.length === 0 ? <h3>Crea una tarea para empezar</h3> : (tasks?.map((task, i) => 
        <Task key={i} task={task} setTasks={setTasks}/>
      )))}

      {showForm && <TaskForm setTasks={setTasks} setShowForm={setShowForm} />}
      <button onClick={() => setShowForm(true)}  className='create-button'>+</button>
    </>
  )
}

export default App



