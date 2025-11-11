const task=[
    { id:1, name:'Task One', description:'First task description', completed:false },
    { id:2, name:'Task Two', description:'Second task description', completed:true  },
    { id:3, name:'Task Three', description:'Third task description', completed:false }

];    

function getAllTasks() {
    return task;
}


function createTask(name, description) {
    const newTask = {
        id: (task.length + 1),
        name: name,
        description: description,
        completed: false
    };
    task.push(newTask);
    return newTask;
}   

function updateTask(id, name, description) {
    const taskIndex = task.findIndex(t => t.id === parseInt(id));
    if (taskIndex === -1) {
        throw new Error(`Task with id ${id} not found`);
    }
    if (name !== undefined) task[taskIndex].name = name;
    if (description !== undefined) task[taskIndex].description = description;
    return task[taskIndex];
}

function deleteTask(id) {
    const taskIndex = task.findIndex(t => t.id === parseInt(id));
    if (taskIndex === -1) {
        throw new Error(`Task with id ${id} not found`);
    }
    const deletedTask = task.splice(taskIndex, 1)[0];
    return deletedTask;
}

function completeTask(id) {
    const taskIndex = task.findIndex(t => t.id === parseInt(id));
    if (taskIndex === -1) {
        throw new Error(`Task with id ${id} not found`);
    }
    task[taskIndex].completed = true;
    return task[taskIndex];
}

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask
};