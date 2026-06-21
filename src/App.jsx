import React, { useState, useEffect } from 'react';
import { Flame, X } from 'lucide-react';
import { workoutData } from './data/workoutData';
import {
  loadHistory,
  toggleExerciseCompletion,
  calculateStreak,
  get7DayHistory,
  getLocalDateString,
  getDateCompletionStatus
} from './services/storage';

function App() {
  // Persistence state
  const [history, setHistory] = useState(() => loadHistory());
  const [selectedDateStr, setSelectedDateStr] = useState(() => getLocalDateString(new Date()));

  // Active workout views
  const [activeMonthId, setActiveMonthId] = useState(1);
  const [activeDayId, setActiveDayId] = useState(1);

  // Timer modal state
  const [timerState, setTimerState] = useState({
    isOpen: false,
    exerciseName: '',
    duration: 0,
    remaining: 0,
    isRunning: false
  });

  // Automatically switch active month and day based on selected date's history
  // If the user selects a past date, try to find what month and day they were logging on that date
  useEffect(() => {
    const dayLogs = history[selectedDateStr];
    if (dayLogs && Object.keys(dayLogs).length > 0) {
      // Find the first key and parse monthId/dayId
      const firstKey = Object.keys(dayLogs)[0];
      const parts = firstKey.split('-');
      if (parts.length >= 2) {
        setActiveMonthId(Number(parts[0]));
        setActiveDayId(Number(parts[1]));
      }
    }
  }, [selectedDateStr, history]);

  // Derive current month and day configurations
  const currentMonth = workoutData.months.find(m => m.id === activeMonthId) || workoutData.months[0];
  const currentDay = currentMonth.days.find(d => d.id === activeDayId) || currentMonth.days[0];
  const monthAccent = currentMonth.accentColor;

  // Calculate streak from history
  const streak = calculateStreak(history);

  // Generate 7-day history strip data
  const historyStrip = get7DayHistory(history);

  // Fetch completions for the selected date
  const selectedDayCompletions = history[selectedDateStr] || {};

  // Count completions for the active exercises on the selected date
  const activeExercises = currentDay.exercises;
  const completedCount = activeExercises.reduce((count, _, index) => {
    const key = `${activeMonthId}-${activeDayId}-${index}`;
    return selectedDayCompletions[key] ? count + 1 : count;
  }, 0);

  const totalExercises = activeExercises.length;
  const progressPercentage = totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;
  const isDayComplete = progressPercentage === 100;

  // Checkbox toggle handler
  const handleToggleExercise = (index) => {
    const updatedHistory = toggleExerciseCompletion(
      history,
      selectedDateStr,
      activeMonthId,
      activeDayId,
      index
    );
    setHistory(updatedHistory);
  };

  // Timer modal trigger
  const handleOpenTimer = (exerciseName, durationSeconds) => {
    setTimerState({
      isOpen: true,
      exerciseName,
      duration: durationSeconds,
      remaining: durationSeconds,
      isRunning: false
    });
  };

  // Timer ticker interval
  useEffect(() => {
    let interval = null;
    if (timerState.isOpen && timerState.isRunning && timerState.remaining > 0) {
      interval = setInterval(() => {
        setTimerState(prev => {
          if (prev.remaining <= 1) {
            clearInterval(interval);
            return { ...prev, remaining: 0, isRunning: false };
          }
          return { ...prev, remaining: prev.remaining - 1 };
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState.isOpen, timerState.isRunning, timerState.remaining]);

  // Timer Control Handlers
  const handleTimerPlayPause = () => {
    if (timerState.remaining === 0) {
      // Re-run timer if completed
      setTimerState(prev => ({
        ...prev,
        remaining: prev.duration,
        isRunning: true
      }));
    } else {
      setTimerState(prev => ({
        ...prev,
        isRunning: !prev.isRunning
      }));
    }
  };

  const handleTimerReset = () => {
    setTimerState(prev => ({
      ...prev,
      remaining: prev.duration,
      isRunning: false
    }));
  };

  const handleTimerClose = () => {
    setTimerState(prev => ({
      ...prev,
      isOpen: false,
      isRunning: false
    }));
  };

  // Helper: check if a date is today
  const todayStr = getLocalDateString(new Date());
  const isViewingToday = selectedDateStr === todayStr;

  // Render SVG Clock Icon matching the spec
  const renderClockIcon = () => (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block' }}>
      <circle cx="12" cy="13" r="8" />
      <polyline points="12 9 12 13 15 15" />
    </svg>
  );

  // Render Checkbox Checkmark Icon matching the spec
  const renderCheckmarkIcon = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#0A0A0C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  // Inline styling helper for month accents
  // Tints calculated based on month's accent color
  const dynamicStyles = {
    '--month-accent': monthAccent,
    '--month-accent-bg-subtle': `${monthAccent}22`, // ~13% opacity
    '--month-accent-bg-meta': `${monthAccent}44`, // ~27% opacity
    '--month-accent-bg-timer': `${monthAccent}1a`, // ~10% opacity
    '--month-accent-border-timer': `${monthAccent}44`, // ~27% opacity
  };

  return (
    <div className="app-container" style={dynamicStyles}>
      
      {/* Sticky Header */}
      <header className="sticky-header">
        <div className="header-row-1">
          <div>
            <div className="eyebrow" style={{ marginBottom: '2px' }}>RECOMP TRACKER</div>
            <h1 className="app-title">Engine Room</h1>
          </div>
          
          {/* Streak Flame Badge */}
          {streak > 0 && (
            <div className="streak-badge">
              <span className="streak-flame">
                <Flame size={16} fill="currentColor" stroke="none" />
              </span>
              <span>{streak}d</span>
            </div>
          )}
        </div>

        {/* 7-Day History Strip */}
        <div className="history-strip">
          {historyStrip.map((day) => {
            // Determine the highlight color of the box
            // If the day has completions, find out which month it belonged to, to color it accordingly
            let dayMonthAccent = monthAccent;
            const dayLogs = history[day.dateStr];
            if (dayLogs && Object.keys(dayLogs).length > 0) {
              const firstKey = Object.keys(dayLogs)[0];
              const parts = firstKey.split('-');
              if (parts.length >= 2) {
                const loggedMonthId = Number(parts[0]);
                const foundMonth = workoutData.months.find(m => m.id === loggedMonthId);
                if (foundMonth) dayMonthAccent = foundMonth.accentColor;
              }
            }

            const isBoxSelected = selectedDateStr === day.dateStr;

            return (
              <button
                key={day.dateStr}
                className="history-day"
                style={{
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  cursor: 'pointer',
                  // Map custom variables for each day cell
                  '--month-accent': dayMonthAccent,
                  '--month-accent-bg-subtle': `${dayMonthAccent}33` // ~20% opacity
                }}
                onClick={() => setSelectedDateStr(day.dateStr)}
                title={`View details for ${day.dateStr}`}
              >
                <span className="history-day-label">{day.weekday}</span>
                <span 
                  className={`history-day-box ${day.status} ${day.isToday ? 'today' : ''}`}
                  style={isBoxSelected ? { boxShadow: '0 0 0 1.5px #FFFFFF' } : {}}
                >
                  {day.dayNum}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        
        {/* Date Context Alert */}
        {!isViewingToday && (
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '8px 12px',
            marginBottom: '14px',
            fontSize: '12px',
            color: '#aaa',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>Viewing logs for <strong>{selectedDateStr}</strong></span>
            <button 
              onClick={() => setSelectedDateStr(todayStr)}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 700,
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
            >
              Back to Today
            </button>
          </div>
        )}

        {/* Month Tabs */}
        <div className="month-tabs">
          {workoutData.months.map(m => (
            <button
              key={m.id}
              className={`month-tab-btn ${activeMonthId === m.id ? 'active' : ''}`}
              style={{ '--month-accent': m.accentColor }}
              onClick={() => {
                setActiveMonthId(m.id);
                setActiveDayId(1); // Reset to Day 1 when switching months
              }}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Day Tabs */}
        <div className="day-tabs-container">
          <div className="day-tabs">
            {currentMonth.days.map(d => (
              <button
                key={d.id}
                className={`day-tab-btn ${activeDayId === d.id ? 'active' : ''}`}
                onClick={() => setActiveDayId(d.id)}
              >
                Day {d.id}
              </button>
            ))}
          </div>
        </div>

        {/* Day Header Card */}
        <div className="day-header-card">
          <div className="day-header-row">
            <div className="day-header-left">
              <span className="section-header" style={{ color: 'var(--month-accent)', marginBottom: '3px' }}>
                DAY {activeDayId}
              </span>
              <span className="day-title">{currentDay.name}</span>
            </div>
            <div className="day-header-right">
              <div className="progress-pct">{progressPercentage}%</div>
              <div className="progress-fraction">{completedCount}/{totalExercises}</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Exercise List */}
        <div className="exercise-list">
          {activeExercises.map((exercise, index) => {
            const exerciseKey = `${activeMonthId}-${activeDayId}-${index}`;
            const isCompleted = !!selectedDayCompletions[exerciseKey];

            return (
              <div 
                key={index} 
                className={`exercise-card ${isCompleted ? 'completed' : 'resting'}`}
              >
                {/* Checkbox */}
                <button
                  className={`checkbox-btn ${isCompleted ? 'checked' : ''}`}
                  onClick={() => handleToggleExercise(index)}
                  aria-label={isCompleted ? "Mark workout incomplete" : "Mark workout complete"}
                >
                  {isCompleted && renderCheckmarkIcon()}
                </button>

                {/* Info Text Block */}
                <div className="exercise-info">
                  <div className="exercise-name">{exercise.name}</div>
                  <div className="exercise-meta">{exercise.meta}</div>
                </div>

                {/* Timer Badge (optional) */}
                {exercise.timer && (
                  <button
                    className="timer-badge"
                    onClick={() => handleOpenTimer(exercise.name, exercise.timer)}
                  >
                    {renderClockIcon()}
                    <span>{exercise.timer}s</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Completion State Banner */}
        {isDayComplete && (
          <div className="completion-banner">
            <div className="completion-title">Session complete 🔥</div>
            <div className="completion-subtitle">Logged for today. Come back tomorrow.</div>
          </div>
        )}

      </main>

      {/* Timer Modal Overlay */}
      {timerState.isOpen && (
        <div className="timer-overlay">
          <div className="timer-modal">
            
            {/* Close Button */}
            <button 
              className="timer-close-btn"
              onClick={handleTimerClose}
              aria-label="Close timer"
            >
              <X size={16} />
            </button>

            <span className="timer-eyebrow">TIMER</span>
            <div className="timer-ex-name">{timerState.exerciseName}</div>

            {/* Circular Countdown */}
            <div className="countdown-container">
              <svg className="countdown-svg" viewBox="0 0 200 200">
                {/* Background circle track */}
                <circle 
                  className="svg-circle-bg"
                  cx="100" 
                  cy="100" 
                  r="88" 
                  strokeWidth="10"
                />
                
                {/* Active progress circle */}
                <circle 
                  className="svg-circle-progress"
                  cx="100" 
                  cy="100" 
                  r="88" 
                  strokeWidth="10"
                  stroke={timerState.remaining === 0 ? '#4A9B7F' : monthAccent}
                  strokeDasharray={2 * Math.PI * 88}
                  strokeDashoffset={
                    timerState.duration > 0
                      ? (2 * Math.PI * 88) * (1 - timerState.remaining / timerState.duration)
                      : 0
                  }
                  style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease' }}
                />
              </svg>
              
              <div className="countdown-text-box">
                <span 
                  className="countdown-number"
                  style={{ color: timerState.remaining === 0 ? '#4A9B7F' : '#FFFFFF' }}
                >
                  {timerState.remaining}
                </span>
                <span className="countdown-label">
                  {timerState.remaining === 0 ? 'DONE' : 'SECONDS'}
                </span>
              </div>
            </div>

            {/* Controls Row */}
            <div className="timer-controls">
              
              {/* Reset Button */}
              <button 
                className="control-btn-reset"
                onClick={handleTimerReset}
                title="Reset timer"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>

              {/* Play / Pause Button */}
              <button 
                className="control-btn-play"
                style={{ 
                  backgroundColor: timerState.remaining === 0 ? '#4A9B7F' : monthAccent,
                  boxShadow: `0 8px 24px ${timerState.remaining === 0 ? '#4A9B7F' : monthAccent}55`
                }}
                onClick={handleTimerPlayPause}
                title={timerState.isRunning ? "Pause" : "Play"}
              >
                {timerState.isRunning ? (
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Empty Spacer for Layout Balance */}
              <div className="timer-spacer" />
            </div>

            {/* Completion message */}
            {timerState.remaining === 0 && (
              <div className="completion-message">
                Set complete — nice work 💪
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default App;
