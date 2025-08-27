import './Task.css';

export default function Task({task, setTasks}){

    const deleteTask = async () => {
        try {
            const response = await fetch(`http://localhost:3000/tasks/${task._id}`,{
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const res = await response.json();

            if(response.ok){
                setTasks(prev => prev.filter(t => t._id !== task._id))
                alert("Tarea eliminada");
            }else{
                alert(res.message);
            }
        } catch (error) {
            console.log('Error al eliminar la tarea', error)
        }
    }

    const updateStatus = async (newStatus) => {
        try {
            const response = await fetch(`http://localhost:3000/tasks/${task._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...task, status: newStatus })
            });

            const updatedTask = await response.json();

            if (response.ok) {
                setTasks(prev => prev.map(t => t._id === task._id ? updatedTask : t));
            } else {
                alert(updatedTask.message || "Error al actualizar el estado");
            }
        } catch (error) {
            console.log('Error al actualizar el estado:', error);
        }
    }

    return(
        <div className="task">
            <h4 className="task-name">{task.name}</h4>
            <p className="task-text">{task.text}</p>

            <select 
                value={task.status} 
                onChange={(e) => updateStatus(e.target.value)}
                className={`task-status ${task.status}`}
            >
                <option value="Pending">Pendiente</option>
                <option value="Progress">En progreso</option>
                <option value="Done">Completada</option>
            </select>

            <button onClick={deleteTask} className="delete-task">Eliminar</button>
        </div>
    )
}