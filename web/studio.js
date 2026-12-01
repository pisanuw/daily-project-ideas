/* HintWise Studio: the little the studio pages do in the browser.
   - Demo videos stop for visitors who ask for reduced motion.
   - The browser toolbar colour follows the light and dark switch.
   The Apps page's filters are the browse page's catalog (app.js, since
   1 Dec 2026). Without this script every link still works. */
(function () {
  'use strict';

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function settleVideos() {
    if (!still || !still.matches) return;
    document.querySelectorAll('video[autoplay]').forEach(function (v) {
      v.removeAttribute('autoplay');
      v.pause();
      v.currentTime = 0;
    });
  }
  settleVideos();
  if (still && still.addEventListener) still.addEventListener('change', settleVideos);

  // The browser's toolbar colour (theme-color) follows the page's theme, which
  // the light and dark switch sets on <html>, not only the device setting.
  var chrome = document.querySelectorAll('meta[name="theme-color"]');
  function paintChrome() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    chrome.forEach(function (m) { m.setAttribute('content', dark ? '#12141a' : '#fcfbf8'); });
  }
  paintChrome();
  document.addEventListener('hw-themechange', paintChrome);

})();
