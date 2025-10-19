import React from 'react';
import { FaArrowLeft } from 'react-icons/fa6';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    actions?: React.ReactNode;
    onBack?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, actions, onBack }) => {
    return (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5">
            <div className="flex items-center gap-2">
                {onBack && (
                    <button
                        onClick={onBack}
                        className="p-1 rounded-full hover:bg-gray-100 transition"
                        aria-label="Go back"
                    >
                        <FaArrowLeft className="w-5 h-5 text-gray-900" />
                    </button>
                )}
                <div className="flex flex-col">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h2>
                    {subtitle && <p className="ttext-sm sm:text-base text-gray-500 mt-1">{subtitle}</p>}
                </div>
            </div>
            {actions && (
                <div className="mt-3 sm:mt-0 flex flex-wrap gap-2">
                    {actions}
                </div>
            )}
        </div>
    );
};

export default PageHeader;