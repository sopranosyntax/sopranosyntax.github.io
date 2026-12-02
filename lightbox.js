// Click a screenshot to view it full size; arrows, keys and swipes move between the app's screenshots.
(function () {
  var links = document.querySelectorAll('.shot-link');
  if (!links.length || !window.HTMLDialogElement) return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Screenshot');
  dlg.innerHTML =
    '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous screenshot">&#8249;</button>' +
    '<img class="lb-img" alt="">' +
    '<button type="button" class="lb-next" aria-label="Next screenshot">&#8250;</button>' +
    '<p class="lb-count" aria-live="polite"></p>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('.lb-img');
  var prev = dlg.querySelector('.lb-prev');
  var next = dlg.querySelector('.lb-next');
  var count = dlg.querySelector('.lb-count');
  var group = [], index = 0;

  function show(i) {
    index = (i + group.length) % group.length;
    var a = group[index];
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img').alt;
    count.textContent = (index + 1) + ' / ' + group.length;
    var single = group.length < 2;
    prev.hidden = next.hidden = single;
  }

  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      group = Array.prototype.slice.call(a.parentNode.querySelectorAll('.shot-link'));
      show(group.indexOf(a));
      dlg.showModal();
    });
  });

  prev.addEventListener('click', function () { show(index - 1); });
  next.addEventListener('click', function () { show(index + 1); });
  dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (group.length < 2) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  dlg.addEventListener('close', function () { img.removeAttribute('src'); });

  var x0 = null;
  dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (x0 === null || group.length < 2) return;
    var dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });
})();
