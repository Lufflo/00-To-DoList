import { AddTodo } from "./AddTodo";
import { TodoItem } from "./TodoItem";
import { useState } from "react";
import './TodoList.css';


export function TodoList ({ workSpace, titleList}) {
const [todos, setTodos] = useState(() => {
    const todosFromStorage = window.localStorage.getItem('todos');
    return todosFromStorage ? JSON.parse(todosFromStorage)  : [0];
})
const addTodo =  () => {
    setTodos([...todos, `Tarea ${todos.length + 1}`]);
}; 
    return (
    <article className="td-container">
    <header className="td-header">
        <h2 className="td-header-title" ><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
        <strong>{workSpace}</strong></h2>
        <h3 className="td-title" > {titleList}</h3>
    </header>
    <section className="td-section">
        <aside>
            <ul>
            {todos.map((todo, index) => (
                <TodoItem key={index} item={todo}></TodoItem>
            ))
            }
            </ul>
             <AddTodo onClick={addTodo}>Agregar Tarea</AddTodo>
{/*            <TodoItem item={<li>{count}</li>}></TodoItem>
            <AddTodo onClick={() => setCount(count + 1)}>Agregar Tarea</AddTodo> */}
        </aside>
    </section>
    </article>
    )
}