import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const validUsername = "admin";
        const validPassword = "travis123";
        if (username === validUsername && password === validPassword) {
            navigate("/chat");
        } else {
            alert("Invalid username or password.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0f2027] via-[#203a43] to-[#2c5364] p-4">
            <div className="w-full max-w-4xl bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl shadow-2xl text-white flex overflow-hidden">
                
                {/* Left Half - Welcome Message */}
                <div className="w-1/2 bg-white/10 p-8 flex flex-col justify-center items-center text-center">
                    <h2 className="text-4xl font-bold mb-4">Hello Agent,</h2>
                    <p className="text-lg text-white/80">
                        Welcome to <span className="text-pink-300 font-semibold">TRAVIS</span> — your smart assistant for efficient and accessible banking support. Designed to help visually impaired service agents handle customer queries with ease.
                    </p>
                </div>

                {/* Right Half - Login Form */}
                <div className="w-1/2 p-8">
                    <h2 className="text-3xl font-bold mb-6 text-center">Login to TRAVIS</h2>
                    <form onSubmit={handleLogin} className="space-y-5">
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Username"
                            className="w-full p-3 rounded-xl bg-white/20 placeholder-white/50 outline-none"
                            required
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="w-full p-3 rounded-xl bg-white/20 placeholder-white/50 outline-none"
                            required
                        />
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={() => setRememberMe(!rememberMe)}
                                    className="accent-pink-500"
                                />
                                Remember Me
                            </label>
                            <a href="#" className="text-pink-300 hover:underline">
                                Forgot Password?
                            </a>
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-[#43cea2] to-[#185a9d] rounded-xl font-semibold hover:scale-105 transition"
                        >
                            Login
                        </button>
                    </form>
                    <p className="text-center mt-6 text-sm text-white/70">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-pink-300 hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;