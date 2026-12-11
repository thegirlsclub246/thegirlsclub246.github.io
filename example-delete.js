/* Delete examples: every faded "Example only" preview in an app gets a
   "✕ Delete example" button. A deleted example stays gone on this device.
   Examples are never saved as data, so this only remembers which ones to hide. */
(function () {
  var KEY = 'exDeleted:' + location.pathname.replace(/[^/]*$/, '');
  var gone;
  try { gone = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { gone = []; }

  var css = document.createElement('style');
  css.textContent =
    '.exwrap{position:relative;display:block;list-style:none;padding:0;margin:0;border:0;background:none}' +
    '.exwrap>.exdel{position:absolute;z-index:3;left:12px;top:-12px;margin:0;' +
    'background:#FFFFFF !important;color:#C2412D !important;border:2px solid #C2412D !important;' +
    'border-radius:999px;font:800 11.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif;padding:5px 10px;' +
    'min-height:24px;cursor:pointer;color-scheme:light;-webkit-tap-highlight-color:transparent;box-shadow:0 1px 3px rgba(0,0,0,.12)}' +
    '.exwrap>.exdel:active{transform:scale(.97)}';
  document.head.appendChild(css);

  function tagOf(el) {
    var t = el.querySelector(':scope > .sample-tag, :scope > .tag');
    return t && /example only/i.test(t.textContent) ? t : null;
  }
  function idOf(el) {
    var s = el.textContent.replace(/example only/i, '').replace(/\s+/g, ' ').trim(), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(gone)); } catch (e) {} }

  function handle(el) {
    if (el.dataset.exdel || !tagOf(el)) return;
    el.dataset.exdel = '1';
    var id = idOf(el);
    if (gone.indexOf(id) > -1) { el.remove(); return; }
    var wrap = document.createElement(el.tagName === 'LI' ? 'li' : 'div');
    wrap.className = 'exwrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'exdel';
    btn.textContent = '✕ Delete example';
    btn.setAttribute('aria-label', 'Delete this example');
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (gone.indexOf(id) < 0) gone.push(id);
      save();
      wrap.remove();
    });
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(btn);
    wrap.appendChild(el);
    place(wrap, btn, tagOf(el));
  }

  /* Sit the button on the same line as the "Example only" tag, so it never covers the example. */
  function place(wrap, btn, tag) {
    var w = wrap.getBoundingClientRect(), t = tag.getBoundingClientRect(), b = btn.getBoundingClientRect();
    if (!w.width || !t.width) {
      /* Rendered while hidden (another tab): place it once it comes into view. */
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); place(wrap, btn, tag); } });
        io.observe(wrap);
      }
      return;
    }
    btn.style.top = Math.round(t.top - w.top + (t.height - b.height) / 2) + 'px';
    if (getComputedStyle(tag).position === 'absolute') { btn.style.left = 'auto'; btn.style.right = Math.round(w.right - t.left + 8) + 'px'; }
    else btn.style.left = Math.round(t.right - w.left + 8) + 'px';
  }

  function scan(root) {
    if (!root.querySelectorAll) return;
    if (root.matches && root.matches('.sample, .example')) handle(root);
    root.querySelectorAll('.sample, .example').forEach(handle);
  }

  scan(document.body || document.documentElement);
  new MutationObserver(function (list) {
    list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
