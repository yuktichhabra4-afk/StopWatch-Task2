// Variables
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let isRunning = false;
let intervalId = null;
let laps = [];
let lastLapTime = 0;
let mode = 'stopwatch';
let remainingTime = 0;
let countdownTotal = 0;
let audioContext = null;

// DOM Elements
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const status = document.getElementById('status');
const lapsContainer = document.getElementById('lapsContainer');
const statsDiv = document.getElementById('stats');
const countdownInput = document.getElementById('countdownInput');
const minutesInput = document.getElementById('minutesInput');
const secondsInput = document.getElementById('secondsInput');
const stopwatchModeBtn = document.getElementById('stopwatchModeBtn');
const countdownModeBtn = document.getElementById('countdownModeBtn');
const averageLap = document.getElementById('averageLap');

/**
 * Update the time display on the screen
 */
function updateDisplay(timeMs = null) {
    if (timeMs === null) {
        timeMs = minutes * 60000 + seconds * 1000 + milliseconds;
    }

    const totalSeconds = Math.floor(timeMs / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const millis = Math.floor((timeMs % 1000) / 10);

    document.getElementById('minutes').textContent = String(mins).padStart(2, '0');
    document.getElementById('seconds').textContent = String(secs).padStart(2, '0');
    document.getElementById('milliseconds').textContent = String(millis).padStart(2, '0');
}

/**
 * Start the stopwatch
 */
function startStopwatch() {
    if (isRunning) return;

    if (mode === 'countdown') {
        startCountdown();
    } else {
        startTimer();
    }
}

function startTimer() {
    isRunning = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    status.textContent = 'RUNNING';
    status.style.color = '#06b6d4';

    intervalId = setInterval(() => {
        milliseconds += 10;

        if (milliseconds >= 1000) {
            milliseconds = 0;
            seconds++;
        }

        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }

        updateDisplay();
    }, 10);
}

function startCountdown() {
    if (remainingTime <= 0) {
        let mins = Math.max(0, Math.floor(Number(minutesInput.value)) || 0);
        let secs = Math.max(0, Math.min(59, Math.floor(Number(secondsInput.value)) || 0));

        remainingTime = (mins * 60 + secs) * 1000;
        countdownTotal = remainingTime;
    }

    if (remainingTime <= 0) {
        status.textContent = 'SET TIME';
        status.style.color = '#f59e0b';
        return;
    }

    isRunning = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = true;
    status.textContent = 'COUNTDOWN';
    status.style.color = '#f59e0b';

    intervalId = setInterval(() => {
        remainingTime -= 10;

        if (remainingTime <= 0) {
            remainingTime = 0;
            clearInterval(intervalId);
            isRunning = false;
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            status.textContent = 'COMPLETE';
            status.style.color = '#10b981';
            playBeep();
        }

        updateDisplay(remainingTime);
    }, 10);
}

/**
 * Pause the stopwatch
 */
function pauseStopwatch() {
    if (!isRunning) return;

    isRunning = false;
    clearInterval(intervalId);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = mode !== 'stopwatch';
    status.textContent = 'PAUSED';
    status.style.color = '#f97316';
}

/**
 * Reset the stopwatch and clear all data
 */
function resetStopwatch() {
    isRunning = false;
    clearInterval(intervalId);
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    remainingTime = 0;
    countdownTotal = 0;
    lastLapTime = 0;
    laps = [];
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    status.textContent = 'READY';
    status.style.color = '#94a3b8';
    updateDisplay();
    lapsContainer.innerHTML = '<div class="empty-message">No laps recorded yet</div>';
    document.getElementById('lapCount').style.display = 'none';
    statsDiv.style.display = 'none';
}

/**
 * Record a lap time
 */
function recordLap() {
    if (!isRunning) return;

    const currentTime = minutes * 60000 + seconds * 1000 + milliseconds;
    const lapDuration = currentTime - lastLapTime;
    lastLapTime = currentTime;

    const lap = {
        number: laps.length + 1,
        time: formatTime(currentTime),
        duration: lapDuration,
        durationFormatted: formatTime(lapDuration)
    };

    laps.push(lap);
    displayLaps();
    updateStats();
}

/**
 * Format time from milliseconds to MM:SS.MS format
 * @param {number} ms - Time in milliseconds
 * @returns {string} - Formatted time string
 */
function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const millis = Math.floor((ms % 1000) / 10);

    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(millis).padStart(2, '0')}`;
}

/**
 * Display all recorded laps
 */
function displayLaps() {
    if (laps.length === 0) {
        lapsContainer.innerHTML = '<div class="empty-message">No laps recorded yet</div>';
        document.getElementById('lapCount').style.display = 'none';
        return;
    }

    document.getElementById('lapCount').textContent = laps.length;
    document.getElementById('lapCount').style.display = 'inline-block';

    lapsContainer.innerHTML = laps
        .slice()
        .reverse()
        .map(
            (lap) => `
                <div class="lap-item">
                    <span class="lap-number">Lap ${lap.number}</span>
                    <span class="lap-time">${lap.time}</span>
                    <span class="lap-duration">${lap.durationFormatted}</span>
                    <button class="delete-btn" onclick="deleteLap(${lap.number - 1})">Delete</button>
                </div>
            `
        )
        .join('');
}

/**
 * Delete a lap by index
 * @param {number} index - Index of the lap to delete
 */
function deleteLap(index) {
    laps.splice(index, 1);
    laps.forEach((lap, i) => (lap.number = i + 1));
    lastLapTime = laps.length > 0 ? laps[laps.length - 1].time : 0;
    displayLaps();
    updateStats();
}

/**
 * Update and display lap statistics (fastest and slowest laps)
 */
function updateStats() {
    if (laps.length === 0) {
        statsDiv.style.display = 'none';
        return;
    }

    statsDiv.style.display = 'grid';

    const durations = laps.map((lap) => lap.duration);
    const fastest = Math.min(...durations);
    const slowest = Math.max(...durations);
    const average = Math.round(durations.reduce((total, value) => total + value, 0) / durations.length);

    document.getElementById('fastestLap').textContent = formatTime(fastest);
    document.getElementById('slowestLap').textContent = formatTime(slowest);
    document.getElementById('averageLap').textContent = formatTime(average);
}

// Initialize the display when the page loads
document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
    restoreSettings();
});

function setTheme(theme){
    document.body.className = document.body.className
        .split(' ')
        .filter((cls) => !['dark-theme', 'green-theme', 'sunset-theme'].includes(cls))
        .join(' ')
        .trim();

    if(theme !== 'default'){
        document.body.classList.add(theme);
    }

    localStorage.setItem('stopwatchTheme', theme);
}

function setMode(selectedMode) {
    mode = selectedMode;
    countdownInput.style.display = selectedMode === 'countdown' ? 'flex' : 'none';
    lapBtn.disabled = selectedMode !== 'stopwatch' || isRunning === false;
    stopwatchModeBtn.classList.toggle('active', selectedMode === 'stopwatch');
    countdownModeBtn.classList.toggle('active', selectedMode === 'countdown');
    status.textContent = selectedMode === 'countdown' ? 'COUNTDOWN MODE' : 'STOPWATCH MODE';
    status.style.color = '#94a3b8';
    localStorage.setItem('stopwatchMode', selectedMode);
}

function playBeep() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = 880;
    gain.gain.value = 0.12;

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.25);
}

function restoreSettings() {
    const savedMode = localStorage.getItem('stopwatchMode');

    if (savedMode) {
        setMode(savedMode);
    }
}

