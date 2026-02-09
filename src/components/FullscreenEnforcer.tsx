
import { useEffect, useState } from 'react';

const FullscreenEnforcer = () => {
    const [showWarning, setShowWarning] = useState(false);

    const enterFullscreen = async () => {
        try {
            await document.documentElement.requestFullscreen();
            setShowWarning(false);
        } catch (err) {
            console.error("Error entering fullscreen:", err);
        }
    };

    useEffect(() => {
        // Initial attempt - wrapped in timeout to avoid state update during render
        const timer = setTimeout(() => {
            enterFullscreen();
        }, 100);

        const handleFullscreenChange = () => {
            if (!document.fullscreenElement) {
                setShowWarning(true);
            }
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);

        // Prevent context menu
        const handleContextMenu = (e: Event) => e.preventDefault();
        document.addEventListener('contextmenu', handleContextMenu);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('contextmenu', handleContextMenu);
        };
    }, []);

    if (!showWarning) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
            <div className="bg-white text-gray-900 p-8 rounded-xl shadow-2xl max-w-md text-center border-4 border-red-500 animate-pulse">
                <h2 className="text-3xl font-bold mb-4 text-red-600">WARNING!</h2>
                <p className="text-lg mb-6 font-medium">
                    You have exited fullscreen mode. This is a violation of the drive protocol.
                </p>
                <button
                    onClick={enterFullscreen}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transform transition hover:scale-105"
                >
                    Return to Fullscreen
                </button>
            </div>
        </div>
    );
};

export default FullscreenEnforcer;
