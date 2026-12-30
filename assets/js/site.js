// Preserve external links opening in a new tab without affecting internal navigation.
document.querySelectorAll('a[href]').forEach(function (link) {
  var destination = new URL(link.href, window.location.href);
  if (/^https?:$/.test(destination.protocol) && destination.origin !== window.location.origin) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
});

// Keep the existing responsive navigation behavior and expose its state to assistive technology.
var navigationButton = document.querySelector('#site-nav button');
if (navigationButton) {
  navigationButton.addEventListener('click', function () {
    navigationButton.setAttribute('aria-expanded', String(!document.getElementById('navigation-overflow').classList.contains('hidden')));
  });
}
