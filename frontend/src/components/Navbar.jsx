import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightOnRectangleIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <motion.nav 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass sticky top-0 z-50 px-6 py-4 mb-8"
        >
            <div className="container mx-auto flex justify-between items-center">
                <div 
                    className="flex items-center gap-2 cursor-pointer" 
                    onClick={() => navigate('/dashboard')}
                >
                    <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center font-bold text-white">
                        J
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-white">
                        Smart<span className="text-indigo-400">Attendance</span>
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <div className="hidden md:flex items-center gap-2 text-sm text-gray-300 bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-700">
                                <UserCircleIcon className="w-5 h-5 text-indigo-400" />
                                <span className="font-medium">{user.name}</span>
                                <span className="text-xs text-gray-500 uppercase px-1 border-l border-gray-600">
                                    {user.role}
                                </span>
                            </div>
                            <button 
                                onClick={handleLogout} 
                                className="p-2 hover:bg-red-500/20 text-gray-300 hover:text-red-400 rounded-full transition-colors"
                                title="Logout"
                            >
                                <ArrowRightOnRectangleIcon className="w-6 h-6" />
                            </button>
                        </>
                    ) : (
                        <button onClick={() => navigate('/')} className="text-sm font-semibold text-white hover:text-indigo-400 transition">
                            Login
                        </button>
                    )}
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;