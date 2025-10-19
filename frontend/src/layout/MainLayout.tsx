import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './shared/AppAside';
import Header from './shared/AppHeader';
import Footer from './shared/AppFooter';
import useResponsiveLayout from '../hooks/useResponsiveLayout';

const MainLayout: React.FC = () => {
    const { isMobile, sidebarCollapsed, toggleSidebar, sidebarWidth, zoomLevel } = useResponsiveLayout();

    return (
        <div className="flex h-screen bg-gray-100 overflow-x-hidden scrollbar-hide">
            <aside
                className="fixed top-0 left-0 h-full transition-all duration-300 ease-in-out z-40"
                style={{
                    width: isMobile ? 0 : sidebarWidth,
                }}
            >
                <Sidebar isMobile={isMobile} toggleSidebar={toggleSidebar} isCollapsed={isMobile || sidebarCollapsed} />
            </aside>

            <div
                className="flex flex-col w-full transition-all duration-300 ease-in-out"
                style={{
                    marginLeft: isMobile ? 0 : sidebarWidth,
                    height: `${100 / zoomLevel + 5}%`,
                }}
            >

                <Header toggleSidebar={toggleSidebar} isCollapsed={sidebarCollapsed} />
                <ContentArea zoomLevel={zoomLevel}>
                    <Outlet />
                </ContentArea>

                <Footer />
            </div>
        </div>
    );
};

interface ContentAreaProps {
    children: React.ReactNode;
    zoomLevel: number;
}

const ContentArea: React.FC<ContentAreaProps> = ({ children }) => {
    return (
        <main
            className="flex-1 px-2 sm:px-4 py-3"
        >
            <div className="container-fluid mx-auto max-w-full">{children}</div>
        </main>
    );
};

export default MainLayout;