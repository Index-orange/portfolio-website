  function isBST(date) {
    const year = date.getUTCFullYear();

    const lastMarchSunday = new Date(Date.UTC(year, 2, 31 - new Date(Date.UTC(year, 2, 31)).getUTCDay()));
    const lastOctoberSunday = new Date(Date.UTC(year, 9, 31 - new Date(Date.UTC(year, 9, 31)).getUTCDay()));

    return date >= lastMarchSunday && date < lastOctoberSunday;
  }

  function updateUKClock() {
    const nowUTC = new Date(); 

    const bstOffset = isBST(nowUTC) ? 1 : 0;
    const zoneLabel = bstOffset === 1 ? " UK (GMT+1)" : " UK GMT";

    const hours = String((nowUTC.getUTCHours() + bstOffset) % 24).padStart(2, '0');
    const minutes = String(nowUTC.getUTCMinutes()).padStart(2, '0');
    const seconds = String(nowUTC.getUTCSeconds()).padStart(2, '0');

    document.getElementById('ukClock').textContent = `${hours}:${minutes}:${seconds} ${zoneLabel}`;
  }

  setInterval(updateUKClock, 1000);
  updateUKClock();
