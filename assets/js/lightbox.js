// Screens gallery.
// - Arrow buttons page the strip left and right (its scrollbar is hidden).
// - Clicking a screenshot opens it full size over a dimmed page.
//   In the viewer: ‹ › buttons, ← → keys or a sideways swipe move between screens;
//   the × button, a click outside the picture, or Esc closes it.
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

  var img = dialog.querySelector('.lightbox-img');
  var closeBtn = dialog.querySelector('.lightbox-close');
  var prevBtn = dialog.querySelector('.lightbox-prev');
  var nextBtn = dialog.querySelector('.lightbox-next');
  var index = 0;

  function show(i) {
    index = Math.max(0, Math.min(links.length - 1, i));
    var link = links[index];
    var thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === links.length - 1;
    // keep the strip in step so closing lands on the same screen
    var left = link.offsetLeft - strip.offsetLeft;
    if (left < strip.scrollLeft || left + link.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: left, behavior: 'auto' });
    }
  }

  function open(i) {
    show(i);
    document.documentElement.classList.add('lightbox-open');
    dialog.showModal();
    closeBtn.focus();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      open(i);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { show(index - 1); });
  nextBtn.addEventListener('click', function () { show(index + 1); });

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  // Swipe sideways on touch screens
  var startX = null, startY = null;
  dialog.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX; startY = e.touches[0].clientY;
  }, { passive: true });
  dialog.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      show(index + (dx < 0 ? 1 : -1));
    }
  });
  var swiped = false;

  // Anything that isn't the picture or a button counts as the margin
  dialog.addEventListener('click', function (e) {
    if (swiped) { swiped = false; return; }
    if (e.target === img || e.target.closest('button')) return;
    close();
  });

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('lightbox-open');
    img.removeAttribute('src');
    links[index].focus({ preventScroll: true });
  });
})();
