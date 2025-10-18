import { useState } from 'react';

function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState("");

    const addTask = () => {
        if (task.trim() !== "") {
            setTodos([...todos, {
                id: Date.now(),
                text: task,
                completed: false
            }]);
            setTask("");
        }
    };

    const toggleCompletion = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        ));
    };

    const deleteTask = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    };

    const tasksCompleted = todos.filter(todo => todo.completed).length;
    const totalTasks = todos.length;

    return (
        <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Todo List</h2>

            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ajouter une tâche"
                    style={{ padding: '8px', marginRight: '10px', width: '200px' }}
                />
                <button onClick={addTask} style={{ padding: '8px 16px' }}>
                    Ajouter
                </button>
            </div>

            {totalTasks > 0 && (
                <p>Progression : {tasksCompleted} / {totalTasks} tâches complétées</p>
            )}

            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {todos.map(todo => (
                    <li
                        key={todo.id}
                        style={{
                            padding: '10px',
                            borderBottom: '1px solid #eee',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? '#666' : '#000',
                            backgroundColor: todo.completed ? '#f0f0f0' : 'white'
                        }}
                    >
            <span
                onClick={() => toggleCompletion(todo.id)}
                style={{ cursor: 'pointer', flexGrow: 1 }}
            >
              {todo.text}
            </span>
                        <button
                            onClick={() => deleteTask(todo.id)}
                            style={{
                                padding: '5px 10px',
                                backgroundColor: '#ff4444',
                                color: 'white',
                                border: 'none',
                                borderRadius: '3px'
                            }}
                        >
                            Supprimer
                        </button>
                    </li>
                ))}
            </ul>

            {todos.length === 0 && (
                <p style={{ color: '#666', fontStyle: 'italic' }}>Aucune tâche pour le moment</p>
            )}
        </div>
    );
}

export default TodoApp;