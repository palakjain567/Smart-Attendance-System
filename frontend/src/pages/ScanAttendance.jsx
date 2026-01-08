import { useState, useEffect } from 'react';
import QRScanner from '../components/QRScanner';
import Layout from '../components/Layout'; 
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { MapPinIcon, PencilSquareIcon } from '@heroicons/react/24/solid'; // <--- FIXED IMPORT

const ScanAttendance = () => {
    const [status, setStatus] = useState('Fetching Location...');
    const [manualCode, setManualCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState(null);
    const navigate = useNavigate();

    // 1. Page Load hote hi Location le lo
    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                    setStatus("Location Found. Ready.");
                },
                (err) => {
                    // Fail hua to JECRC ki location daal do (Fallback)
                    console.warn("GPS Fail. Using Fallback.");
                    setLocation({ lat: 26.8123, lng: 75.8940 });
                    setStatus("GPS Weak. Using Campus Fallback.");
                },
                { enableHighAccuracy: false, timeout: 10000 }
            );
        }
    }, []);

    // 2. Attendance Lagane ka function
    const submitAttendance = async (code) => {
        if (!code) return alert("Please enter or scan a code.");
        if (!location) return alert("Waiting for location...");

        setLoading(true);
        try {
            const response = await API.post('/student/attendance', {
                sessionId: code,
                lat: location.lat,
                lng: location.lng
            });
            alert('✅ ' + response.data.message);
            navigate('/dashboard');
        } catch (error) {
            alert('❌ ' + (error.response?.data?.message || 'Failed'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout title="Mark Attendance">
            <div className="max-w-xl mx-auto space-y-8">
                
                {/* Option 1: CAMERA SCANNER */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Option 1: Scan QR</h3>
                    <div className="relative rounded-2xl overflow-hidden border-2 border-gray-100 bg-black h-64 w-full">
                        <QRScanner onScanResult={(code) => submitAttendance(code)} />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">{status}</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="h-px bg-gray-300 flex-1"></div>
                    <span className="text-gray-400 font-bold">OR</span>
                    <div className="h-px bg-gray-300 flex-1"></div>
                </div>

                {/* Option 2: MANUAL ENTRY (Alternate) */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <PencilSquareIcon className="w-5 h-5 text-indigo-600" /> {/* <--- FIXED ICON */}
                        Option 2: Enter Code Manually
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                        If camera isn't working, ask Faculty for the "Session ID" and paste it here.
                    </p>
                    <div className="flex gap-3">
                        <input 
                            type="text" 
                            className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Paste Session ID here..."
                            value={manualCode}
                            onChange={(e) => setManualCode(e.target.value)}
                        />
                        <button 
                            onClick={() => submitAttendance(manualCode)}
                            disabled={loading}
                            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition disabled:bg-gray-400"
                        >
                            {loading ? "..." : "Submit"}
                        </button>
                    </div>
                </div>

            </div>
        </Layout>
    );
};

export default ScanAttendance;