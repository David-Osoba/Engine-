import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Square, RotateCcw, Activity, Clock, List, Calendar, ChevronRight } from 'lucide-react';
import { workoutData } from './data/workoutData';
import {
  loadHistory,
  getLocalDateString,
  getDayInSchedule,
  getSessionType,
  logSet,
  getStartDate
} from './services/storage';

function App() {
  const [history, setHistory] = useState(() => loadHistory());
  const [view, setView] = useState('today'); // 'today' or 'history'
  
  const todayStr = getLocalDateString(new Date());
  const dayNum = getDayInSchedule(todayStr);
  const sessionType = getSessionType(todayStr);
  const isRestDay = sessionType === 'Rest' || sessionType === 'Active Recovery';

  const exercises = !isRestDay ? workoutData.templates[sessionType] : [];

  // Local state for draft inputs: { [exerciseName]: { l1, r1, l2, r2, l3, r3 } }
  const [draftSets, setDraftSets] = useState({});

  // Timer State (Bottom Sticky Bar)
  const [timerState, setTimerState] = useState({
    isActive: false,
    remaining: 0,
    duration: 90 // Default 90s rest
  });

  // Handle timer countdown
  useEffect(() => {
    let interval = null;
    if (timerState.isActive && timerState.remaining > 0) {
      interval = setInterval(() => {
        setTimerState(prev => {
          if (prev.remaining <= 1) {
            clearInterval(interval);
            return { ...prev, remaining: 0, isActive: false };
          }
          return { ...prev, remaining: prev.remaining - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerState.isActive, timerState.remaining]);

  const startRestTimer = (seconds = 90) => {
    setTimerState({
      isActive: true,
      remaining: seconds,
      duration: seconds
    });
  };

  const handleDraftChange = (exName, field, value) => {
    setDraftSets(prev => ({
      ...prev,
      [exName]: {
        ...(prev[exName] || {}),
        [field]: value
      }
    }));
  };

  const handleAddSet = (ex) => {
    const draft = draftSets[ex.name] || {};
    // Depending on type, log differently
    let setDetails = {};
    if (ex.type === 'hold') {
      setDetails = {
        h1: draft.h1 || '',
        h2: draft.h2 || '',
        h3: draft.h3 || ''
      };
    } else {
      setDetails = {
        l1: draft.l1 || '', r1: draft.r1 || '',
        l2: draft.l2 || '', r2: draft.r2 || '',
        l3: draft.l3 !== undefined ? draft.l3 : 'BW', r3: draft.r3 || ''
      };
    }

    const newHistory = logSet(history, todayStr, ex.name, setDetails);
    setHistory(newHistory);

    // Clear draft
    setDraftSets(prev => {
      const next = { ...prev };
      delete next[ex.name];
      return next;
    });

    // Start rest timer
    startRestTimer(timerState.duration);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app-container">
      {/* Sticky Header */}
      <header className="sticky-header">
        <div className="header-row">
          <div>
            <div className="eyebrow">SST TRACKER</div>
            <h1 className="app-title">Engine Room</h1>
          </div>
          <div className="view-toggles">
            <button 
              className={`toggle-btn ${view === 'today' ? 'active' : ''}`}
              onClick={() => setView('today')}
            >
              Today
            </button>
            <button 
              className={`toggle-btn ${view === 'history' ? 'active' : ''}`}
              onClick={() => setView('history')}
            >
              History
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {view === 'today' && (
          <div className="today-view">
            <div className="session-header-card">
              <div className="eyebrow">Day {dayNum} of 7 • {todayStr}</div>
              <h2 className="session-title">{sessionType}</h2>
            </div>

            {isRestDay ? (
              <div className="rest-day-card">
                <Activity size={48} className="rest-icon" />
                <h3>Recovery Day</h3>
                <p>Take it easy today. Rest or do some light active recovery.</p>
              </div>
            ) : (
              <div className="exercise-list">
                {exercises.map((ex, idx) => {
                  const draft = draftSets[ex.name] || {};
                  const loggedSets = history[todayStr]?.[ex.name] || [];

                  return (
                    <div key={idx} className="exercise-card">
                      <div className="ex-header">
                        <span className="ex-name">{ex.name}</span>
                        <span className="ex-sets-count">{loggedSets.length} sets logged</span>
                      </div>

                      {/* Logged Sets History (for today) */}
                      {loggedSets.length > 0 && (
                        <div className="logged-sets">
                          {loggedSets.map((set, i) => (
                            <div key={i} className="logged-set-row">
                              <span className="set-num">S{i + 1}</span>
                              {ex.type === 'hold' ? (
                                <span className="set-data">
                                  {set.h1}s • {set.h2}s • {set.h3}s
                                </span>
                              ) : (
                                <span className="set-data">
                                  {set.l1 || '-'}×{set.r1 || '-'} • {set.l2 || '-'}×{set.r2 || '-'} • {set.l3 || '-'}×{set.r3 || '-'}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 3-Stage Input Form */}
                      <div className="stack-inputs">
                        {ex.type === 'hold' ? (
                          <>
                            <div className="stage-row">
                              <span className="stage-label">1</span>
                              <input type="number" placeholder="Secs" value={draft.h1 || ''} onChange={e => handleDraftChange(ex.name, 'h1', e.target.value)} />
                            </div>
                            <div className="stage-row">
                              <span className="stage-label">2</span>
                              <input type="number" placeholder="Secs" value={draft.h2 || ''} onChange={e => handleDraftChange(ex.name, 'h2', e.target.value)} />
                            </div>
                            <div className="stage-row">
                              <span className="stage-label">3</span>
                              <input type="number" placeholder="Secs" value={draft.h3 || ''} onChange={e => handleDraftChange(ex.name, 'h3', e.target.value)} />
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="stage-row">
                              <span className="stage-label">1</span>
                              <input type="text" placeholder="kg/lbs" value={draft.l1 || ''} onChange={e => handleDraftChange(ex.name, 'l1', e.target.value)} />
                              <input type="number" placeholder="Reps" value={draft.r1 || ''} onChange={e => handleDraftChange(ex.name, 'r1', e.target.value)} />
                            </div>
                            <div className="stage-row">
                              <span className="stage-label">2</span>
                              <input type="text" placeholder="kg/lbs" value={draft.l2 || ''} onChange={e => handleDraftChange(ex.name, 'l2', e.target.value)} />
                              <input type="number" placeholder="Reps" value={draft.r2 || ''} onChange={e => handleDraftChange(ex.name, 'r2', e.target.value)} />
                            </div>
                            <div className="stage-row">
                              <span className="stage-label">3</span>
                              <input type="text" placeholder="BW" value={draft.l3 !== undefined ? draft.l3 : 'BW'} onChange={e => handleDraftChange(ex.name, 'l3', e.target.value)} />
                              <input type="number" placeholder="Reps" value={draft.r3 || ''} onChange={e => handleDraftChange(ex.name, 'r3', e.target.value)} />
                            </div>
                          </>
                        )}
                      </div>

                      <button className="add-set-btn" onClick={() => handleAddSet(ex)}>
                        + Add Set
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {view === 'history' && (
          <div className="history-view">
            <h2 className="history-title">Workout History</h2>
            {Object.keys(history).length === 0 ? (
              <p className="no-history">No workouts logged yet.</p>
            ) : (
              <div className="history-list">
                {Object.keys(history)
                  .sort((a, b) => new Date(b) - new Date(a))
                  .map(date => {
                    const dayLogs = history[date];
                    return (
                      <div key={date} className="history-date-card">
                        <div className="hist-date-header">
                          <Calendar size={14} />
                          <span>{date}</span>
                        </div>
                        {Object.entries(dayLogs).map(([exName, sets]) => (
                          <div key={exName} className="hist-ex-row">
                            <span className="hist-ex-name">{exName}</span>
                            <div className="hist-ex-sets">
                              {sets.map((s, i) => (
                                <div key={i} className="hist-set-line">
                                  {s.h1 !== undefined 
                                    ? `S${i+1}: ${s.h1 || 0}s, ${s.h2 || 0}s, ${s.h3 || 0}s`
                                    : `S${i+1}: ${s.l1 || '-'}x${s.r1 || '-'}, ${s.l2 || '-'}x${s.r2 || '-'}, ${s.l3 || '-'}x${s.r3 || '-'}`
                                  }
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Rest Timer */}
      {(timerState.isActive || timerState.remaining === 0) && (
        <div className={`floating-timer ${timerState.remaining === 0 ? 'done' : ''}`}>
          <div className="timer-info">
            <Clock size={16} />
            <span className="timer-text">
              {timerState.remaining === 0 ? 'Rest Complete' : `Rest: ${formatTime(timerState.remaining)}`}
            </span>
          </div>
          <div className="timer-controls">
            {timerState.remaining === 0 ? (
              <button className="timer-btn close" onClick={() => setTimerState(prev => ({ ...prev, isActive: false, remaining: -1 }))}>
                <X size={16} />
              </button>
            ) : (
              <>
                <button className="timer-btn" onClick={() => setTimerState(prev => ({ ...prev, duration: prev.duration + 30, remaining: prev.remaining + 30 }))}>
                  +30s
                </button>
                <button className="timer-btn" onClick={() => setTimerState(prev => ({ ...prev, isActive: false, remaining: 0 }))}>
                  Skip
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
