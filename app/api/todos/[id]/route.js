import { NextResponse } from 'next/server';
import { todos, setTodos } from '@/lib/todos';
// READ one todo
export async function GET(request, {params }) {
const { id } = await params;
const todo = todos.find(
(t) => t.id === Number(id)
);
if (!todo) {
return NextResponse.json(
{error: 'Not found' },
{status: 404 }
);
}
return NextResponse.json(todo);
}
// UPDATE todo
export async function PUT(request, {params }) {
const { id } = await params;
const body = await request.json();
const todo = todos.find(
(t) => t.id === Number(id)
);
if (!todo) {
return NextResponse.json(
{error: 'Not found' },
{status: 404 });
}
todo.title = body.title ?? todo.title;
todo.done = body.done ?? todo.done;
return NextResponse.json(todo);
}
// DELETE todo
export async function DELETE(request, {params }) {
const { id } = await params;
setTodos(
todos.filter((t) => t.id !== Number(id))
);
return NextResponse.json({
message: 'Deleted'
});
}