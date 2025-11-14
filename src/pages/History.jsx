import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getHistory, clearHistory } from '../services/storage.js';
import '../styles/History.css';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    const historyData = await getHistory();
    setHistory(historyData);
    setLoading(false);
  };

  const handleClearHistory = async () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử?')) {
      await clearHistory();
      setHistory([]);
    }
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleString('vi-VN');
    } catch (error) {
      return isoString;
    }
  };

  return (
    <div className="history-container">
      <div className="history-card">
        <h1>📋 Lịch sử Timer</h1>

        {loading ? (
          <div className="loading">Đang tải...</div>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <p>Chưa có lịch sử nào</p>
            <p className="empty-hint">Bấm "Đặt lại" trong Timer để tạo lịch sử</p>
          </div>
        ) : (
          <>
            <div className="history-list">
              {history.map((record, index) => (
                <div key={record.id} className="history-item">
                  <div className="item-number">#{history.length - index}</div>
                  <div className="item-content">
                    <div className="item-time">{formatTime(record.seconds)}</div>
                    <div className="item-date">{formatDate(record.timestamp)}</div>
                  </div>
                </div>
              ))}
            </div>

            <button 
              className="btn btn-danger" 
              onClick={handleClearHistory}
            >
              🗑 Xóa toàn bộ
            </button>
          </>
        )}

        <Link to="/" className="btn btn-back">
          ← Quay lại Timer
        </Link>
      </div>
    </div>
  );
}
