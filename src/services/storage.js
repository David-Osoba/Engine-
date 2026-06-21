import { workoutData } from '../data/workoutData';

const STORAGE_KEY = 'engine_room_workout_history';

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

// Toggle completion for a specific exercise on a specific date
export function toggleExerciseCompletion(history, dateStr, monthId, dayId, exerciseIndex) {
  const updated = { ...history };
  if (!updated[dateStr]) {
    updated[dateStr] = {};
  }

  const key = `${monthId}-${dayId}-${exerciseIndex}`;
  updated[dateStr][key] = !updated[dateStr][key];

  // Clean up empty objects
  if (!updated[dateStr][key]) {
    delete updated[dateStr][key];
  }
  if (Object.keys(updated[dateStr]).length === 0) {
    delete updated[dateStr];
  }

  saveHistory(updated);
  return updated;
}

// Calculate the number of total exercises for a given month and day ID
function getTotalExercisesForDay(monthId, dayId) {
  const month = workoutData.months.find(m => m.id === monthId);
  if (!month) return 0;
  const day = month.days.find(d => d.id === dayId);
  return day ? day.exercises.length : 0;
}

// Determine status of a date: 'completed', 'partial', or 'none'
export function getDateCompletionStatus(history, dateStr) {
  const dayLogs = history[dateStr];
  if (!dayLogs || Object.keys(dayLogs).length === 0) {
    return 'none';
  }

  // Parse keys to find active month and day (e.g. "1-2-3" -> monthId=1, dayId=2)
  // We can group completions by month-day combo
  const combos = {};
  Object.keys(dayLogs).forEach(key => {
    const parts = key.split('-');
    if (parts.length >= 2) {
      const comboKey = `${parts[0]}-${parts[1]}`;
      combos[comboKey] = (combos[comboKey] || 0) + 1;
    }
  });

  // Check if any combo is fully completed
  let isAnyFull = false;
  let isAnyPartial = false;

  Object.entries(combos).forEach(([comboKey, completedCount]) => {
    const [mId, dId] = comboKey.split('-').map(Number);
    const total = getTotalExercisesForDay(mId, dId);
    if (total > 0) {
      if (completedCount >= total) {
        isAnyFull = true;
      } else if (completedCount > 0) {
        isAnyPartial = true;
      }
    }
  });

  if (isAnyFull) return 'completed';
  if (isAnyPartial) return 'partial';
  return 'none';
}

// Walk backwards day by day to calculate streak.
// A day counts toward the streak if it has at least one completed exercise.
export function calculateStreak(history) {
  let streak = 0;
  const today = new Date();
  
  // Helper to subtract days
  const subtractDays = (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() - days);
    return result;
  };

  const todayStr = getLocalDateString(today);
  const yesterdayStr = getLocalDateString(subtractDays(today, 1));

  const hasTodayCompletions = history[todayStr] && Object.keys(history[todayStr]).length > 0;
  const hasYesterdayCompletions = history[yesterdayStr] && Object.keys(history[yesterdayStr]).length > 0;

  if (!hasTodayCompletions && !hasYesterdayCompletions) {
    return 0;
  }

  // Start walking backward from today or yesterday
  let checkDate = hasTodayCompletions ? today : subtractDays(today, 1);

  while (true) {
    const checkStr = getLocalDateString(checkDate);
    const completions = history[checkStr];
    
    if (completions && Object.keys(completions).length > 0) {
      streak++;
      checkDate = subtractDays(checkDate, 1);
    } else {
      break;
    }
  }

  return streak;
}

// Generate last 7 days of history, including weekday, date number, and status
export function get7DayHistory(history) {
  const days = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    const dateStr = getLocalDateString(date);
    const status = getDateCompletionStatus(history, dateStr);
    const isToday = i === 0;

    // Get weekday single letter (e.g. M, T, W)
    const weekday = date.toLocaleDateString('en-US', { weekday: 'narrow' });

    days.push({
      dateStr,
      weekday,
      dayNum: date.getDate(),
      status,
      isToday
    });
  }

  return days;
}
