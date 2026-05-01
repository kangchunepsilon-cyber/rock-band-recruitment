const targetDate = new Date('2026-07-01T23:59:59+09:00');
const countdownEl = document.getElementById('countdown');

function updateCountdown() {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) {
    countdownEl.textContent = '모집 마감';
    return;
  }

  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  countdownEl.textContent = `${days}일 ${hours}시간 ${minutes}분`;
}

updateCountdown();
setInterval(updateCountdown, 60 * 1000);
