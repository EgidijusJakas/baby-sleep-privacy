// The menus are <details> elements and work without this file.
// It only closes them on Escape, on a click elsewhere and after a choice.
(function () {
  var menus = document.querySelectorAll('.drop, .menu');
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) {
      if (!m.contains(e.target) || e.target.closest('a')) m.open = false;
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) {
      if (!m.open) return;
      var inside = m.contains(document.activeElement);
      m.open = false;
      if (inside) m.querySelector('summary').focus();
    });
  });
  menus.forEach(function (m) {
    m.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !m.contains(e.relatedTarget)) m.open = false;
    });
  });
})();
