interface Destination {
    destination?: string;
    cityName?: string;
}

interface BookingGrowthItem {
    startDate?: string;
    endDate?: string;
}

export const getDestinationInitial = (destination: Destination): string => {
    if (destination.destination && destination.destination.length <= 3) {
        return destination.destination;
    }
    return destination.cityName ? destination.cityName.charAt(0) : 'D';
};
export const formatPeriodLabel = (startDate: string, _endDate: string, viewMode: string): string => {
    const start = new Date(startDate);

    if (viewMode === 'YEARLY') {
        return start.getFullYear().toString();
    } else if (viewMode === 'QUARTERLY') {
        const quarter = Math.floor(start.getMonth() / 3) + 1;
        return `Q${quarter} ${start.getFullYear()}`;
    } else {
        return start.toLocaleString('default', { month: 'short', year: 'numeric' });
    }
};

export const generatePeriodLabel = (item: BookingGrowthItem, index: number, viewMode: string) => {
    if (!item.startDate || !item.endDate) {
        return `P${index + 1}`;
    }

    const startDate = new Date(item.startDate);

    switch (viewMode) {
        case 'YEARLY':
            return `${startDate.getFullYear()}`;
        case 'QUARTERLY':
            const quarter = Math.floor(startDate.getMonth() / 3) + 1;
            return `Q${quarter}`;
        default:
            return startDate.toLocaleString('default', { month: 'short' });
    }
};

export const formatDate = (dateInput: Date | string) => {
  const date = new Date(dateInput);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  const options:Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-GB', options);
}

export const displayUserRole = (role: string) => {
  switch (role) {
    case 'admin':
      return 'Administrator';
    case 'user':
      return 'User';
    default:
      return 'Viewer';
  }
}