const Task = require('../models/task'); // importa tu modelo

// ▪️ Obtener todas las tareas
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find(); // busca todas las tareas
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las tareas', error });
    }
};

// ▪️ Crear una nueva tarea
const postTask = async (req, res) => {
    try {
        const { name, text, status } = req.body; // recogemos datos del body

        const newTask = new Task({ name, text, status });
        await newTask.save(); // guardamos en MongoDB

        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear la tarea', error });
    }
};

// ▪️ Actualizar una tarea existente
const updateTask = async (req, res) => {
    try {
        const { id } = req.params; // id de la URL
        const { name, text, status } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { name, text, status },
            { new: true } // devuelve el documento actualizado
        );

        if (!updatedTask) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: 'Error al actualizar la tarea', error });
    }
};

// ▪️ Eliminar una tarea existente
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        res.status(200).json({ message: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la tarea', error });
    }
};

// exportamos todas las funciones
module.exports = {
    getTasks,
    postTask,
    updateTask,
    deleteTask
};
