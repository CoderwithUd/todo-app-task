import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import TodoList from "../components/TodoList";
import Pagination from "../components/Pagination";

export default function Dashboard() {

    const [todos, setTodos] = useState([]);
    const [skip, setSkip] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [newTodo, setNewTodo] = useState("");
    const [visitCount, setVisitCount] = useState(
        Number(localStorage.getItem("ComingCount") || 0)
    );

    const limit = 3;
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    useEffect(() => {
        let count = Number(localStorage.getItem("ComingCount") || 0);
        count++;
        localStorage.setItem("ComingCount", count);
        setVisitCount(count);
    }, []);

    useEffect(() => {
        //pagination value chnage call todos list data
        fetchTodos();
    }, [skip]);

    const fetchTodos = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(
                `https://dummyjson.com/todos?limit=${limit}&skip=${skip}`
            );
            const data = await res.json();
            setTodos(data.todos);
        } catch (err) {
            setError(err.message);
            toast.error("Failed to load todos");
        } finally {
            setLoading(false);
        }
    };

    const fetchUserTodos = async () => {
        setLoading(true);
        setError("");
        try {
            if (!user?.id) {
                throw new Error("User not found");
            }
            const res = await fetch(
                `https://dummyjson.com/todos/user/${user.id}`
            );
            const data = await res.json();
            setTodos(data.todos);
        } catch (err) {
            setError(err.message);
            toast.error(err.message || "Failed to load user todos");
        } finally {
            setLoading(false);
        }
    }

    const addTodo = async () => {

        if (!newTodo.trim()) {
            toast.error("Enter todo");
            return;
        }
        if (!user?.id) {
            toast.error("User not found");
            return setError("User not found");
        }

        try {
            const res = await fetch("https://dummyjson.com/todos/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    todo: newTodo,
                    completed: false,
                    userId: user.id,
                }),
            });

            if (!res.ok) {
                throw new Error("Todo add failed");
            }

            const data = await res.json();

            setTodos((prev) => [data, ...prev]);
            setNewTodo("");
            toast.success("Todo added");
        } catch (err) {
            setError(err.message);
            toast.error(err.message || "Todo add failed");
        }
    };


    return (
        <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-4 px-4 py-6">
            <header className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 flex justify-between  ">
                <div>

                    <div>
                        <h1 className="text-xl font-semibold text-zinc-100">Dashboard</h1>
                        {
                            user?.firstName && user?.lastName &&
                        <h6>{user?.firstName} {user?.lastName}</h6>
                        }
                        <p className="text-sm text-zinc-400">Manage your todos.</p>
                    </div>

                    <div className="mt-2 text-sm text-zinc-400 sm:mt-0">
                        Visits: {visitCount}
                    </div>
                </div>
                <div>
                    <button className="sm:ml-auto" onClick={() => {
                        localStorage.removeItem("user");
                        window.location.replace("/");
                    }}>
                        Logout
                    </button>
                </div>
            </header>

            <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex gap-2 sm:flex-row">
                    <button onClick={fetchTodos}>
                        All Todos
                    </button>
                    <button onClick={fetchUserTodos}>
                        My Todos
                    </button>

                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
                    <input
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        placeholder="Add todo"
                    />
                    <button onClick={addTodo}>
                        Add
                    </button>
                </div>

                <div className="mt-6 space-y-4">
                    {loading && <p className="text-sm text-zinc-400 text-center">Loading...</p>}
                    {error && (
                        <p className="text-sm text-zinc-400">
                            {error}
                        </p>
                    )}
                    {!loading && todos.length === 0 && (
                        <p className="text-sm text-zinc-400">No Todos</p>
                    )}

                    <TodoList todos={todos} />
                    <Pagination skip={skip} setSkip={setSkip} limit={limit} />
                </div>
            </section>
        </div>
    )
}
