import { weddingData as CONFIG } from './wedding-data.js?v=3';

(function () {
  "use strict";

  // ---------------------------------------------------------------------
  // 1. LOAD CONFIG
  // ---------------------------------------------------------------------

  // Shared state so the scroll hint can wait for the last ceremony card.
  var hintState = { ceremonyLast: true, update: function () {} };

  // True viewport height fallback (mobile URL bar).
  (function initViewportHeightVar() {
    function setVh() {
      document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
    }
    setVh();
    window.addEventListener('resize', setVh);
    window.addEventListener('orientationchange', setVh);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', setVh);
  })();

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  // ---------------------------------------------------------------------
  // 2. RENDER
  // ---------------------------------------------------------------------
  document.title = CONFIG.event.titleHindi + ' | ' + CONFIG.couple.groomName + ' & ' + CONFIG.couple.brideName;

  setText('preloaderTitle', CONFIG.event.titleHindi);
  setText('inviteCardTitle', CONFIG.event.titleHindi);
  setText('inviteCardNames', CONFIG.couple.groomName + ' ❋ ' + CONFIG.couple.brideName);
  setText('inviteSealLetter', CONFIG.couple.monogram || ((CONFIG.couple.groomName || '').charAt(0) + ' & ' + (CONFIG.couple.brideName || '').charAt(0)));
  setText('blessingsLine', CONFIG.hosts.blessingsLine);
  setText('invitationNote', CONFIG.hosts.invitationNote);

  setText('introTitle', CONFIG.event.titleHindi);

  var introNames = document.getElementById('introNames');
  if (introNames) {
    introNames.innerHTML = (CONFIG.couple.groomName || '') +
      ' <span class="invitation-serif text-marigold-light mx-3">❋</span> ' +
      (CONFIG.couple.brideName || '');
  }

  var introDateCityEl = document.getElementById('introDateCity');
  if (introDateCityEl) {
    var dateDisplay = CONFIG.event.dateDisplay || '';
    var cityLine = CONFIG.event.cityLine || '';
    introDateCityEl.innerHTML =
      (dateDisplay ? '<span class="date-scratch" id="dateScratch"><span class="date-scratch-value tracking-[2px]">' + dateDisplay + '</span><canvas class="date-scratch-layer" aria-label="Scratch to reveal the wedding date"></canvas><span class="date-scratch-hint">SCRATCH TO REVEAL</span></span>' : '') +
      (cityLine ? '<span class="font-body tracking-normal block mt-2">' + cityLine + '</span>' : '');

    // Interactive scratch layer: works with mouse, touch and stylus.
    var scratchWrap = document.getElementById('dateScratch');
    var scratchCanvas = scratchWrap && scratchWrap.querySelector('canvas');
    if (scratchWrap && scratchCanvas) {
      var scratchCtx = scratchCanvas.getContext('2d');
      var scratching = false;
      function paintScratchLayer() {
        var rect = scratchWrap.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var dpr = Math.max(1, window.devicePixelRatio || 1);
        scratchCanvas.width = Math.round(rect.width * dpr);
        scratchCanvas.height = Math.round(rect.height * dpr);
        scratchCanvas.style.width = rect.width + 'px';
        scratchCanvas.style.height = rect.height + 'px';
        scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var gradient = scratchCtx.createLinearGradient(0, 0, rect.width, rect.height);
        gradient.addColorStop(0, '#F7E6B5');
        gradient.addColorStop(.48, '#B69A65');
        gradient.addColorStop(1, '#77745B');
        scratchCtx.globalCompositeOperation = 'source-over';
        scratchCtx.fillStyle = gradient;
        scratchCtx.fillRect(0, 0, rect.width, rect.height);
        scratchCtx.strokeStyle = 'rgba(255,255,255,.42)';
        scratchCtx.lineWidth = 1;
        for (var x = -rect.height; x < rect.width + rect.height; x += 9) {
          scratchCtx.beginPath(); scratchCtx.moveTo(x, 0); scratchCtx.lineTo(x + rect.height, rect.height); scratchCtx.stroke();
        }
        scratchCtx.strokeStyle = 'rgba(92,55,12,.28)';
        scratchCtx.strokeRect(2, 2, rect.width - 4, rect.height - 4);
      }
      function scratchAt(event) {
        var rect = scratchCanvas.getBoundingClientRect();
        var x = event.clientX - rect.left;
        var y = event.clientY - rect.top;
        scratchCtx.globalCompositeOperation = 'destination-out';
        scratchCtx.beginPath();
        scratchCtx.arc(x, y, 17, 0, Math.PI * 2);
        scratchCtx.fill();
      }
      function scratchProgress() {
        var pixels = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
        var cleared = 0;
        for (var i = 3; i < pixels.length; i += 4) if (pixels[i] < 30) cleared++;
        if (cleared / (pixels.length / 4) > .38) scratchWrap.classList.add('done');
      }
      scratchCanvas.addEventListener('pointerdown', function (event) {
        if (scratchWrap.classList.contains('done')) return;
        scratching = true;
        scratchCanvas.setPointerCapture(event.pointerId);
        scratchAt(event);
        event.preventDefault();
      });
      scratchCanvas.addEventListener('pointermove', function (event) {
        if (!scratching || scratchWrap.classList.contains('done')) return;
        scratchAt(event);
      });
      function stopScratching() { if (!scratching) return; scratching = false; scratchProgress(); }
      scratchCanvas.addEventListener('pointerup', stopScratching);
      scratchCanvas.addEventListener('pointercancel', stopScratching);
      paintScratchLayer();
      window.addEventListener('resize', function () { if (!scratchWrap.classList.contains('done')) paintScratchLayer(); });
    }
  }

  // Static copy: every visible string comes from wedding-data.js.
  var L = CONFIG.labels || {};
  setText('preloaderBlessing', CONFIG.hosts.ganeshBlessing);
  setText('heroBlessing', CONFIG.hosts.ganeshBlessing);
  setText('letterTop', CONFIG.hosts.ganeshBlessing);
  setText('preloaderTagline', CONFIG.hosts.openingTagline);
  (function renderShloka() {
    var text = String(CONFIG.hosts.welcomeMessage || '');
    var comma = text.indexOf(',');
    setText('heroShlokaLine1', comma === -1 ? text : text.slice(0, comma + 1).trim());
    setText('heroShlokaLine2', comma === -1 ? '' : text.slice(comma + 1).trim());
  })();
  setText('inviteLabel', L.tapToOpen);
  setText('familyKicker', L.familyKicker);
  setText('eventsKicker', L.eventsKicker);
  setText('eventsHeading', L.eventsHeading);
  setText('ceremonyDirectionsLabel', L.getDirections);
  setText('addToCalendarLabel', L.addToCalendar);
  setText('ceremonyHintMobile', L.swipeHint);
  setText('ceremonyHintDesktop', L.scrollEventsHint);
  setText('calendarKicker', CONFIG.event.calendarLabel);
  setText('calendarHeading', L.calendarHeading);
  setText('rsvpHeading', L.rsvpHeading);
  setText('rsvpText', L.rsvpText);
  setText('rsvpShareBtn', CONFIG.rsvp.buttonText);
  setText('rsvpNote', L.rsvpNote);
  setText('venueKicker', L.venueKicker);
  setText('venueHeading', L.venueHeading);
  setText('venueWelcome', CONFIG.hosts.venueWelcome);
  setText('venueDirectionsLabel', L.getDirections);
  setText('scrollHintLabel', L.scrollHint);

  // Optional RSVP contact details; shown only when filled in.
  (function renderRsvpContact() {
    var box = document.getElementById('rsvpContact');
    if (!box) return;
    var r = CONFIG.rsvp || {};
    var phone = String(r.contactPhone || '').trim();
    var email = String(r.contactEmail || '').trim();
    var name = String(r.contactName || '').trim();
    var validPhone = /^\+?[0-9][0-9\s-]{6,19}$/.test(phone);
    var validEmail = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email);
    if (name) { var n = document.createElement('div'); n.textContent = name; box.appendChild(n); }
    if (validPhone) {
      var a = document.createElement('a'); a.href = 'tel:' + phone.replace(/[\s-]/g, ''); a.textContent = phone;
      a.className = 'underline'; box.appendChild(a);
    }
    if (validEmail) {
      var m = document.createElement('a'); m.href = 'mailto:' + email; m.textContent = email;
      m.className = 'underline block'; box.appendChild(m);
    }
    box.hidden = !box.childNodes.length;
  })();

  // Venue + map
  var venueNameLink = document.getElementById('venueNameLink');
  var venueCityLink = document.getElementById('venueCityLink');
  var embedQuery = CONFIG.venue.mapQuery || [CONFIG.venue.name, CONFIG.venue.address].filter(Boolean).join(', ');
  var venueMapUrl = CONFIG.venue.mapLink || (embedQuery ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(embedQuery) : '#');
  if (venueNameLink) { venueNameLink.textContent = CONFIG.venue.name || 'View venue'; venueNameLink.href = venueMapUrl; }
  if (venueCityLink) { venueCityLink.textContent = CONFIG.venue.address || ''; venueCityLink.href = venueMapUrl; }
  
  var mapFrame = document.getElementById('venueMapFrame');
  var embedUrl = String(CONFIG.venue.mapEmbedUrl || '').trim();
  if (mapFrame && /^https:\/\//.test(embedUrl)) {
    mapFrame.src = embedUrl;
  } else if (mapFrame && embedQuery) {
    mapFrame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(embedQuery) + '&t=&z=15&ie=UTF8&iwloc=&output=embed';
  }
  var directionsLink = document.getElementById('venueDirectionsLink');
  if (directionsLink) directionsLink.href = venueMapUrl;
  if (CONFIG.venue.parkingNote) {
    var venueCityEl = document.getElementById('venueCityLink');
    if (venueCityEl) {
      var parking = document.createElement('p');
      parking.className = 'text-sm text-ink/60 mt-1';
      parking.textContent = CONFIG.venue.parkingNote;
      venueCityEl.insertAdjacentElement('afterend', parking);
    }
  }

  setText('footerLine', CONFIG.footer.line);
  setText('footerCoupleDate', [CONFIG.couple.coupleShort, CONFIG.event.dateDisplay].filter(Boolean).join(' · '));
  setText('warmWelcome', CONFIG.hosts.warmWelcome);
  setText('entranceKicker', CONFIG.hosts.entranceKicker);
  setText('entranceTitle', CONFIG.hosts.entranceTitle || (CONFIG.couple.groomName + ' & ' + CONFIG.couple.brideName));
  setText('entranceActionLabel', CONFIG.hosts.entranceAction);

  var introImg = document.getElementById('introImage');
  if (introImg) {
    introImg.alt = CONFIG.couple.bridePhotoAlt || '';
    if (CONFIG.couple.bridePhoto) introImg.src = CONFIG.couple.bridePhoto;
  }

  var palaceVideo = document.getElementById('palaceOpeningVideo');
  var palaceSource = document.getElementById('palaceOpeningSource');
  if (palaceVideo && CONFIG.media.palacePoster) palaceVideo.poster = CONFIG.media.palacePoster;
  if (palaceVideo && CONFIG.media.palaceOpeningVideo) {
    palaceVideo.src = CONFIG.media.palaceOpeningVideo;
    palaceVideo.load();
  }
  if (palaceSource) palaceSource.remove();

  document.title = CONFIG.social.title || (CONFIG.event.titleHindi + ' | ' + CONFIG.couple.groomName + ' & ' + CONFIG.couple.brideName);
  var metaMap = {
    'meta[name="description"]': CONFIG.social.description,
    'meta[property="og:site_name"]': CONFIG.social.siteName,
    'meta[property="og:title"]': CONFIG.social.title,
    'meta[property="og:description"]': CONFIG.social.description,
    'meta[property="og:url"]': CONFIG.social.url,
    'meta[property="og:image"]': CONFIG.social.url ? new URL(CONFIG.media.ogImage, document.baseURI).href : '',
    'meta[property="og:image:secure_url"]': CONFIG.social.url ? new URL(CONFIG.media.ogImage, document.baseURI).href : '',
    'meta[property="og:image:width"]': CONFIG.social.imageWidth,
    'meta[property="og:image:height"]': CONFIG.social.imageHeight,
    'meta[property="og:image:alt"]': CONFIG.social.imageAlt,
    'meta[property="og:locale"]': CONFIG.social.locale,
    'meta[name="twitter:title"]': CONFIG.social.title,
    'meta[name="twitter:description"]': CONFIG.social.description,
    'meta[name="twitter:image"]': CONFIG.social.url ? new URL(CONFIG.media.ogImage, document.baseURI).href : ''
  };
  Object.keys(metaMap).forEach(function (selector) {
    var meta = document.querySelector(selector);
    if (meta) meta.setAttribute('content', metaMap[selector] || '');
  });


  // Render the couple names in the family-details card; family information remains editable placeholders.
  setText('familyHeading', CONFIG.family.heading);
  setText('familyGroomLabel', CONFIG.family.groom.label);
  setText('familyGroomParents', CONFIG.family.groom.parents);
  setText('familyGroomName', CONFIG.couple.groomName);
  setText('familyGroomAddress', CONFIG.family.groom.address);
  setText('familyBrideLabel', CONFIG.family.bride.label);
  setText('familyBrideParents', CONFIG.family.bride.parents);
  setText('familyBrideName', CONFIG.couple.brideName);
  setText('familyBrideAddress', CONFIG.family.bride.address);

  // Build the month grid from event.dateISO; no event dates are guessed.
  (function renderWeddingCalendar() {
    // Read the date part of dateISO as text so the visitor's timezone cannot shift the day.
    var match = String(CONFIG.event.dateISO || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!match) return;
    var year = Number(match[1]), monthIndex = Number(match[2]) - 1, day = Number(match[3]);
    var monthName = ['January','February','March','April','May','June','July','August','September','October','November','December'][monthIndex];
    if (!monthName) return;
    setText('calendarMonth', monthName + ' ' + year);
    setText('calendarDateLabel', CONFIG.event.dateDisplay);
    var grid = document.getElementById('weddingCalendar');
    if (!grid) return;
    ['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach(function (d) {
      var el = document.createElement('span'); el.className = 'weekday'; el.textContent = d; grid.appendChild(el);
    });
    var firstDay = new Date(year, monthIndex, 1).getDay();
    var days = new Date(year, monthIndex + 1, 0).getDate();
    for (var blank = 0; blank < firstDay; blank++) {
      var empty = document.createElement('span'); empty.setAttribute('aria-hidden','true'); grid.appendChild(empty);
    }
    for (var d = 1; d <= days; d++) {
      var cell = document.createElement('span'); cell.textContent = d;
      if (d === day) { cell.className = 'wedding-day'; cell.setAttribute('aria-label','Wedding day ' + d); }
      grid.appendChild(cell);
    }
  })();

  // RSVP uses the visitor's native share sheet so the response can be sent to the hosts.
  var rsvpShareBtn = document.getElementById('rsvpShareBtn');
  if (rsvpShareBtn) rsvpShareBtn.addEventListener('click', function () {
    var message = [CONFIG.rsvp.message,
      [CONFIG.couple.groomName, CONFIG.couple.brideName].filter(Boolean).join(' & '),
      CONFIG.event.dateDisplay].filter(Boolean).join(' — ') + '.';
    if (navigator.share) {
      navigator.share({ title: CONFIG.rsvp.shareTitle, text: message }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(message).then(function () {
        rsvpShareBtn.textContent = L.rsvpCopied || CONFIG.rsvp.buttonText;
      }).catch(function () { window.prompt('Copy your RSVP message:', message); });
    } else {
      window.prompt('Copy your RSVP message:', message);
    }
  });

  // ---------------------------------------------------------------------
  // 3. EVENT CARD CAROUSEL
  // ---------------------------------------------------------------------
  (function initCeremonyCarousel() {
    var events = (CONFIG.schedule && CONFIG.schedule.events) || [];
    if (!events.length) return;

    var cardEl = document.getElementById('ceremonyCard');
    var calBtn = document.getElementById('addToCalendarBtn');
    var venueLink = document.getElementById('ceremonyVenueLink');
    var dotsWrap = document.getElementById('ceremonyDots');
    var tabsWrap = document.getElementById('ceremonyTabs');
    var prevBtn = document.getElementById('ceremonyPrevBtn');
    var nextBtn = document.getElementById('ceremonyNextBtn');
    var current = 0;

    function toGCalDate(d) {
      return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    }

    function buildCalendarLink(ev) {
      if (!ev.dateISO) return '#';
      var start = new Date(ev.dateISO);
      if (isNaN(start.getTime())) return '#';
      var end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      var title = encodeURIComponent(
        (ev.title || 'Wedding Event') + ' — ' +
        (CONFIG.couple.brideName || '') + ' & ' + (CONFIG.couple.groomName || '')
      );
      var location = encodeURIComponent(
        [ev.titleEnglish, ev.address].filter(Boolean).join(', ') ||
        [CONFIG.venue.name, CONFIG.venue.address].filter(Boolean).join(', ')
      );
      var details = encodeURIComponent(ev.title || '');
      return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + title +
        '&dates=' + toGCalDate(start) + '/' + toGCalDate(end) +
        '&details=' + details + '&location=' + location;
    }

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      events.forEach(function (ev, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Show ' + (ev.title || 'event'));
        dot.className = 'rounded-full transition-all duration-300 ' +
          (idx === current ? 'w-6 h-2 bg-marigold' : 'w-2 h-2 bg-brass/35 hover:bg-brass/60');
        dot.addEventListener('click', function () { fadeSwap(idx); });
        dotsWrap.appendChild(dot);
      });
    }

    function renderTabs() {
      if (!tabsWrap) return;
      tabsWrap.innerHTML = '';
      events.forEach(function (ev, idx) {
        var active = idx === current;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'group rounded-xl px-5 py-4 border transition-all duration-300 text-left ' +
          (active
            ? 'bg-white/70 border-marigold/60 shadow-[0_10px_30px_rgba(50,21,27,0.10)]'
            : 'bg-transparent border-brass/20 hover:bg-white/40 hover:border-brass/40');
        b.innerHTML =
          '<div class="flex items-center gap-3"><span class="font-body text-sm"></span><span class="font-display text-lg"></span></div>' +
          '<div class="font-body text-sm text-ink/60 mt-0.5 pl-8"></div>';
        var spans = b.querySelectorAll('span');
        spans[0].textContent = '0' + (idx + 1);
        spans[0].className += active ? ' text-marigold' : ' text-brass/60';
        spans[1].textContent = ev.title || '';
        spans[1].className += active ? ' text-maroon' : ' text-maroon/70';
        b.querySelector('div:last-child').textContent = [ev.dateDisplay, ev.timeDisplay].filter(Boolean).join(' · ');
        b.addEventListener('click', function () { fadeSwap(idx); });
        tabsWrap.appendChild(b);
      });
    }

    var hintIcons = document.getElementById('ceremonyHintIcons');
    var hintMobile = document.getElementById('ceremonyHintMobile');
    var hintDesktop = document.getElementById('ceremonyHintDesktop');

    // Hint always tells the visitor what to do next: browse events, or move on.
    function updateHint() {
      var last = current === events.length - 1;
      if (hintIcons) hintIcons.style.display = last ? 'none' : '';
      if (hintMobile) hintMobile.textContent = last ? L.swipeLast : L.swipeHint;
      if (hintDesktop) hintDesktop.textContent = last ? L.scrollEventsLast : L.scrollEventsHint;
    }

    function render() {
      var ev = events[current];
      if (!ev) return;
      updateHint();
      setText('ceremonyTitle', ev.title);
      // titleEnglish holds the venue name; address is an optional line below it.
      setText('ceremonyVenueName', ev.titleEnglish || '');
      var addressEl = document.getElementById('ceremonyAddress');
      if (addressEl) {
        addressEl.textContent = ev.address || '';
        addressEl.style.display = ev.address ? '' : 'none';
      }
      setText('ceremonyDate', ev.dateDisplay);
      setText('ceremonyTime', ev.timeDisplay);
      if (venueLink) {
        venueLink.href = ev.mapLink || CONFIG.venue.mapLink || '#';
        venueLink.setAttribute('aria-label', 'Get directions to ' + (ev.titleEnglish || 'the ceremony location') + ' in Google Maps');
        venueLink.setAttribute('title', 'Open location in Google Maps');
      }
      if (calBtn) calBtn.href = buildCalendarLink(ev);
      renderDots();
      renderTabs();
    }

    function fadeSwap(idx) {
      if (idx === current || idx < 0 || idx >= events.length) return;
      var dir = idx > current ? 1 : -1;
      current = idx;

      hintState.ceremonyLast = (current === events.length - 1);
      hintState.update();

      if (!cardEl) { render(); return; }

      cardEl.style.transition = 'transform .28s ease-in, opacity .28s ease-in';
      cardEl.style.transform = 'translateX(' + (-dir * 70) + 'px)';
      cardEl.style.opacity = '0';

      setTimeout(function () {
        render();
        cardEl.style.transition = 'none';
        cardEl.style.transform = 'translateX(' + (dir * 70) + 'px)';
        void cardEl.offsetWidth;
        cardEl.style.transition = 'transform .4s cubic-bezier(.16,.8,.3,1), opacity .4s ease-out';
        cardEl.style.transform = 'translateX(0)';
        cardEl.style.opacity = '1';
      }, 280);
    }

    function goNext() { if (current < events.length - 1) fadeSwap(current + 1); }
    function goPrev() { if (current > 0) fadeSwap(current - 1); }

    if (prevBtn) prevBtn.addEventListener('click', goPrev);
    if (nextBtn) nextBtn.addEventListener('click', goNext);

    // The page only scrolls past this section after the last event is reached,
    // so the global scroll hint waits until then.
    hintState.ceremonyLast = (events.length <= 1);

    var ceremonySection = document.getElementById('ceremony-section');
    var sectionInView = false;
    var peeked = false;
    var gestureLocked = false;

    if (ceremonySection && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          sectionInView = entry.isIntersecting && entry.intersectionRatio > 0.6;
          if (sectionInView && !peeked && cardEl) {
            peeked = true;
            setTimeout(function () { cardEl.classList.add('card-peek'); }, 900);
            cardEl.addEventListener('animationend', function () { cardEl.classList.remove('card-peek'); }, { once: true });
          }
        });
      }, { threshold: [0, 0.6, 1] }).observe(ceremonySection);
    }

    function lockGestureBriefly() {
      gestureLocked = true;
      setTimeout(function () { gestureLocked = false; }, 700);
    }

    document.addEventListener('wheel', function (e) {
      if (!sectionInView || gestureLocked) return;
      var down = e.deltaY > 0;
      if (down && current < events.length - 1) { e.preventDefault(); goNext(); lockGestureBriefly(); }
      else if (!down && current > 0) { e.preventDefault(); goPrev(); lockGestureBriefly(); }
    }, { passive: false, capture: true });

    var touchStartY = null;
    document.addEventListener('touchstart', function (e) {
      if (sectionInView) touchStartY = e.touches[0].clientY;
    }, { passive: true, capture: true });

    document.addEventListener('touchmove', function (e) {
      if (!sectionInView || gestureLocked || touchStartY === null) return;
      var dy = touchStartY - e.touches[0].clientY;
      if (Math.abs(dy) < 28) return;
      var down = dy > 0;
      if (down && current < events.length - 1) {
        e.preventDefault(); goNext(); lockGestureBriefly(); touchStartY = e.touches[0].clientY;
      } else if (!down && current > 0) {
        e.preventDefault(); goPrev(); lockGestureBriefly(); touchStartY = e.touches[0].clientY;
      }
    }, { passive: false, capture: true });

    document.addEventListener('touchend', function () { touchStartY = null; }, { passive: true, capture: true });

    document.addEventListener('keydown', function (e) {
      if (!sectionInView) return;
      if ((e.key === 'ArrowDown' || e.key === 'ArrowRight') && current < events.length - 1) { e.preventDefault(); goNext(); }
      else if ((e.key === 'ArrowUp' || e.key === 'ArrowLeft') && current > 0) { e.preventDefault(); goPrev(); }
    });

    var cardTouchStartX = null;
    if (cardEl) {
      cardEl.addEventListener('touchstart', function (e) { cardTouchStartX = e.touches[0].clientX; }, { passive: true });
      cardEl.addEventListener('touchend', function (e) {
        if (cardTouchStartX === null) return;
        var dx = e.changedTouches[0].clientX - cardTouchStartX;
        if (Math.abs(dx) > 40) { if (dx < 0) goNext(); else goPrev(); }
        cardTouchStartX = null;
      }, { passive: true });
    }

    render();
  })();

  // ---------------------------------------------------------------------
  // 4. HERO BACKGROUND VIDEO
  // ---------------------------------------------------------------------
  (function initHeroVideo() {
    var video = document.getElementById('heroVideo');
    if (!video) return;
    var DESKTOP_SRC = CONFIG.media.heroVideoDesktop || '';
    var MOBILE_SRC = CONFIG.media.heroVideoMobile || '';
    if (!DESKTOP_SRC && !MOBILE_SRC) return;

    function pick() {
      return (window.innerWidth >= 768 ? DESKTOP_SRC : MOBILE_SRC) || DESKTOP_SRC || MOBILE_SRC;
    }

    function tryPlay() {
      var p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          var resume = function () {
            video.play().catch(function () {});
            document.removeEventListener('touchstart', resume);
            document.removeEventListener('click', resume);
          };
          document.addEventListener('touchstart', resume, { once: true, passive: true });
          document.addEventListener('click', resume, { once: true });
        });
      }
    }

    video.src = pick();
    video.addEventListener('loadedmetadata', tryPlay);
    tryPlay();

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var wanted = pick();
        if (wanted && !video.src.endsWith(wanted)) {
          var wasPlaying = !video.paused;
          video.src = wanted;
          if (wasPlaying) tryPlay();
        }
      }, 300);
    });
  })();

  // ---------------------------------------------------------------------
  // 5. PRELOADER
  // ---------------------------------------------------------------------
  var fill = document.getElementById('loadFill');
  var pct = document.getElementById('loadPct');
  var preloader = document.getElementById('preloader');
  var doorScene = document.getElementById('door-scene');
  var site = document.getElementById('site');

  var progress = 0;
  var loadInterval = setInterval(function () {
    progress += Math.random() * 18 + 6;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      if (fill) fill.style.width = '100%';
      if (pct) pct.textContent = 'Loading 100%';
      setTimeout(function () {
        if (preloader) preloader.classList.add('hide');
        if (site) site.classList.add('reveal');
      }, 350);
      return;
    }
    if (fill) fill.style.width = progress + '%';
    if (pct) pct.textContent = 'Loading ' + Math.floor(progress) + '%';
  }, 220);

  // Safety net in case something stalls.
  setTimeout(function () {
    if (preloader) preloader.classList.add('hide');
    if (site) site.classList.add('reveal');
  }, 1400);

  // ---------------------------------------------------------------------
  // 6. DOOR + BACKGROUND MUSIC
  // ---------------------------------------------------------------------
  var doorFrame = document.getElementById('doorFrame');
  var opened = false;

  var BG_MUSIC_SRC = CONFIG.media.bgMusicPrimary || '';
  var BG_MUSIC_SECONDARY_SRC = CONFIG.media.bgMusicSecondary || '';
  var TARGET_VOLUME = 0.6;
  var CROSSFADE_MS = 1500;
  var activeTrack = 'hero';
  var fadeTimer = null;

  var bgAudioEl = document.getElementById('bgMusic');
  if (bgAudioEl && BG_MUSIC_SRC) {
    bgAudioEl.src = BG_MUSIC_SRC;
    bgAudioEl.volume = TARGET_VOLUME;
    bgAudioEl.load();
  }
  var bgAudioSecondaryEl = document.getElementById('bgMusicSecondary');
  if (bgAudioSecondaryEl && BG_MUSIC_SECONDARY_SRC) {
    bgAudioSecondaryEl.src = BG_MUSIC_SECONDARY_SRC;
    bgAudioSecondaryEl.volume = 0;
    bgAudioSecondaryEl.load();
  }

  function crossfade(toSecondary) {
    if ((toSecondary && activeTrack === 'secondary') || (!toSecondary && activeTrack === 'hero')) return;
    activeTrack = toSecondary ? 'secondary' : 'hero';

    var fadeInEl = toSecondary ? bgAudioSecondaryEl : bgAudioEl;
    var fadeOutEl = toSecondary ? bgAudioEl : bgAudioSecondaryEl;
    if (!fadeInEl || !fadeInEl.src) return;
    if (fadeTimer) clearInterval(fadeTimer);

    if (fadeInEl.paused) {
      var p = fadeInEl.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    var steps = 30, i = 0;
    fadeTimer = setInterval(function () {
      i++;
      var t = i / steps;
      fadeInEl.volume = Math.min(TARGET_VOLUME, TARGET_VOLUME * t);
      if (fadeOutEl) fadeOutEl.volume = Math.max(0, TARGET_VOLUME * (1 - t));
      if (i >= steps) {
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (fadeOutEl) fadeOutEl.pause();
      }
    }, CROSSFADE_MS / steps);
  }

  function playBackgroundMusic() {
    if (!BG_MUSIC_SRC || !bgAudioEl) return;
    bgAudioEl.volume = TARGET_VOLUME;
    var p = bgAudioEl.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  // A single persistent control mutes both cross-faded tracks without stopping playback.
  var musicMuted = false;
  var musicToggle = document.getElementById('musicToggle');
  var musicToggleText = document.getElementById('musicToggleText');
  var musicToggleIcon = document.getElementById('musicToggleIcon');
  function syncMusicControl() {
    [bgAudioEl, bgAudioSecondaryEl].forEach(function (audio) { if (audio) audio.muted = musicMuted; });
    if (musicToggleText) musicToggleText.textContent = musicMuted ? L.unmute : L.mute;
    if (musicToggleIcon) musicToggleIcon.textContent = musicMuted ? '♪̸' : '♫';
    if (musicToggle) {
      musicToggle.setAttribute('aria-label', musicMuted ? 'Unmute background music' : 'Mute background music');
      musicToggle.setAttribute('aria-pressed', String(musicMuted));
    }
  }
  if (musicToggle) musicToggle.addEventListener('click', function () {
    musicMuted = !musicMuted;
    syncMusicControl();
    if (!musicMuted && opened && bgAudioEl && bgAudioEl.paused) {
      var resume = bgAudioEl.play();
      if (resume && resume.catch) resume.catch(function () {});
    }
  });
  syncMusicControl();

  function openDoor() {
    if (opened) return;
    opened = true;
    doorScene.classList.add('entering');
    playBackgroundMusic();
    var video = document.getElementById('palaceOpeningVideo');
    var hint = document.getElementById('palaceTapHint');
    if (hint) hint.style.display = 'none';
    var finished = false;
    function finish() { if (finished) return; finished = true; doorScene.classList.add('dismiss'); }
    if (video) {
      video.addEventListener('ended', finish, {once:true});
      video.addEventListener('error', finish, {once:true});
      video.currentTime = 0;
      var promise = video.play();
      if (promise && promise.catch) promise.catch(function (error) {
        console.warn('Palace entrance playback unavailable:', error);
        finish();
      });
    } else finish();
    setTimeout(finish, 5500);
  }

  // Page cannot scroll until the invitation is opened from the envelope.
  var scrollLocked = true;
  function lockScroll(on) {
    scrollLocked = on;
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.style.overflow = on ? 'hidden' : '';
  }
  lockScroll(true);
  document.addEventListener('touchmove', function (e) { if (scrollLocked) e.preventDefault(); }, { passive: false });
  document.addEventListener('wheel', function (e) { if (scrollLocked) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', function (e) {
    if (scrollLocked && [' ', 'PageDown', 'PageUp', 'End', 'Home', 'ArrowDown', 'ArrowUp'].indexOf(e.key) !== -1 &&
        e.target === document.body) e.preventDefault();
  });

  if (doorFrame) {
    doorFrame.addEventListener('click', openDoor);
    doorFrame.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoor(); }
    });
  }

  // ---------------------------------------------------------------------
  // 7. FALLING PETALS
  // ---------------------------------------------------------------------
  (function initPetals() {
    var layer = document.getElementById('introPetals');
    if (!layer) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var colors = ['petal-marigold', 'petal-brass', 'petal-rose'];
    var count = window.innerWidth < 640 ? 22 : 32;

    for (var i = 0; i < count; i++) {
      var petal = document.createElement('span');
      var size = 9 + Math.random() * 10;
      var duration = 9 + Math.random() * 8;

      petal.className = 'petal ' + colors[Math.floor(Math.random() * colors.length)];
      petal.style.left = Math.random() * 100 + '%';
      petal.style.width = size + 'px';
      petal.style.height = size * 0.85 + 'px';
      petal.style.animationDuration = duration + 's';
      petal.style.animationDelay = -(Math.random() * duration) + 's';
      petal.style.setProperty('--drift', Math.round((Math.random() - 0.5) * 220) + 'px');
      petal.style.setProperty('--spin', Math.round(180 + Math.random() * 360) + 'deg');
      petal.style.opacity = String(0.6 + Math.random() * 0.35);
      layer.appendChild(petal);
    }
  })();

  // ---------------------------------------------------------------------
  // 8. SCROLL REVEAL, MUSIC SWITCH, THEME COLOR, SCROLL HINT
  // ---------------------------------------------------------------------
  var parallaxSections = document.querySelectorAll('.js-parallax-section');
  var snapSections = document.querySelectorAll('.snap-section');
  var hasIO = 'IntersectionObserver' in window;

  if (hasIO) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('in-view');
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
    parallaxSections.forEach(function (s) { revealObserver.observe(s); });
  } else {
    parallaxSections.forEach(function (s) { s.classList.add('in-view'); });
  }

  var heroEl = document.getElementById('hero');
  var introEl = document.getElementById('intro');
  var ceremonyEl = document.getElementById('ceremony-section');

  if (hasIO && heroEl && introEl) {
    var audioObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        crossfade(entry.target === introEl);
      });
    }, { threshold: 0.35 });
    audioObserver.observe(introEl);
    audioObserver.observe(heroEl);
  }

  // Dynamic browser theme color
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  if (hasIO && themeMeta) {
    var themeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var dark = entry.target.classList.contains('bg-maroon-deep') || entry.target.tagName.toLowerCase() === 'footer';
        themeMeta.setAttribute('content', dark ? '#32151B' : '#F7F2E9');
      });
    }, { threshold: 0.5 });
    snapSections.forEach(function (s) { themeObserver.observe(s); });
  }

  // Scroll hint: hidden on the hero and footer, while the letter animates, and in
  // the ceremony section until the last event card. Tapping it moves to the next section.
  (function initScrollHint() {
    var hint = document.getElementById('scrollHint');
    if (!hint || !hasIO) return;
    var currentSection = null;
    var list = Array.prototype.slice.call(snapSections);

    function refresh() {
      if (!currentSection) return;
      var hide = inviteState !== 'open' ||
                 currentSection.id === 'hero' ||
                 currentSection.tagName.toLowerCase() === 'footer' ||
                 (currentSection === ceremonyEl && !hintState.ceremonyLast);
      hint.classList.toggle('show', !hide);
    }
    hintState.update = refresh;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        currentSection = entry.target;
        refresh();
      });
    }, { threshold: 0.5 });
    snapSections.forEach(function (s) { obs.observe(s); });

    hint.addEventListener('click', function () {
      var idx = list.indexOf(currentSection);
      if (idx > -1 && idx < list.length - 1) list[idx + 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  })();

  // ---------------------------------------------------------------------
  // 9. ENVELOPE <-> LETTER
  //    Open: seal lifts, flap unfolds, card slides out, then is pulled toward
  //    the viewer until it fills the screen (and the page unlocks).
  //    Back at the hero: the card shrinks, slides back in, flap folds shut.
  // ---------------------------------------------------------------------
  var inviteCardBtn = document.getElementById('inviteCardBtn');
  var inviteFlap = document.getElementById('inviteFlap');
  var inviteFlapBack = document.getElementById('inviteFlapBack');
  var inviteCardInner = document.getElementById('inviteCardInner');
  var inviteSeal = document.getElementById('inviteSeal');
  var inviteLabel = document.getElementById('inviteLabel');
  var letterOverlay = document.getElementById('letterOverlay');
  var letterCard = document.getElementById('letterCard');
  var letterTitle = document.getElementById('letterTitle');
  var letterNames = document.getElementById('letterNames');
  var letterTop = document.getElementById('letterTop');
  var letterBottom = document.getElementById('letterBottom');
  var inviteState = 'closed'; // closed | opening | open | closing
  var heroVisible = true;

  setText('letterTitle', CONFIG.event.titleHindi);
  setText('letterNames', (CONFIG.couple.groomName || '') + ' ❋ ' + (CONFIG.couple.brideName || ''));
  setText('letterBottom', [CONFIG.event.dateDisplay, CONFIG.event.cityLine].filter(Boolean).join(' · '));
  if (inviteCardBtn) inviteCardBtn.style.transition = 'opacity .5s ease';

  function placeCard(r) {
    letterCard.style.left = r.left + 'px';
    letterCard.style.top = r.top + 'px';
    letterCard.style.width = r.width + 'px';
    letterCard.style.height = r.height + 'px';
  }
  function fullRect() { var vv = window.visualViewport; return { left: 0, top: 0, width: Math.round(document.documentElement.clientWidth || window.innerWidth), height: Math.round((vv && vv.height) || window.innerHeight) }; }
  function setFonts(t, n) {
    letterTitle.style.fontSize = t + 'px';
    letterNames.style.fontSize = n + 'px';
    letterTop.style.fontSize = (t * 0.42) + 'px';
    letterBottom.style.fontSize = (n * 0.85) + 'px';
  }
  function smallFonts(w) { setFonts(w * 0.143, w * 0.107); }
  function fullFonts() {
    var vv = window.visualViewport;
    var w = Math.min(document.documentElement.clientWidth || window.innerWidth, (vv && vv.width) || window.innerWidth);
    var h = (vv && vv.height) || window.innerHeight;
    var scale = Math.min(w, h * 0.72);
    setFonts(Math.min(scale * 0.085, 40), Math.min(scale * 0.058, 25));
  }
  function later(fn, ms) { setTimeout(fn, ms); }

  function openEnvelope() {
    inviteState = 'opening';
    inviteCardBtn.style.pointerEvents = 'none';
    if (inviteLabel) inviteLabel.style.opacity = '0';

    inviteSeal.classList.add('opened');                           // seal lifts off
    inviteFlap.classList.add('opened');                           // front flap folds up
    later(function () { inviteFlapBack.classList.add('opened'); }, 250);   // flap lies open behind
    later(function () { inviteCardInner.classList.add('opened'); }, 520);  // card slides out

    // Card is out: pull it toward the viewer until it fills the screen.
    later(function () {
      var r = inviteCardInner.getBoundingClientRect();
      letterCard.classList.remove('anim', 'full');
      placeCard(r);
      smallFonts(r.width);
      letterOverlay.style.transition = 'none';
      letterOverlay.style.opacity = '1';
      letterOverlay.classList.add('on');
      void letterCard.offsetWidth;

      letterCard.classList.add('anim', 'full');
      placeCard(fullRect());
      fullFonts();
      later(function () { inviteCardBtn.style.opacity = '0'; inviteCardBtn.setAttribute('aria-expanded', 'true'); }, 700);

      // Fills the screen: unlock, jump to the intro underneath, fade the letter away.
      later(function () {
        lockScroll(false);
        var root = document.documentElement;
        if (introEl) introEl.classList.add('intro-hold');
        root.style.scrollBehavior = 'smooth';
        if (introEl) introEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        later(function () { root.style.scrollBehavior = ''; }, 950);
        // Letter drifts forward and dissolves into the photo; no intro text is visible yet.
        letterCard.style.transition = 'transform .8s cubic-bezier(.3,.6,.3,1)';
        letterCard.style.transform = 'scale(1)';
        letterOverlay.style.transition = 'opacity .8s ease';
        letterOverlay.style.opacity = '0';
        later(function () {
          letterOverlay.classList.remove('on');
          letterCard.style.transition = '';
          letterCard.style.transform = '';
          if (introEl) {
            introEl.classList.remove('intro-hold');
            void introEl.offsetWidth;
            introEl.classList.add('in-view');
          } // text + petals now rise in

          // The Ganesh welcome is a one-time opening screen. Remove it from
          // the scroll flow instead of fighting native scroll snapping with
          // a scroll-position clamp (which caused the up/down flicker).
          document.documentElement.classList.add('invitation-opened');
          var heroSection = document.getElementById('hero');
          if (heroSection) heroSection.style.display = 'none';
          document.documentElement.style.scrollSnapType = 'y proximity';

          inviteState = 'open';
          hintState.update();
          startInvitationAutoplay();
        }, 850);
      }, 1000);
    }, 1250);
  }

  function closeEnvelope() {
    inviteState = 'closing';
    hintState.update();
    lockScroll(true);

    // Full-screen letter comes back over the hero...
    letterCard.classList.remove('anim');
    letterCard.classList.add('full');
    placeCard(fullRect());
    fullFonts();
    letterCard.style.transition = 'none';
    letterCard.style.transform = 'scale(1)';
    letterOverlay.style.transition = 'none';
    letterOverlay.style.opacity = '0';
    letterOverlay.classList.add('on');
    void letterCard.offsetWidth;
    letterCard.style.transition = 'transform .35s cubic-bezier(.3,.6,.3,1)';
    letterCard.style.transform = 'scale(1)';
    letterOverlay.style.transition = 'opacity .35s ease';
    letterOverlay.style.opacity = '1';
    inviteCardBtn.style.opacity = '1';

    // ...shrinks back to the card's position at the envelope mouth...
    later(function () {
      var r = inviteCardInner.getBoundingClientRect();
      letterCard.style.transition = '';
      letterCard.style.transform = '';
      letterCard.classList.add('anim');
      letterCard.classList.remove('full');
      placeCard(r);
      smallFonts(r.width);

      // ...then slides back in, the flap folds over and the seal returns.
      later(function () {
        letterOverlay.style.transition = 'opacity .12s ease';
        letterOverlay.style.opacity = '0';
        later(function () { letterOverlay.classList.remove('on'); }, 130);
        inviteCardInner.classList.remove('opened');
        later(function () { inviteFlapBack.classList.remove('opened'); }, 600);
        later(function () { inviteFlap.classList.remove('opened'); }, 850);
        later(function () {
          inviteSeal.classList.remove('opened');
          if (inviteLabel) inviteLabel.style.opacity = '1';
          inviteCardBtn.style.pointerEvents = 'auto';
          inviteState = 'closed';
        }, 1200);
      }, 950);
    }, 400);
  }

  if (inviteCardBtn) {
    inviteCardBtn.addEventListener('click', function () {
      if (inviteState === 'closed') openEnvelope();
    });
  }


  // After the envelope opens, begin a gentle continuous scroll through the
  // invitation. Any guest interaction pauses the motion so the page remains
  // easy to read and navigate.
  var autoTourTimer = null;
  var autoTourFrame = null;
  var autoTourRunning = false;
  var autoTourPausedUntil = 0;
  var autoTourLastFrame = 0;
  var autoTourSpeed = 50; // pixels per second: deliberately slow and subtle

  function stopInvitationAutoplay() {
    autoTourRunning = false;
    if (autoTourTimer) clearTimeout(autoTourTimer);
    if (autoTourFrame) cancelAnimationFrame(autoTourFrame);
    autoTourTimer = null;
    autoTourFrame = null;
    document.documentElement.style.scrollSnapType = '';
    document.documentElement.style.scrollBehavior = '';
  }

  function startInvitationAutoplay() {
    if (autoTourRunning || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoTourRunning = true;
    autoTourLastFrame = 0;
    // Disable snap only while the gentle auto-scroll is active; otherwise
    // browser snapping can make a slow continuous movement feel jerky.
    document.documentElement.style.scrollSnapType = 'none';
    document.documentElement.style.scrollBehavior = 'auto';

    function tick(timestamp) {
      if (!autoTourRunning) return;
      if (Date.now() < autoTourPausedUntil) {
        autoTourLastFrame = 0;
        autoTourFrame = requestAnimationFrame(tick);
        return;
      }
      if (!autoTourLastFrame) autoTourLastFrame = timestamp;
      var delta = Math.min((timestamp - autoTourLastFrame) / 1000, 0.05);
      autoTourLastFrame = timestamp;
      var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (window.scrollY >= maxScroll - 2) {
        stopInvitationAutoplay();
        return;
      }
      window.scrollBy(0, autoTourSpeed * delta);
      autoTourFrame = requestAnimationFrame(tick);
    }

    // Let the envelope-to-letter transition finish before the page starts moving.
    autoTourTimer = setTimeout(function () {
      autoTourFrame = requestAnimationFrame(tick);
    }, 2200);
  }

  function postponeTour() {
    if (inviteState === 'open' && autoTourRunning) {
      autoTourPausedUntil = Date.now() + 12000;
      document.documentElement.style.scrollSnapType = 'none';
    }
  }
  document.addEventListener('touchstart', postponeTour, {passive:true});
  document.addEventListener('wheel', postponeTour, {passive:true});
  document.addEventListener('keydown', postponeTour);
  document.addEventListener('pointerdown', postponeTour, {passive:true});
  // The hero is removed from the document flow after opening, so reverse
  // scrolling cannot return to the Ganesh welcome and no scroll clamp is needed.

})();
