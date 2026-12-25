(function () {
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  var PHONE = '+19453857272';

  function openText(msg) {
    location.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(msg);
  }

  // "Text my location" and the "What happened?" buttons:
  // try to attach a map pin so the customer doesn't have to know where they are.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.js-loc');
    if (!a) return;
    var base = a.getAttribute('data-msg') || 'I need help.';
    if (!navigator.geolocation) return; // plain sms: link still works
    e.preventDefault();
    var label = a.querySelector('.loc-status');
    if (label) label.textContent = 'Finding you...';
    var done = false;
    function fallback() {
      if (done) return; done = true;
      if (label) label.textContent = '';
      openText(base + " I'm at: ");
    }
    var timer = setTimeout(fallback, 9000);
    navigator.geolocation.getCurrentPosition(function (pos) {
      if (done) return; done = true; clearTimeout(timer);
      if (label) label.textContent = '';
      var lat = pos.coords.latitude.toFixed(5), lng = pos.coords.longitude.toFixed(5);
      openText(base + ' My location: https://maps.google.com/?q=' + lat + ',' + lng);
    }, function () { clearTimeout(timer); fallback(); }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 });
  });
})();
