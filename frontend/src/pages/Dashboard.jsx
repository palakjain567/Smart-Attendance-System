import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import API from '../services/api';
import { QrCodeIcon, CheckCircleIcon, UserIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/solid';

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();
    
    // State for Student Stats
    const [stats, setStats] = useState({ present: 0, absent: 0, percentage: 0, late: 0 });
    // State for Faculty Dashboard
    const [facultyData, setFacultyData] = useState([]);

    useEffect(() => {
        if (!user) navigate('/');
        
        const fetchData = async () => {
            try {
                if(user.role === 'student') {
                    // STUDENT LOGIC
                    const { data } = await API.get('/student/attendance/history');
                    const present = data.filter(r => r.status === 'Present').length;
                    const late = data.filter(r => r.status === 'Late').length;
                    const absent = data.filter(r => r.status === 'Absent').length;
                    const total = data.length;
                    const percentage = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
                    setStats({ present, absent, late, percentage });
                } else if (user.role === 'faculty') {
                    // FACULTY LOGIC (New Feature)
                    const { data } = await API.get('/faculty/dashboard');
                    setFacultyData(data);
                }
            } catch (e) { console.error(e); }
        };
        fetchData();
    }, []);

    return (
        <Layout title="Dashboard">
            
            {/* 1. Hero Banner */}
            <div className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-10 mb-8 relative overflow-hidden shadow-xl shadow-indigo-200">
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-white mb-2">Hello, {user?.name}!</h1>
                    <p className="text-indigo-100 mb-8 max-w-lg text-lg">
                        {user?.role === 'student' 
                            ? "Mark attendance inside JECRC Campus (150m). Late > 15mins."
                            : "Manage your classes and view live student attendance."}
                    </p>

                    {user?.role === 'student' ? (
                        <button onClick={() => navigate('/scan')} className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition shadow-md">
                            <QrCodeIcon className="w-5 h-5" /> Open Scanner
                        </button>
                    ) : (
                        <button onClick={() => navigate('/generate-qr')} className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition shadow-md">
                            <QrCodeIcon className="w-5 h-5" /> Create Session
                        </button>
                    )}
                </div>
            </div>

            {/* 2. STUDENT VIEW: Stats Grid */}
            {user?.role === 'student' && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <StatCard title="Attendance" value={`${stats.percentage}%`} color="text-gray-800" icon={<CheckCircleIcon className="w-7 h-7 text-green-600" />} bg="bg-green-100" />
                    <StatCard title="Present" value={stats.present} color="text-gray-800" icon={<UserIcon className="w-7 h-7 text-blue-600" />} bg="bg-blue-100" />
                    <StatCard title="Late" value={stats.late} color="text-yellow-600" icon={<ClockIcon className="w-7 h-7 text-yellow-600" />} bg="bg-yellow-100" />
                    <StatCard title="Absent" value={stats.absent} color="text-red-600" icon={<XCircleIcon className="w-7 h-7 text-red-600" />} bg="bg-red-100" />
                </div>
            )}

            {/* 3. FACULTY VIEW: Today's Class List */}
            {user?.role === 'faculty' && (
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Today's Classes</h2>
                    {facultyData.length === 0 ? (
                        <p className="text-gray-500">No classes taken today.</p>
                    ) : (
                        <div className="grid grid-cols-1 gap-6">
                            {facultyData.map((session) => (
                                <div key={session.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">{session.className}</h3>
                                            <p className="text-sm text-gray-500 flex items-center gap-1">
                                                <ClockIcon className="w-4 h-4" /> {new Date(session.time).toLocaleTimeString()}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold block mb-1">
                                                {session.totalPresent} Present
                                            </span>
                                            <span className="text-xs text-red-500 font-semibold">
                                                {session.totalAbsent} Absent (Out of Range)
                                            </span>
                                        </div>
                                    </div>

                                    {/* Student List */}
                                    <div className="border-t border-gray-100 pt-4">
                                        <p className="text-xs font-bold text-gray-400 uppercase mb-2">Student Log:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {session.students.length > 0 ? (
                                                session.students.map(s => (
                                                    <span key={s._id} className={`text-xs px-3 py-1 rounded-full border ${
                                                        s.status === 'Present' ? 'bg-green-50 text-green-700 border-green-200' :
                                                        s.status === 'Late' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                        'bg-red-50 text-red-700 border-red-200'
                                                    }`}>
                                                        {s.studentId?.name} ({s.status})
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="text-xs text-gray-400 italic">No scans yet...</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </Layout>
    );
};

// Helper Component for Stats
const StatCard = ({ title, value, color, icon, bg }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div>
            <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
            <h3 className={`text-3xl font-bold ${color}`}>{value}</h3>
        </div>
        <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
            {icon}
        </div>
    </div>
);

export default Dashboard;