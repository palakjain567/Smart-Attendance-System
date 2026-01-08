import { useState } from 'react';
import API from '../services/api';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { QrCodeIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';

const GenerateQR = () => {
    const [className, setClassName] = useState('');
    const [qrData, setQrData] = useState(null); // Ab hum poora object store karenge
    const [loading, setLoading] = useState(false);

    const handleCreate = async () => {
        if (!className.trim()) return alert("Enter class name");
        setLoading(true);
        try {
            const { data } = await API.post('/faculty/session', { className });
            setQrData(data); // { sessionId, qrBase64, ... }
        } catch (error) {
            alert('Error creating session');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout title="Generate Session">
            <div className="max-w-xl mx-auto pt-6">
                {!qrData ? (
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Class</h2>
                        <input 
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl mb-4"
                            placeholder="e.g. CS-401 DBMS" 
                            value={className} 
                            onChange={(e) => setClassName(e.target.value)} 
                        />
                        <button onClick={handleCreate} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700">
                            {loading ? "Generating..." : "Generate QR"}
                        </button>
                    </div>
                ) : (
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{className}</h2>
                        <div className="bg-white p-2 inline-block border-2 border-dashed border-gray-300 rounded-xl mb-4">
                            <img src={qrData.qrBase64} alt="QR" className="w-64 h-64" />
                        </div>
                        
                        {/* MANUAL CODE DISPLAY */}
                        <div className="bg-gray-100 p-4 rounded-xl mb-6 text-left">
                            <p className="text-xs text-gray-500 uppercase font-bold mb-1">Manual Code (For Students):</p>
                            <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-gray-300">
                                <code className="text-indigo-600 font-mono font-bold text-lg">{qrData.sessionId}</code>
                                <button onClick={() => navigator.clipboard.writeText(qrData.sessionId)}>
                                    <ClipboardDocumentIcon className="w-5 h-5 text-gray-400 hover:text-indigo-600" />
                                </button>
                            </div>
                        </div>

                        <button onClick={() => { setQrData(null); setClassName(''); }} className="text-gray-500 underline">
                            Create Another
                        </button>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default GenerateQR;