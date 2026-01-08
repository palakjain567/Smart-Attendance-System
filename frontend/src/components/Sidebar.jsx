import { useNavigate, useLocation } from 'react-router-dom';
import { 
    Squares2X2Icon, 
    QrCodeIcon, 
    ClipboardDocumentListIcon, 
    ArrowLeftOnRectangleIcon 
} from '@heroicons/react/24/outline';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user'));

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard', icon: Squares2X2Icon },
        user?.role === 'student' 
            ? { name: 'QR Scanner', path: '/scan', icon: QrCodeIcon }
            : { name: 'Generate QR', path: '/generate-qr', icon: QrCodeIcon },
        { name: 'My Records', path: '/records', icon: ClipboardDocumentListIcon },
    ];

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        /* FIXED: bg-white ensures it is not transparent. z-50 keeps it on top. */
        <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-50">
            {/* Logo Area */}
            <div className="h-20 flex items-center gap-3 px-8 border-b border-gray-100">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                    S
                </div>
                <h1 className="text-xl font-bold text-gray-800 tracking-wide">
                    Smart<span className="text-indigo-600">Attend</span>
                </h1>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 py-6 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <div 
                            key={item.name}
                            onClick={() => navigate(item.path)}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 font-medium ${
                                isActive 
                                ? 'bg-indigo-50 text-indigo-600' 
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <Icon style={{ width: '22px', height: '22px' }} />
                            <span>{item.name}</span>
                        </div>
                    );
                })}
            </nav>

            {/* Logout User */}
            <div className="p-6 border-t border-gray-100 bg-white">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                        {user?.name?.charAt(0)}
                    </div>
                    <div>
                        <p className="text-sm font-bold text-gray-800">{user?.name}</p>
                        <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                    </div>
                </div>
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                >
                    <ArrowLeftOnRectangleIcon style={{ width: '18px' }} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;