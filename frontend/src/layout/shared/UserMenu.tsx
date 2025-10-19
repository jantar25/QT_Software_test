import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { ROUTES } from '../../config/routes';
import useClickOutside from '../../hooks/useClickOutside';
import authService from '../../services/authService';

const UserMenu: React.FC = () => {
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
    const navigate = useNavigate();

    const user = {
        firstName: 'B.',
        lastName: 'Gloire',
        role: 'Admin',
    };

    useClickOutside(dropdownRef, () => {
        setShowUserDropdown(false);
    });

    const handleLogout = () => {
        authService.removeToken();
        navigate(ROUTES.LOGIN);
    };

    const toggleUserDropdown = () => {
        setShowUserDropdown(!showUserDropdown);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <UserButton user={user} onClick={toggleUserDropdown} />

            {showUserDropdown && <UserDropdown onClose={() => setShowUserDropdown(false)} onLogout={handleLogout} />}
        </div>
    );
};

interface UserButtonProps {
    user: {
        firstName: string;
        lastName: string;
        role: string;
    };
    onClick: () => void;
}

const UserButton: React.FC<UserButtonProps> = ({ user, onClick }) => (
    <button className="flex items-center text-decoration-none" onClick={onClick} data-testid="user-button">
        <div className="mr-2 text-end hidden sm:block">
            <div className="font-bold text-green-500 text-sm">
                {user.firstName} {user.lastName}
            </div>
            <div className="text-xs text-light-navy">{user.role}</div>
        </div>
        <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center text-white">
            <FaUserCircle className="w-4 h-4" />
        </div>
    </button>
);

interface UserDropdownProps {
    onClose: () => void;
    onLogout: () => void;
}

const UserDropdown: React.FC<UserDropdownProps> = ({ onClose, onLogout }) => (
    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
        <Link to={ROUTES.PROFILE} className="flex items-center px-4 py-2 text-xs text-gray-700 hover:bg-light-gray" onClick={onClose}>
            <FaUserCircle className="w-3 h-3 mr-2" />
            My Profile
        </Link>
        <Link to={ROUTES.SETTINGS} className="flex items-center px-4 py-2 text-xs text-gray-700 hover:bg-light-gray" onClick={onClose}>
            <FaCog className="w-3 h-3 mr-2" />
            Settings
        </Link>
        <hr className="my-1 border-gray-200" />
        <button className="flex items-center px-4 py-2 text-xs text-red-500 hover:bg-light-gray w-full text-left cursor-pointer" onClick={onLogout}>
            <FaSignOutAlt className="w-3 h-3 mr-2" />
            Sign Out
        </button>
    </div>
);

export default UserMenu;