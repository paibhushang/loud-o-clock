(function () {
  const canvas = document.getElementById('clock');
  const ctx = canvas.getContext('2d');
  const timeTextEl = document.getElementById('time-text');
  const speakBtn = document.getElementById('speak-btn');

  const size = 280;
  const center = size / 2;
  const clockRadius = center - 12;

  const HOUR_NAMES = [
    'twelve', 'one', 'two', 'three', 'four', 'five', 'six',
    'seven', 'eight', 'nine', 'ten', 'eleven'
  ];

  const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];

  function minutesToWords(n) {
    if (n < 1 || n > 59) return '';
    if (n < 10) return ONES[n];
    if (n < 20) return TEENS[n - 10];
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    return ones === 0 ? TENS[tens] : TENS[tens] + '-' + ONES[ones];
  }

  function timeToPlainEnglish(date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const hour12 = hours % 12;
    const hourName = HOUR_NAMES[hour12];
    if (minutes === 0) {
      return `It's ${hourName} o'clock.`;
    }
    const minsWord = minutesToWords(minutes);
    const minuteLabel = minutes === 1 ? 'minute' : 'minutes';
    return `It's ${minsWord} ${minuteLabel} past ${hourName}.`;
  }

  function drawClock(date) {
    const hours = date.getHours() % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    ctx.clearRect(0, 0, size, size);

    // Face
    ctx.beginPath();
    ctx.arc(center, center, clockRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#ffeaa7';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Tick marks and numbers
    ctx.fillStyle = '#2d3436';
    ctx.font = 'bold 18px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) {
      const angle = (i - 3) * (Math.PI * 2 / 12);
      const x = center + Math.cos(angle) * (clockRadius - 20);
      const y = center + Math.sin(angle) * (clockRadius - 20);
      ctx.fillText(String(i), x, y);
    }

    // Second hand
    const secAngle = (seconds - 15) * (Math.PI * 2 / 60);
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.lineTo(
      center + Math.cos(secAngle) * (clockRadius - 18),
      center + Math.sin(secAngle) * (clockRadius - 18)
    );
    ctx.strokeStyle = '#e17055';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Minute hand
    const minAngle = (minutes - 15 + seconds / 60) * (Math.PI * 2 / 60);
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.lineTo(
      center + Math.cos(minAngle) * (clockRadius - 35),
      center + Math.sin(minAngle) * (clockRadius - 35)
    );
    ctx.strokeStyle = '#2d3436';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Hour hand
    const hourAngle = (hours - 3 + minutes / 60 + seconds / 3600) * (Math.PI * 2 / 12);
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.lineTo(
      center + Math.cos(hourAngle) * (clockRadius - 55),
      center + Math.sin(hourAngle) * (clockRadius - 55)
    );
    ctx.strokeStyle = '#2d3436';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Center dot
    ctx.beginPath();
    ctx.arc(center, center, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#d63031';
    ctx.fill();
  }

  function updateDisplay(date) {
    const sentence = timeToPlainEnglish(date);
    timeTextEl.textContent = sentence;
  }

  function tick() {
    const now = new Date();
    drawClock(now);
    updateDisplay(now);
  }

  function speakTime() {
    const now = new Date();
    const sentence = timeToPlainEnglish(now);
    timeTextEl.textContent = sentence;

    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.lang = 'en-GB';
    const voices = speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang.startsWith('en-GB') && v.name.includes('Female')) ||
      voices.find(v => v.lang.startsWith('en-GB')) ||
      voices.find(v => v.lang.startsWith('en'));
    if (preferred) utterance.voice = preferred;
    speechSynthesis.speak(utterance);
  }

  // Load voices (needed on Chrome)
  if (window.speechSynthesis) {
    speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }

  tick();
  setInterval(tick, 1000);

  speakBtn.addEventListener('click', speakTime);
})();
