import { Preferences } from '@capacitor/preferences';

const TIMER_KEY = 'timer_value';
const HISTORY_KEY = 'timer_history';

// Timer storage
export async function getTimerValue() {
  try {
    const { value } = await Preferences.get({ key: TIMER_KEY });
    return value ? parseInt(value, 10) : 0;
  } catch (error) {
    console.error('Error getting timer value:', error);
    return 0;
  }
}

export async function saveTimerValue(seconds) {
  try {
    await Preferences.set({
      key: TIMER_KEY,
      value: String(seconds),
    });
  } catch (error) {
    console.error('Error saving timer value:', error);
  }
}

// History storage
export async function getHistory() {
  try {
    const { value } = await Preferences.get({ key: HISTORY_KEY });
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
}

export async function saveHistory(history) {
  try {
    await Preferences.set({
      key: HISTORY_KEY,
      value: JSON.stringify(history),
    });
  } catch (error) {
    console.error('Error saving history:', error);
  }
}

export async function addHistoryRecord(seconds) {
  try {
    const history = await getHistory();
    const record = {
      id: Date.now(),
      seconds: seconds,
      timestamp: new Date().toISOString(),
    };
    history.push(record);
    await saveHistory(history);
    return record;
  } catch (error) {
    console.error('Error adding history record:', error);
  }
}

export async function clearHistory() {
  try {
    await Preferences.set({
      key: HISTORY_KEY,
      value: JSON.stringify([]),
    });
  } catch (error) {
    console.error('Error clearing history:', error);
  }
}

