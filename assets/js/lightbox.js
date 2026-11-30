// Screens gallery.
// - Arrow buttons page the strip left and right (its scrollbar is hidden).
// - Clicking a screenshot opens it full size over a dimmed page.
//   In the viewer, drag sideways with the mouse or a finger (or use ← →) to move
//   between screens; the × button, a click outside the picture, or Esc closes it.
(function () {
  var strip = document.querySelector('.shots');
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (!strip || !links.length) return;

  // ---- strip paging ----
  var stripBtns = Array.prototype.slice.call(document.querySelectorAll('[data-strip]'));
  function stripStep() {
    var first = links[0].getBoundingClientRect().width;
    var gap = parseFloat(getComputedStyle(strip).columnGap) || 20;
    var perView = Math.max(1, Math.floor((strip.clientWidth + gap) / (first + gap)));
    return perView * (first + gap);
  }
  function updateStripBtns() {
    var max = strip.scrollWidth - strip.clientWidth - 2;
    stripBtns.forEach(function (b) {
      var dir = Number(b.getAttribute('data-strip'));
      b.disabled = dir < 0 ? strip.scrollLeft <= 2 : strip.scrollLeft >= max;
    });
  }
  stripBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      strip.scrollBy({ left: Number(b.getAttribute('data-strip')) * stripStep(), behavior: 'smooth' });
    });
  });
  strip.addEventListener('scroll', updateStripBtns, { passive: true });
  window.addEventListener('resize', updateStripBtns);
  updateStripBtns();

  // ---- viewer ----
  var dialog = document.querySelector('.lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return; // links still open the image

  var viewport = dialog.querySelector('.lightbox-viewport');
  var track = dialog.querySelector('.lightbox-track');
  var closeBtn = dialog.querySelector('.lightbox-close');
  if (!viewport || !track || !closeBtn) return; // page and script out of step: links still open the image
  var index = 0;

  // One slide per screenshot; full-size files load only when near the current one
  var slides = links.map(function () {
    var slide = document.createElement('div');
    slide.className = 'lightbox-slide';
    var img = document.createElement('img');
    img.draggable = false;
    img.decoding = 'async';
    slide.appendChild(img);
    track.appendChild(slide);
    return img;
  });

  function load(i) {
    if (i < 0 || i >= links.length) return;
    var img = slides[i];
    if (!img.getAttribute('src')) img.src = links[i].getAttribute('href');
    var thumb = links[i].querySelector('img');
    img.alt = thumb ? thumb.alt : '';
  }

  function place(offsetPx, animate) {
    track.classList.toggle('no-anim', !animate);
    track.style.transform = 'translate3d(' + (-index * viewport.clientWidth + (offsetPx || 0)) + 'px,0,0)';
  }

  function go(i, animate) {
    index = Math.max(0, Math.min(links.length - 1, i));
    load(index); load(index - 1); load(index + 1);
    slides.forEach(function (img, n) { img.parentNode.setAttribute('aria-hidden', n === index ? 'false' : 'true'); });
    place(0, animate);
    // keep the strip in step so closing lands on the same screen
    var link = links[index];
    var left = link.offsetLeft - strip.offsetLeft;
    if (left < strip.scrollLeft || left + link.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: left, behavior: 'auto' });
    }
  }

  function open(i) {
    document.documentElement.classList.add('lightbox-open');
    dialog.showModal();
    go(i, false);
    closeBtn.focus();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      try {
        open(i);
      } catch (err) {
        // never leave a dead click: fall back to opening the image itself
        if (dialog.open) dialog.close();
        window.location.href = link.href;
      }
    });
  });

  closeBtn.addEventListener('click', close);

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, true); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, true); }
  });

  window.addEventListener('resize', function () { if (dialog.open) place(0, false); });

  // ---- drag (mouse, pen and touch) ----
  var drag = null;      // { id, x, y, t, dx, horizontal }
  var moved = false;    // suppresses the click that ends a drag

  viewport.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, horizontal: null, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
    moved = false;
  });

  viewport.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    var dy = e.clientY - drag.y;
    if (drag.horizontal === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      drag.horizontal = Math.abs(dx) > Math.abs(dy);
      if (!drag.horizontal) { drag = null; return; }
      try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* keep dragging without capture */ }
      viewport.classList.add('dragging');
    }
    moved = true;
    // speed of the last movement, for flick gestures
    var dt = e.timeStamp - drag.lastT;
    if (dt > 0) drag.v = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX; drag.lastT = e.timeStamp;
    // resist at the first and last screen
    var atEdge = (index === 0 && dx > 0) || (index === links.length - 1 && dx < 0);
    drag.dx = atEdge ? dx * 0.3 : dx;
    place(drag.dx, false);
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    viewport.classList.remove('dragging');
    if (drag.horizontal) {
      var width = viewport.clientWidth;
      var flick = Math.abs(drag.v) > 0.45 && e.timeStamp - drag.lastT < 100;
      var far = Math.abs(drag.dx) > width * 0.18;
      var dir = 0;
      if (far || flick) dir = (flick ? drag.v : drag.dx) < 0 ? 1 : -1;
      go(index + dir, true);
    }
    drag = null;
  }
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // A click outside the picture (that wasn't the end of a drag) closes the viewer
  viewport.addEventListener('click', function (e) {
    if (moved) { moved = false; return; }
    var r = slides[index].getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) close();
  });

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('lightbox-open');
    viewport.classList.remove('dragging');
    drag = null;
    links[index].focus({ preventScroll: true });
  });
})();
