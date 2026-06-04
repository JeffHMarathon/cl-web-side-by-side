/**
 * Loads web.png with a placeholder when missing.
 * Usage: <img data-compare-img src="01-clients-list/web.png" alt="Web screenshot" />
 */
(function () {
  function placeholder(img) {
    const wrap = document.createElement('div');
    wrap.className = 'img-placeholder';
    wrap.innerHTML =
      '<strong>Web screenshot not added yet</strong>' +
      'Save a browser capture as <code>web.png</code> in this comparison folder.<br>' +
      'See <code>CAPTURE.md</code> in that folder for URL and viewport.';
    img.replaceWith(wrap);
  }

  document.querySelectorAll('img[data-compare-img]').forEach(function (img) {
    img.addEventListener('error', function () {
      placeholder(img);
    });
    if (img.complete && img.naturalWidth === 0) {
      placeholder(img);
    }
  });
})();
