'use client';
import { useEffect, useState }from 'react';
import axios from 'axios';
export default function TodosPage() {
const [todos, setTodos] = useState([]);
const [title, setTitle] = useState('');
async function loadTodos() {
const res =await axios.get('/api/todos');
setTodos(res.data);
}
useEffect(() => {
loadTodos();
}, []);
async function addTodo() {
if (!title.trim()) return;
await axios.post('/api/todos', {title });
setTitle('');
loadTodos();
}
async function toggleTodo(todo) {
await axios.put('/api/todos/' +todo.id, {
done: !todo.done
})
loadTodos();
}
async function deleteTodo(id) {
await axios.delete('/api/todos/' + id);
loadTodos();
}
return (
<main>
<h1>My Todos</h1>
<input
value={title}
onChange={(e) => setTitle(e.target.value)}
placeholder="New todo"
/>
<button onClick={addTodo}>
Add
</button>
<ul>
{todos.map((todo) => (
<li key={todo.id}>
<span
onClick={() => toggleTodo(todo)}
style={{
textDecoration: todo.done
? 'line-through'
: 'none',
cursor: 'pointer'
}}
>
{todo.title}
</span>
<button onClick={() => deleteTodo(todo.id)}>
Delete
</button>
</li>
))}
</ul>
</main>
);
}
