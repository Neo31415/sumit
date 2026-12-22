// Calendar and RSVP helpers. Wedding values come exclusively from weddingData.
export function initWeddingCalendar(weddingData) {
  const eventDate = weddingData.event;
  const match = String(eventDate.dateDisplay || '').match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (!match) return;

  const day = Number(match[1]);
  const monthName = match[2];
  const year = Number(match[3]);
  const monthIndex = new Date(Date.parse(monthName + ' 1, ' + year)).getMonth();
  if (!Number.isFinite(monthIndex)) return;

  const month = document.getElementById('calendarMonth');
  const label = document.getElementById('calendarDateLabel');
  const grid = document.getElementById('weddingCalendar');
  if (month) month.textContent = `${monthName} ${year}`;
  if (label) label.textContent = eventDate.dateDisplay;
  if (!grid) return;

  ['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach((name) => {
    const cell = document.createElement('span');
    cell.className = 'weekday';
    cell.textContent = name;
    grid.appendChild(cell);
  });

  const firstDay = new Date(year, monthIndex, 1).getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  for (let blank = 0; blank < firstDay; blank++) {
    const cell = document.createElement('span');
    cell.setAttribute('aria-hidden', 'true');
    grid.appendChild(cell);
  }

  for (let date = 1; date <= days; date++) {
    const cell = document.createElement('span');
    cell.textContent = date;
    if (date === day) {
      cell.className = 'wedding-day';
      cell.setAttribute('aria-label', `Wedding day ${date}`);
    }
    grid.appendChild(cell);
  }
}

export function buildGoogleCalendarLink(event, weddingData) {
  if (!event.dateISO) return '#';
  const start = new Date(event.dateISO);
  if (Number.isNaN(start.getTime())) return '#';
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const format = (date) => date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const title = encodeURIComponent(`${event.title || 'Wedding Event'} — ${weddingData.couple.brideName} & ${weddingData.couple.groomName}`);
  const location = encodeURIComponent(
    [event.titleEnglish, event.address].filter(Boolean).join(', ') ||
    [weddingData.venue.name, weddingData.venue.address].filter(Boolean).join(', ')
  );
  const details = encodeURIComponent(event.title || '');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${format(start)}/${format(end)}&details=${details}&location=${location}`;
}

export function initRsvp(weddingData) {
  const button = document.getElementById('rsvpShareBtn');
  if (!button) return;
  button.textContent = weddingData.rsvp.buttonText;

  button.addEventListener('click', () => {
    const message = `${weddingData.rsvp.message} ${weddingData.couple.brideName} & ${weddingData.couple.groomName} — ${weddingData.event.dateDisplay}.`;
    if (navigator.share) {
      navigator.share({ title: weddingData.rsvp.shareTitle, text: message }).catch(() => {});
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(message).then(() => { button.textContent = 'RSVP Message Copied'; }).catch(() => window.prompt('Copy your RSVP message:', message));
    } else {
      window.prompt('Copy your RSVP message:', message);
    }
  });
}
