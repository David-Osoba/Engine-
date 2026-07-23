import { workoutData } from '../data/workoutData';

const STORAGE_KEY = 'engine_room_sst_history';
const START_DATE_KEY = 'engine_room_start_date';

// Helper to format Date object to YYYY-MM-DD in local time
export function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Load history from localStorage
export function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Error loading workout history', e);
    return {};
  }
}

// Save history to localStorage
export function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (e) {
    console.error('Error saving workout history', e);
  }
}

// Get or initialize the start date for the 7-day cycle
export function getStartDate() {
  let startDate = localStorage.getItem(START_DATE_KEY);
  if (!startDate) {
    startDate = getLocalDateString(new Date());
    localStorage.setItem(START_DATE_KEY, startDate);
  }
  return startDate;
}

// Determine what day of the 7-day schedule we are on (1-7)
export function getDayInSchedule(dateStr) {
  const startDateStr = getStartDate();
  const start = new Date(startDateStr);
  const current = new Date(dateStr);
  
  // Calculate difference in days (ignoring timezones by using UTC math on YYYY-MM-DD strings)
  const msPerDay = 1000 * 60 * 60 * 24;
  const startUTC = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const currentUTC = Date.UTC(current.getFullYear(), current.getMonth(), current.getDate());
  
  const diffDays = Math.floor((currentUTC - startUTC) / msPerDay);
  
  // If user views a date before start date, we just clamp to day 1 for simplicity or extrapolate backwards.
  // We'll just extrapolate forwards.
  if (diffDays < 0) return 1;
  
  // Day 1 is index 0 in diffDays
  // Modulo 7 to get cycle day, +1 to make it 1-7
  return (diffDays % 7) + 1;
}

// Get the session template name for a given date
export function getSessionType(dateStr) {
  const dayNum = getDayInSchedule(dateStr);
  // schedule array is 0-indexed, so dayNum 1 corresponds to index 0
  return workoutData.schedule[dayNum - 1];
}

// Log a completed set for an exercise
export function logSet(history, dateStr, exerciseName, setDetails) {
  const updated = { ...history };
  if (!updated[dateStr]) {
    updated[dateStr] = {};
  }
  if (!updated[dateStr][exerciseName]) {
    updated[dateStr][exerciseName] = [];
  }
  
  // setDetails should be an object like { load1, reps1, load2, reps2, load3, reps3 }
  updated[dateStr][exerciseName].push(setDetails);
  
  saveHistory(updated);
  return updated;
}
