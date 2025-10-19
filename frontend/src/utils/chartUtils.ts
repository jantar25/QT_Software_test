interface BarConfig {
    size: number;
    gap: number;
    categoryGap: string;
}

interface ChartMargins {
    top: number;
    right: number;
    left: number;
    bottom: number;
}

export const getBarConfig = (dataLength: number, isMobile: boolean): BarConfig => {
    if (dataLength > 8) {
        return {
            size: isMobile ? 6 : 10,
            gap: 2,
            categoryGap: isMobile ? '12%' : '10%',
        };
    }

    if (dataLength > 6) {
        return {
            size: isMobile ? 8 : 12,
            gap: 3,
            categoryGap: isMobile ? '15%' : '12%',
        };
    }

    return {
        size: isMobile ? 10 : 13,
        gap: 4,
        categoryGap: isMobile ? '18%' : '15%',
    };
};

export const getChartMargins = (isMobile: boolean): ChartMargins => ({
    top: 10,
    right: isMobile ? 10 : 20,
    left: isMobile ? 5 : 15,
    bottom: 30,
});

export const getActiveCategories = (analyticsData: any[], categoryConfig: any[]) => {
    const categoryHasData = {
        Issued: analyticsData.some(item => item.issuedBookings > 0),
        Reserved: analyticsData.some(item => item.reservedBookings > 0),
        Cancelled: analyticsData.some(item => item.cancelledBookings > 0),
        Failed: analyticsData.some(item => item.failedBookings > 0),
    };

    return categoryConfig.filter(category => categoryHasData[category.dataKey as keyof typeof categoryHasData]);
};