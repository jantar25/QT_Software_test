import React from 'react';
import { FaBars, FaChevronLeft, FaBell } from 'react-icons/fa';
import UserMenu from './UserMenu';
import { COLORS } from '../../utils/Colors';

interface HeaderProps {
    toggleSidebar: () => void;
    isCollapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, isCollapsed }) => {
    return (
        <nav className="bg-white shadow-sm py-2 px-2 sm:px-4 sticky top-0 z-30 header-stick" data-testid="header">
            <div className="container-fluid flex items-center justify-between">
                <div className="flex items-center">
                    <SidebarToggle toggleSidebar={toggleSidebar} isCollapsed={isCollapsed} />
                    <div
                      className="platform-switch rounded-[30px] p-1 inline-flex items-center shadow-sm ml-3"
                      style={{ backgroundColor: COLORS.Hover }}
                    >
                        <button
                            className="rounded-[25px] px-3 py-1 border-none font-medium text-sm transition-all 
                          bg-coral-red text-white shadow-md"
                        >
                          Administrator
                        </button>
                    </div>
                </div>

                <div className="flex items-center">
                    <NotificationBell />
                    <UserMenu />
                </div>
            </div>
        </nav>
    );
};

interface SidebarToggleProps {
    toggleSidebar: () => void;
    isCollapsed: boolean;
}

const SidebarToggle: React.FC<SidebarToggleProps> = ({ toggleSidebar, isCollapsed }) => (
    <button className="btn btn-sm mr-3 text-primary-navy hover:bg-light-gray rounded p-2 transition-all" onClick={toggleSidebar} title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        {isCollapsed ? <FaBars /> : <FaChevronLeft />}
    </button>
);

const NotificationBell: React.FC = () => (
    <div className="relative mr-4">
        <button className="nav-icon text-primary-navy text-xl p-2">
            <FaBell />
        </button>
    </div>
);

export default Header;