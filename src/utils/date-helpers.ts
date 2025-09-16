// Date and time utility functions
import { format, formatDistanceToNow, isToday, isTomorrow, parseISO } from 'date-fns';

/**
 * Format date according to SLA guidelines
 * Example: "Jun 10", "Today", "Tomorrow"
 */
export const formatSLADate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (isToday(dateObj)) {
    return 'Today';
  }
  
  if (isTomorrow(dateObj)) {
    return 'Tomorrow';
  }
  
  return format(dateObj, 'MMM d');
};

/**
 * Format date with time for SLA deadlines
 * Example: "Today 4:00 PM", "Jun 10 2:30 PM"
 */
export const formatSLADeadline = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (isToday(dateObj)) {
    return `Today ${format(dateObj, 'h:mm a')}`;
  }
  
  if (isTomorrow(dateObj)) {
    return `Tomorrow ${format(dateObj, 'h:mm a')}`;
  }
  
  return format(dateObj, 'MMM d h:mm a');
};

/**
 * Get relative time from now
 * Example: "2 hours ago", "in 3 minutes"
 */
export const getRelativeTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
};

/**
 * Calculate time difference in minutes
 */
export const getTimeDifferenceInMinutes = (
  startDate: Date | string,
  endDate: Date | string = new Date()
): number => {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  
  return Math.floor((end.getTime() - start.getTime()) / (1000 * 60));
};

/**
 * Check if a date is in the past
 */
export const isPastDate = (date: Date | string): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateObj < new Date();
};

/**
 * Check if a date is within the next N hours
 */
export const isWithinHours = (date: Date | string, hours: number): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const futureDate = new Date();
  futureDate.setHours(futureDate.getHours() + hours);
  
  return dateObj <= futureDate && dateObj >= new Date();
};

/**
 * Format duration in minutes to human readable format
 */
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  } else if (minutes < 1440) { // less than 24 hours
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (remainingMinutes === 0) {
      return `${hours}h`;
    }
    return `${hours}h ${remainingMinutes}m`;
  } else {
    const days = Math.floor(minutes / 1440);
    const remainingHours = Math.floor((minutes % 1440) / 60);
    if (remainingHours === 0) {
      return `${days}d`;
    }
    return `${days}d ${remainingHours}h`;
  }
};

/**
 * Get business hours difference (excluding weekends and after hours)
 */
export const getBusinessHoursDifference = (
  startDate: Date | string,
  endDate: Date | string = new Date(),
  businessHours: { start: number; end: number } = { start: 9, end: 17 }
): number => {
  // This is a simplified calculation - in a real app you'd want a more robust business hours calculator
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  
  const totalMinutes = getTimeDifferenceInMinutes(start, end);
  
  // Rough approximation: assume 8 business hours per day (9 AM - 5 PM)
  const businessHoursPerDay = businessHours.end - businessHours.start;
  const businessMinutesPerDay = businessHoursPerDay * 60;
  
  // Simple calculation - in reality you'd need to account for weekends and holidays
  const businessDaysFactor = businessMinutesPerDay / (24 * 60); // ~0.33 for 8/24 hours
  
  return Math.floor(totalMinutes * businessDaysFactor);
};

/**
 * Check if current time is within business hours
 */
export const isBusinessHours = (
  businessHours: { start: number; end: number } = { start: 9, end: 17 }
): boolean => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentDay = now.getDay();
  
  // Weekend check (0 = Sunday, 6 = Saturday)
  if (currentDay === 0 || currentDay === 6) {
    return false;
  }
  
  return currentHour >= businessHours.start && currentHour < businessHours.end;
};