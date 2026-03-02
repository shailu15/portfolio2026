import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const success = login(username, password);
        if (!success) {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 bg-[#fbfbfd] flex items-center justify-center">
            <motion.div
                className="w-full max-w-md bg-white rounded-[32px] p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-[#d2d2d7]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-[#f5f5f7] rounded-full flex items-center justify-center border border-[#d2d2d7]">
                        <Lock className="text-[#1d1d1f]" size={28} />
                    </div>
                </div>

                <h1 className="text-3xl font-semibold text-center text-[#1d1d1f] tracking-tight mb-2">Admin Login</h1>
                <p className="text-center text-[#86868b] text-[15px] font-medium mb-8">Enter your credentials to manage projects.</p>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-2xl px-4 py-3.5 text-[15px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                            placeholder="e.g., admin"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-[13px] font-semibold text-[#1d1d1f] mb-2 px-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-2xl px-4 py-3.5 text-[15px] text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-[#0066cc]/30 focus:border-[#0066cc] focus:bg-white transition-all"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#0066cc] text-white font-medium py-3.5 rounded-full text-[15px] hover:bg-[#0077ed] active:bg-[#0055ab] hover:-translate-y-0.5 transition-all shadow-sm flex justify-center items-center mt-4"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-8 text-center text-[#86868b] text-[13px] font-medium border-t border-[#d2d2d7] pt-6">
                    <Link to="/" className="hover:text-[#1d1d1f] transition-colors">Return to Portfolio Homepage</Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
