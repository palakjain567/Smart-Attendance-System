import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { motion } from 'framer-motion';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'student', studentId: '', employeeId: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const dataToSend = { ...formData };
            if (dataToSend.role === 'student') delete dataToSend.employeeId;
            if (dataToSend.role === 'faculty') delete dataToSend.studentId;
            const { data } = await API.post('/auth/signup', dataToSend);
            localStorage.setItem('user', JSON.stringify(data));
            navigate('/dashboard');
        } catch (error) {
            alert(error.response?.data?.message || 'Registration Failed');
        }
    };

    // Shared styling for inputs
    const inputClasses = "w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200";

    return (
        <div className="flex items-center justify-center min-h-screen relative overflow-hidden">
             <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8 rounded-2xl shadow-2xl w-full max-w-md z-10 mx-4"
            >
                <h2 className="text-3xl font-extrabold text-gray-400 mb-6 text-center">Join JECRC</h2>
                
                <form onSubmit={handleSignup} className="space-y-4">
                    <input className={inputClasses} name="name" placeholder="Full Name" onChange={handleChange} required />
                    <input className={inputClasses} name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
                    <input className={inputClasses} name="password" type="password" placeholder="Password" onChange={handleChange} required />
                    
                    <select className={inputClasses} name="role" onChange={handleChange} value={formData.role}>
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                    </select>

                    {formData.role === 'student' ? (
                        <input className={inputClasses} name="studentId" placeholder="Student ID (22EJC..)" onChange={handleChange} required />
                    ) : (
                        <input className={inputClasses} name="employeeId" placeholder="Employee ID (FAC...)" onChange={handleChange} required />
                    )}

                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-lg shadow-lg hover:shadow-emerald-500/30 transition-all"
                    >
                        Sign Up
                    </motion.button>
                </form>
                
                <p className="mt-4 text-center text-sm text-gray-400">
                    Already registered? <span className="text-emerald-400 font-semibold cursor-pointer hover:underline" onClick={() => navigate('/')}>Login</span>
                </p>
            </motion.div>
        </div>
    );
};

export default Signup;