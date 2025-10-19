import { useState, useEffect } from 'react';

interface ResponsiveLayoutResult {
    isMobile: boolean;
    sidebarCollapsed: boolean;
    sidebarWidth: number;
    zoomLevel: number;
    toggleSidebar: () => void;
}

const useResponsiveLayout = (): ResponsiveLayoutResult => {
    const [, setSidebarOpen] = useState(true);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const zoomLevel = 0.93;

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);

            if (mobile) {
                setSidebarOpen(true);
                setSidebarCollapsed(true);
            } else if (window.innerWidth < 1024) {
                setSidebarOpen(true);
                setSidebarCollapsed(true);
            } else {
                setSidebarOpen(true);
                setSidebarCollapsed(false);
            }
        };

        handleResize();

        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('orientationchange', handleResize);
        };
    }, []);

    const toggleSidebar = () => {
        if (isMobile) {
        } else {
            setSidebarCollapsed(!sidebarCollapsed);
        }
    };

    const sidebarWidth = sidebarCollapsed ? 60 : 230;

    return {
        isMobile,
        sidebarCollapsed,
        sidebarWidth,
        zoomLevel,
        toggleSidebar,
    };
};

export default useResponsiveLayout;