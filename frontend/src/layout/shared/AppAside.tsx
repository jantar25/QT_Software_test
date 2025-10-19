import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navItems';
import { COLORS } from '../../utils/Colors';
import IMAGES from '../../assets';
import {
    FaThLarge, FaUsers, FaChevronDown, FaChevronRight, FaUser
} from 'react-icons/fa';

interface SidebarProps {
    isMobile?: boolean;
    toggleSidebar?: () => void;
    isCollapsed: boolean;
}

const getIcon = (iconName: string) => {
    switch (iconName) {
        case 'users':
            return <FaUsers className="w-4 h-4" />;
        case 'user':
            return <FaUser className="w-4 h-4" />;
        default:
            return <FaThLarge className="w-4 h-4" />;
    }
};

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleSidebar, isCollapsed }) => {
    const location = useLocation();
    const currentPath = location.pathname;


    const sectionDisplayNames: Record<string, string> = {
        'User Management': 'User Management',
    };


    const groupedNavItems = NAV_ITEMS.reduce((acc, item) => {
        const section = item.section ?? 'Main';
        if (!acc[section]) {
            acc[section] = [];
        }
        acc[section].push(item);
        return acc;
    }, {} as Record<string, typeof NAV_ITEMS>);


    const isActiveRoute = (path: string) => {
        if (currentPath === path) return true;
        return path !== '/' && currentPath.startsWith(`${path}/`);
    };


    const isSectionActive = (items: typeof NAV_ITEMS) => {
        return items.some(item => isActiveRoute(item.path));
    };


    const getInitialExpandedSections = () => {
        const initialState: Record<string, boolean> = {
            Main: false,
            'User Management': false,
        };


        Object.entries(groupedNavItems).forEach(([section, items]) => {
            if (section !== 'Main' && isSectionActive(items)) {
                initialState[section] = true;
            }
        });


        const hasActiveSection = Object.values(initialState).some(Boolean);
        if (!hasActiveSection) {
            initialState['Main'] = true;
        }

        return initialState;
    };

    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
        getInitialExpandedSections
    );


    useEffect(() => {
        const newExpandedSections = { ...expandedSections };
        let hasChanges = false;


        Object.entries(groupedNavItems).forEach(([section, items]) => {
            if (section !== 'Main') {
                const shouldBeExpanded = isSectionActive(items);
                if (shouldBeExpanded && !newExpandedSections[section]) {
                    newExpandedSections[section] = true;
                    hasChanges = true;
                }
            }
        });

        if (hasChanges) {
            setExpandedSections(newExpandedSections);
        }
    }, [currentPath]);

    const toggleSection = (sectionName: string) => {
        if (isCollapsed) return;

        setExpandedSections(prev => ({
            ...prev,
            [sectionName]: !prev[sectionName]
        }));
    };

    const getSectionIcon = (sectionName: string) => {
        switch (sectionName) {
            case 'User Management':
                return <FaUsers className="w-4 h-4" />;
            default:
                return <FaThLarge className="w-4 h-4" />;
        }
    };

    return (
        <nav
            className={`${isCollapsed ? 'w-[70px]' : 'w-[240px]'} fixed h-screen text-white z-40 transition-all duration-300 flex flex-col overflow-hidden`}
            style={{
                backgroundColor: COLORS.Hover,
                minWidth: isCollapsed ? '70px' : '240px',
            }}
            data-testid="sidebar"
        >
            { }
            <div className={`sidebar-header ${isCollapsed ? 'p-3' : 'p-5'} flex items-center`}>
                <div className="w-10 h-12 bg-white rounded-[9px] flex items-center justify-center">
                    <img
                        src={IMAGES.rocket}
                        alt="rocket Logo"
                        className="w-8 h-8 object-contain mr-1"
                    />
                </div>
                {!isCollapsed && (
                    <div className="ml-3">
                        <h5 className="mb-0 font-semibold text-md text-light-gray">QT Software Test</h5>
                        <small className="text-sm">Admin</small>
                    </div>
                )}
            </div>

            { }
            <div className="overflow-y-auto flex-grow sidebar-scroll scrollbar-hide">
                <ul className="py-2 list-none">
                    {Object.entries(groupedNavItems).map(([section, items]) => (
                        <React.Fragment key={section}>
                            {section === 'Main' ? (

                                items.map((item) => {
                                    const isActive = isActiveRoute(item.path);
                                    return (
                                        <li key={item.path} className="px-2 my-1">
                                            <Link
                                                to={item.path}
                                                className={`py-3 ${isCollapsed ? 'px-2 justify-center' : 'px-3'} flex items-center transition-all duration-300 text-white/75 hover:text-white hover:bg-light-navy rounded-md ${isActive ? 'text-white bg-light-navy border-l-4 border-l-coral-red' : 'border-l-2 border-transparent'
                                                    }`}
                                                onClick={isMobile && toggleSidebar ? toggleSidebar : undefined}
                                                title={isCollapsed ? item.label : ''}
                                            >
                                                <span className={`${isCollapsed ? '' : 'mr-3'} w-5 text-center opacity-90`}>
                                                    {getIcon(item.icon)}
                                                </span>
                                                {!isCollapsed && (
                                                    <span className="font-medium text-[13px] whitespace-nowrap">
                                                        {item.label}
                                                    </span>
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })
                            ) : (

                                <li className="px-2 my-1">
                                    { }
                                    <button
                                        onClick={() => toggleSection(section)}
                                        className={`w-full py-3 ${isCollapsed ? 'px-2 justify-center' : 'px-3'} flex items-center transition-all duration-300 text-white/75 hover:text-white hover:bg-light-navy/50 rounded-md ${isSectionActive(items) ? 'text-white bg-light-navy' : ''
                                            }`}
                                        title={isCollapsed ? sectionDisplayNames[section] || section : ''}
                                    >
                                        <span className={`${isCollapsed ? '' : 'mr-3'} w-5 text-center opacity-90`}>
                                            {getSectionIcon(section)}
                                        </span>
                                        {!isCollapsed && (
                                            <>
                                                <span className="font-medium text-[13px] whitespace-nowrap flex-1 text-left">
                                                    {sectionDisplayNames[section] || section}
                                                </span>
                                                <span className="ml-2 transition-transform duration-200">
                                                    {expandedSections[section] ? (
                                                        <FaChevronDown className="w-3 h-3" />
                                                    ) : (
                                                        <FaChevronRight className="w-3 h-3" />
                                                    )}
                                                </span>
                                            </>
                                        )}
                                    </button>

                                    { }
                                    <div
                                        className={`overflow-hidden transition-all duration-300 ease-in-out ${(expandedSections[section] || isCollapsed) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                            }`}
                                    >
                                        <ul className={`${isCollapsed ? 'mt-1' : 'mt-1 ml-2'} space-y-1`}>
                                            {items.map((item) => {
                                                const isActive = isActiveRoute(item.path);
                                                return (
                                                    <li key={item.path}>
                                                        <Link
                                                            to={item.path}
                                                            className={`py-2 ${isCollapsed ? 'px-2 justify-center' : 'px-3'} flex items-center transition-all duration-300 text-white/60 hover:text-white hover:bg-light-navy/70 rounded-md ${isActive ? 'text-white bg-light-navy border-l-4 border-l-coral-red' : 'border-l-2 border-transparent hover:border-l-white/20'
                                                                }`}
                                                            onClick={isMobile && toggleSidebar ? toggleSidebar : undefined}
                                                            title={isCollapsed ? item.label : ''}
                                                        >
                                                            <span className={`${isCollapsed ? '' : 'mr-3'} w-5 text-center opacity-80`}>
                                                                {getIcon(item.icon)}
                                                            </span>
                                                            {!isCollapsed && (
                                                                <span className="font-medium text-[12px] whitespace-nowrap">
                                                                    {item.label}
                                                                </span>
                                                            )}
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </li>
                            )}
                        </React.Fragment>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Sidebar;