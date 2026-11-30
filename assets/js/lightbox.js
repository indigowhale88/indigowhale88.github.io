// Screens gallery: click a screenshot to see it full size over a dimmed page.
// Closes on the × button, a click outside the picture, or Esc.
(function () {
  var dialog = document.querySelector('.lightbox');
  var links = document.querySelectorAll('[data-lightbox]');
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return; // links still open the image

  var img = dialog.querySelector('.lightbox-img');
  var closeBtn = dialog.querySelector('.lightbox-close');
  var opener = null;

  function open(link) {
    var thumb = link.querySelector('img');
    opener = link;
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    document.documentElement.classList.add('lightbox-open');
    dialog.showModal();
    closeBtn.focus();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      open(link);
    });
  });

  closeBtn.addEventListener('click', close);

  // Anything that isn't the picture itself counts as the margin
  dialog.addEventListener('click', function (e) {
    if (e.target !== img) close();
  });

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('lightbox-open');
    img.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
  });
})();
