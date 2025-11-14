import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getTimerValue, saveTimerValue, addHistoryRecord } from '../services/storage.js';
import '../styles/Timer.css';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Load timer value on mount
  useEffect(() => {
    const loadTimer = async () => {
      const savedSeconds = await getTimerValue();
      setSeconds(savedSeconds);
    };
    loadTimer();
  }, []);

  // Handle timer tick
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          const newSeconds = prev + 1;
          saveTimerValue(newSeconds);
          return newSeconds;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    if (isRunning) {
      setIsRunning(false);
    }
  };

  const handleReset = async () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    // Save current time to history before resetting
    if (seconds > 0) {
      await addHistoryRecord(seconds);
    }
    setSeconds(0);
    await saveTimerValue(0);
  };

  // Format seconds to HH:MM:SS
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="timer-container">
      <div className="timer-card">
        <h1>Simple Timer</h1>
        
        <div className="timer-display">
          <div className="time">{formatTime(seconds)}</div>
          <div className="seconds-label">Elapsed Time</div>
        </div>

        <div className="button-group">
          <button 
            className="btn btn-start" 
            onClick={handleStart}
            disabled={isRunning}
          >
            ▶ Bắt đầu
          </button>
          
          <button 
            className="btn btn-pause" 
            onClick={handlePause}
            disabled={!isRunning}
          >
            ⏸ Tạm dừng
          </button>
          
          <button 
            className="btn btn-reset" 
            onClick={handleReset}
          >
            🔄 Đặt lại
          </button>
        </div>

        <Link to="/history" className="btn btn-history">
          📋 Xem Lịch sử
        </Link>
      </div>
    </div>
  );
}
