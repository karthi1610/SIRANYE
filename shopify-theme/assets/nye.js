(function () {
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ticket counter -> Shopify checkout via cart permalink */
  $$('[data-tickets]').forEach(function (grid) {
    var gst = Number(grid.dataset.gst || 0) / 100;
    var currency = grid.dataset.currency || 'INR';
    var bar = document.querySelector('[data-bar]');
    var go = document.querySelector('[data-go]');
    var cards = $$('.tk', grid);
    var q = cards.map(function () { return 0; });
    var fmt = function (paise) {
      try { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(Math.round(paise / 100)); }
      catch (e) { return '₹' + Math.round(paise / 100).toLocaleString('en-IN'); }
    };
    function render() {
      var count = 0, sub = 0;
      cards.forEach(function (c, i) {
        var out = c.querySelector('output'); if (!out) return;
        var btns = c.querySelectorAll('.step button');
        var max = Number(c.dataset.max || 10);
        out.textContent = q[i];
        c.classList.toggle('on', q[i] > 0);
        btns[0].disabled = q[i] === 0;
        btns[1].disabled = !c.dataset.variant || q[i] >= max;
        count += q[i]; sub += q[i] * Number(c.dataset.price || 0);
      });
      var tax = Math.round(sub * gst);
      if (bar) {
        bar.classList.toggle('show', count > 0);
        document.body.classList.toggle('has-bar', count > 0);
        bar.querySelector('[data-bar-total]').textContent = fmt(sub + tax);
        bar.querySelector('[data-bar-sub]').textContent = count
          ? count + ' ticket' + (count > 1 ? 's' : '') + (gst ? ' · incl. ' + fmt(tax) + ' GST (est.)' : '')
          : 'No tickets selected';
      }
      if (go) go.disabled = !count;
    }
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-d]'); if (!b) return;
      var c = b.closest('.tk'); var i = cards.indexOf(c);
      var max = Number(c.dataset.max || 10);
      q[i] = Math.max(0, Math.min(max, q[i] + Number(b.dataset.d)));
      render();
    });
    if (go) go.addEventListener('click', function () {
      var parts = [];
      cards.forEach(function (c, i) { if (q[i] > 0 && c.dataset.variant) parts.push(c.dataset.variant + ':' + q[i]); });
      if (!parts.length) return;
      go.disabled = true; go.textContent = 'Opening secure checkout…';
      var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
      window.location.href = root + 'cart/' + parts.join(',');
    });
    window.addEventListener('pageshow', function () { if (go) { go.textContent = go.dataset.label || go.textContent; } render(); });
    if (go) go.dataset.label = go.textContent;
    render();
  });

  /* countdown */
  $$('[data-countdown]').forEach(function (cd) {
    var start = Date.parse(cd.dataset.countdown);
    if (isNaN(start)) return;
    var pad = function (n) { return String(n).padStart(2, '0'); };
    function tick() {
      var d = Math.max(0, start - Date.now());
      cd.querySelector('[data-d]').textContent = Math.floor(d / 864e5);
      cd.querySelector('[data-h]').textContent = pad(Math.floor(d / 36e5) % 24);
      cd.querySelector('[data-m]').textContent = pad(Math.floor(d / 6e4) % 60);
      cd.querySelector('[data-s]').textContent = pad(Math.floor(d / 1e3) % 60);
    }
    tick(); setInterval(tick, 1000);
  });

  /* floating lanterns */
  var lantern = '<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0"/><stop offset=".6" stop-color="#ff9a3c"/><stop offset="1" stop-color="#d9531f"/></linearGradient><radialGradient id="lf" cx=".5" cy=".85" r=".5"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient></defs>' +
    '<path d="M8 4 Q20 0 32 4 L36 44 Q20 50 4 44 Z" fill="url(#lg)"/><path d="M4 44 Q20 50 36 44" stroke="#8a2d10" stroke-width="2" fill="none"/><ellipse cx="20" cy="40" rx="12" ry="8" fill="url(#lf)"/><path d="M20 3 L20 46" stroke="#ffffff22"/>';
  var seeds = [[6,26,22,0],[16,18,30,-9],[28,14,26,-4],[70,22,24,-12],[82,30,20,-2],[92,16,28,-15],[40,12,34,-18],[60,16,32,-7],[3,12,36,-20],[96,24,22,-6]];
  $$('[data-sky]').forEach(function (sky) {
    sky.innerHTML = seeds.map(function (s) {
      return '<svg viewBox="0 0 40 50" style="left:' + s[0] + '%;width:' + s[1] + 'px;height:' + (s[1] * 1.25) + 'px;animation-duration:' + s[2] + 's;animation-delay:' + s[3] + 's">' + lantern + '</svg>';
    }).join('');
  });
})();
