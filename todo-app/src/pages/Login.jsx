import { useState } from "react";
import toast from "react-hot-toast";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });

    const handleLogin = async () => {
        // validation
        if(form.username.trim() === "" || form.password.trim() === "") return toast.error("Enter username and password");
        try {
            const res = await fetch("https://dummyjson.com/user/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();

            if (!res.ok) throw new Error();

            localStorage.setItem("user", JSON.stringify(data));
            toast.success("Login successful");
            window.location.replace("/dashboard");
        } catch {
            toast.error("Invalid Username or Password");
        } finally {
            setForm({ username: "", password: "" });
        }
    };

    return (
        <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4">
            <h1 className="mb-4 text-xl font-semibold text-zinc-100 text-center">
                Login
            </h1>
            <div className="space-y-3">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-zinc-400">
                        User Name
                    </label>
                    <input
                        type="text"
                        value={form.username}
                        placeholder="Username"
                        onChange={(e) =>

                            setForm({ ...form, username: e.target.value })
                        }
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-zinc-400">
                        Password
                    </label>
                    <input
                        value={form.password}
                        type="password"
                        placeholder="Password"
                        onChange={(e) =>
                            setForm({ ...form, password: e.target.value })
                        }
                    />
                </div>

                <button className="w-full mt-5" onClick={handleLogin}>
                    Login
                </button>
            </div>
        </div>
    );
}
