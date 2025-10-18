import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { COLORS } from '../../utils/Colors';

const NotFound: React.FC = () => {
    const navigate = useNavigate();
    const [pageHeight, setPageHeight] = useState('100%');

    useEffect(() => {
        updateHeight();

        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    const updateHeight = () => {
        const mainContentHeight = window.innerHeight - 130;
        setPageHeight(`${mainContentHeight}px`);
    };

    return (
        <div className='py-4 max-w-full overflow-hidden ml-16 md:ml-0'>

            <div className="flex items-center justify-center w-full mx-auto" style={{ height: pageHeight }}>
                <div className="max-w-md w-full text-center px-4">
                    <div className="mb-8">
                        <h1 className="text-9xl font-bold text-primary-navy">404</h1>
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-coral-red text-white text-4xl font-bold mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
                        <p className="text-gray-600 mb-6">The page you're looking for doesn't exist or has been moved.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button onClick={() => navigate(-1)} className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                                Go Back
                            </button>
                            <Link
                              to={ROUTES.DASHBOARD}
                              className="px-6 py-2 bg-primary-navy text-white rounded-lg font-medium transition-colors"
                              style={{
                                background: COLORS.Brand,
                                borderRadius: 10,
                                border: "none",
                              }}
                            >
                                Back to Dashboard
                            </Link>
                        </div>
                    </div>

                    <div className="text-gray-500 text-sm">If you believe this is an error, please contact the administrator.</div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;