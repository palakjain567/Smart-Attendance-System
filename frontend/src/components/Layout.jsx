import Sidebar from './Sidebar';

const Layout = ({ children, title }) => {
    return (
        <div className="min-h-screen bg-[#f9fafb] flex">
            {/* 1. Fixed Sidebar */}
            <Sidebar />

            {/* 2. Main Content Wrapper - Pushed right by ml-64 */}
            <div className="flex-1 flex flex-col ml-64 w-full">
                
                {/* Header (White) */}
                <header className="h-20 flex justify-between items-center px-8 bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
                    <h2 className="text-xl font-bold text-gray-800">{title || 'Dashboard'}</h2>
                    
                    {/* System Status Badge */}
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-semibold text-green-700">System Online</span>
                    </div>
                </header>

                {/* Content Area */}
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;