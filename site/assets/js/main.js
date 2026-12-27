// dev_zone — shared scripts
(function () {
  // Umami custom event (no-op if analytics is blocked or not loaded)
  var track = function (name, data) { try { if (window.umami) window.umami.track(name, data); } catch (e) {} };

  // Mobile menu
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  if (btn && menu) btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Mini 3x3 sliding puzzle (home page)
  var board = document.getElementById('board');
  if (board) {
    var movesEl = document.getElementById('moves'), hint = document.getElementById('hint');
    var tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0], moves = 0;
    var nb = function (i) { var r = Math.floor(i / 3), c = i % 3, n = []; if (r > 0) n.push(i - 3); if (r < 2) n.push(i + 3); if (c > 0) n.push(i - 1); if (c < 2) n.push(i + 1); return n; };
    var shuffle = function () { var e = 8, last = -1; for (var k = 0; k < 60; k++) { var ns = nb(e).filter(function (x) { return x !== last; }); var p = ns[Math.floor(Math.random() * ns.length)]; tiles[e] = tiles[p]; tiles[p] = 0; last = e; e = p; } if (tiles.join() === '1,2,3,4,5,6,7,8,0') shuffle(); };
    var render = function () {
      board.innerHTML = '';
      tiles.forEach(function (v, i) {
        var b = document.createElement('button');
        b.className = 'tile' + (v === 0 ? ' empty' : '') + (v === i + 1 ? ' ok' : '');
        b.textContent = v || '';
        b.setAttribute('aria-label', v ? 'Tile ' + v : 'Empty space');
        if (v) b.onclick = function () { move(i); }; else b.tabIndex = -1;
        board.appendChild(b);
      });
    };
    var move = function (i) {
      var e = tiles.indexOf(0);
      if (nb(e).indexOf(i) < 0) return;
      tiles[e] = tiles[i]; tiles[i] = 0; moves++; movesEl.textContent = moves; render();
      if (tiles.join() === '1,2,3,4,5,6,7,8,0') {
        track('mini_puzzle_solved', { moves: moves });
        hint.innerHTML = 'Solved in ' + moves + ' moves! 🎉 <a href="/num-slide">Play the full game →</a>';
      }
    };
    shuffle(); render();
  }

  // Contact form (Web3Forms) — submits without leaving the page
  var form = document.querySelector('form.contact');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var status = form.querySelector('.form-status'), submit = form.querySelector('[type=submit]');
    if (form.access_key.value.indexOf('YOUR_') === 0) {
      status.className = 'form-status err';
      status.textContent = 'Contact form is not set up yet (missing access key).';
      return;
    }
    submit.disabled = true; status.className = 'form-status'; status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success) { track('contact_sent', { topic: form.topic.value }); form.reset(); status.className = 'form-status ok'; status.textContent = 'Thanks! Your message was sent. I usually reply within 2–3 days.'; }
        else throw new Error(d.message);
      })
      .catch(function () { status.className = 'form-status err'; status.textContent = 'Sorry, something went wrong. Please try again later.'; })
      .then(function () { submit.disabled = false; });
  });
})();
