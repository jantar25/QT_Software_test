import { useState, useEffect } from 'react';

interface ResponsiveDimensions {
    width: number;
    height: number;
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
}

export const useResponsiveDimensions = (): ResponsiveDimensions => {
    const [dimensions, setDimensions] = useState<ResponsiveDimensions>(() => {
        if (typeof window === 'undefined') {
            return {
                width: 1024,
                height: 768,
                isMobile: false,
                isTablet: false,
                isDesktop: true,
            };
        }

        const width = window.innerWidth;
        const height = window.innerHeight;

        return {
            width,
            height,
            isMobile: width < 640,
            isTablet: width >= 640 && width < 1024,
            isDesktop: width >= 1024,
        };
    });

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            setDimensions({
                width,
                height,
                isMobile: width < 640,
                isTablet: width >= 640 && width < 1024,
                isDesktop: width >= 1024,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return dimensions;
};