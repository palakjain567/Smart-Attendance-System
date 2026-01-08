import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import API from '../services/api';

const Records = () => {
    const [data, setData] = useState([]);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (user.role === 'student') {
                    const res = await API.get('/student/attendance/history');
                    setData(res.data);
                } else if (user.role === 'faculty') {
                    // Faculty Dashboard wala data hi Records me dikha rahe hain
                    const res = await API.get('/faculty/dashboard');
                    setData(res.data);
                }
            } catch (error) { console.error(error); }
        };
        fetchData();
    }, []);

    return (
        <Layout title="Records">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                        <tr>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Class Name</th>
                            <th className="px-6 py-4">{user.role === 'student' ? 'Status' : 'Attendance Count'}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {data.length === 0 ? (
                            <tr><td colSpan="3" className="px-6 py-8 text-center text-gray-400">No records found.</td></tr>
                        ) : (
                            data.map((item, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    {/* STUDENT VIEW */}
                                    {user.role === 'student' ? (
                                        <>
                                            <td className="px-6 py-4 text-gray-900">{new Date(item.timestamp).toLocaleDateString()}</td>
                                            <td className="px-6 py-4 text-gray-600">{item.sessionId?.className}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                                    item.status === 'Present' ? 'bg-green-100 text-green-700' : 
                                                    item.status === 'Absent' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>{item.status}</span>
                                            </td>
                                        </>
                                    ) : (
                                        /* FACULTY VIEW */
                                        <>
                                            <td className="px-6 py-4 text-gray-900">{new Date(item.time).toLocaleDateString()}</td>
                                            <td className="px-6 py-4 font-bold text-indigo-600">{item.className}</td>
                                            <td className="px-6 py-4">
                                                <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs border border-blue-100">
                                                    {item.totalPresent} Students Present
                                                </span>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
};

export default Records;