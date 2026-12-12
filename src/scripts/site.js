/* Pulsar OS downloads — shared behaviour.
 *
 * The HTML is a static, hand-editable template. Everything that changes with a
 * release (editions, versions, filenames, sizes, checksums) is read at runtime
 * from isos.json (ISO page) and releases.json (recovery page), which are the
 * only files GitHub Actions updates.
 */
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'downloads';
  var KIND = page === 'recovery' ? 'recovery' : 'iso';
  var MANIFEST_URL = KIND === 'recovery' ? '/releases.json' : '/isos.json';

  // Translated strings are injected by the Astro layout for the current
  // language, so the page language never has to be duplicated here.
  var I18N = window.__PULSAR_I18N__ || {};
  var FLASH_URL = I18N.flashUrl || '/flash';
  var PREVIEW_URL = 'https://2.inled.es';

  function T(path, vars) {
    var node = I18N;
    var parts = String(path).split('.');
    for (var i = 0; i < parts.length; i++) {
      if (node === null || node === undefined) break;
      node = node[parts[i]];
    }
    var text = typeof node === 'string' ? node : path;
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, function (m, key) {
        return Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : m;
      });
    }
    return text;
  }

  function kindLabel() {
    return KIND === 'recovery' ? T('runtime.recovery') : T('runtime.iso');
  }

  var els = {
    editions: document.getElementById('edition-tabs'),
    versions: document.getElementById('version-tabs'),
    cards: document.getElementById('cards'),
    editionCount: document.getElementById('edition-count'),
    select: document.getElementById('v-select'),
    drop: document.getElementById('v-drop'),
    fileInput: document.getElementById('v-file'),
    fileinfo: document.getElementById('v-fileinfo'),
    fname: document.getElementById('v-fname'),
    fsize: document.getElementById('v-fsize'),
    change: document.getElementById('v-change'),
    progress: document.getElementById('v-progress'),
    bar: document.getElementById('v-bar'),
    result: document.getElementById('v-result'),
    icon: document.getElementById('v-icon'),
    title: document.getElementById('v-title'),
    detail: document.getElementById('v-detail')
  };

  var state = { data: null, edition: '', version: '' };
  var verifierIndex = [];

  /* ---------------------------------------------------------------- data */

  function fetchJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function editionOrder(data) {
    var editions = data.editions || {};
    var latest = data.latest_edition;
    var ids = Object.keys(editions);
    ids.sort(function (a, b) {
      return (editions[a].name || a).localeCompare(editions[b].name || b);
    });
    if (latest && ids.indexOf(latest) !== -1) {
      ids.splice(ids.indexOf(latest), 1);
      ids.unshift(latest);
    }
    return ids;
  }

  function versionNumber(v) {
    var m = String(v).match(/(\d+)\.(\d+)(?:\.(\d+))?/);
    if (m) return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3] || '0', 10)];
    var digits = String(v).match(/\d+/g) || [];
    return digits.map(function (n) { return parseInt(n, 10); });
  }

  function isStable(node) {
    var branch = String((node && node.branch) || '').toLowerCase();
    if (branch) return branch !== 'unstable';
    return !/beta|rc|alpha|pre|dev/.test(String(node && node.version || ''));
  }

  function sortVersions(versionsObj) {
    return Object.keys(versionsObj).sort(function (a, b) {
      var na = versionNumber(a);
      var nb = versionNumber(b);
      var len = Math.max(na.length, nb.length);
      for (var i = 0; i < len; i++) {
        var da = na[i] || 0;
        var db = nb[i] || 0;
        if (da !== db) return db - da;
      }
      return (isStable(versionsObj[b]) ? 1 : 0) - (isStable(versionsObj[a]) ? 1 : 0);
    });
  }

  function versionLabel(version, node) {
    var branch = String((node && node.branch) || '').toLowerCase();
    return branch && branch !== 'stable' ? version + ' (' + branch + ')' : version;
  }

  function editionVersions(eid) {
    return (state.data.editions[eid] || {}).versions || {};
  }

  function basesOf(node) {
    return ['arch', 'debian'].concat(Object.keys(node).filter(function (k) {
      return k !== 'arch' && k !== 'debian' && node[k] && typeof node[k] === 'object' && (node[k].grub || node[k].refind);
    }));
  }

  function formatSize(bytes) {
    bytes = Number(bytes) || 0;
    if (bytes <= 0) return T('runtime.sizeUnknown');
    var units = ['B', 'KB', 'MB', 'GB', 'TB'];
    var i = 0;
    var val = bytes;
    while (val >= 1024 && i < units.length - 1) { val /= 1024; i++; }
    return val.toFixed(2) + ' ' + units[i];
  }

  function fileName(url) {
    return String(url || '').split('/').pop().split('?')[0];
  }

  function baseLabel(base) { return base === 'arch' ? 'Arch Linux' : (base === 'debian' ? 'Debian' : base); }
  function bootLabel(boot) { return boot === 'grub' ? 'GRUB' : (boot === 'refind' ? 'rEFInd' : boot); }

  function entriesFor(eid, version) {
    var node = editionVersions(eid)[version] || {};
    var out = [];
    basesOf(node).forEach(function (base) {
      var boots = node[base] || {};
      Object.keys(boots).forEach(function (boot) {
        var info = boots[boot] || {};
        var url = KIND === 'recovery' ? info.squashfs : info.iso;
        if (!url) return;
        out.push({ base: base, boot: boot, info: info, url: url });
      });
    });
    return out;
  }

  /* ---------------------------------------------------------------- render */

  function renderEditions() {
    var editions = state.data.editions || {};
    els.editions.innerHTML = '';
    editionOrder(state.data).forEach(function (eid) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'edition-tab';
      btn.dataset.edition = eid;
      btn.textContent = editions[eid].name || eid;
      els.editions.appendChild(btn);
    });
    if (els.editionCount) {
      els.editionCount.textContent = T('runtime.editionsAvailable', { n: Object.keys(editions).length });
    }
  }

  function renderVersions(eid) {
    var versions = editionVersions(eid);
    var order = sortVersions(versions);
    els.versions.innerHTML = '';
    order.forEach(function (v) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'version-tab';
      btn.dataset.version = v;
      btn.textContent = versionLabel(v, versions[v]);
      els.versions.appendChild(btn);
    });
    return order;
  }

  function cardFor(eid, version, entry) {
    var info = entry.info;
    var name = (state.data.editions[eid] || {}).name || eid;
    var sha = info.sha256 || '';

    var card = document.createElement('div');
    card.className = 'card';

    var head = document.createElement('div');
    head.className = 'card-head';
    head.innerHTML =
      '<div>' +
        '<div class="chips">' +
          '<span class="chip ' + (entry.base === 'arch' ? 'chip-arch' : 'chip-debian') + '">' + baseLabel(entry.base) + '</span>' +
          '<span class="chip chip-ver">' + bootLabel(entry.boot) + '</span>' +
        '</div>' +
        '<h3>' + name + ' · ' + version + '</h3>' +
        '<div class="meta">' + baseLabel(entry.base) + ' &middot; ' + bootLabel(entry.boot) + ' ' + T('runtime.boot') + ' &middot; ' + formatSize(info.size_bytes) + '</div>' +
      '</div>';
    card.appendChild(head);

    var file = document.createElement('div');
    file.className = 'file-block';
    var fname = fileName(entry.url);
    file.innerHTML =
      '<div class="fname">' + fname + '</div>' +
      '<div class="hash">SHA-256 &nbsp;' + (sha || T('runtime.notPublished')) + '</div>';
    card.appendChild(file);

    var isDisabled = /2\.0/.test(String(version || ''));

    if (isDisabled) {
      // 2.0 preview builds are not downloadable yet: link to the progress site.
      var preview = document.createElement('a');
      preview.className = 'btn btn-block dl-20';
      preview.href = PREVIEW_URL;
      preview.target = '_blank';
      preview.rel = 'noopener';
      preview.setAttribute('aria-label', 'Pulsar OS 2.0');
      preview.innerHTML =
        '<span class="dl-20__smoke" aria-hidden="true"></span>' +
        '<span class="dl-20__word">2.0</span>';
      card.appendChild(preview);
    } else {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-block dl-btn';
      btn.textContent = KIND === 'recovery' ? T('runtime.downloadRecovery') : T('runtime.downloadIso');
      btn.dataset.url = entry.url;
      btn.dataset.name = fname;
      btn.dataset.version = version;
      btn.dataset.kind = KIND;
      card.appendChild(btn);
    }

    var how = document.createElement('a');
    how.className = 'instructions-link';
    how.href = FLASH_URL;
    how.target = '_blank';
    how.rel = 'noopener';
    how.textContent = T('runtime.howToFlash');
    card.appendChild(how);

    return card;
  }

  function renderCards(eid, version) {
    els.cards.innerHTML = '';
    var entries = entriesFor(eid, version);
    if (!entries.length) {
      var p = document.createElement('p');
      p.className = 'empty-note';
      p.textContent = KIND === 'recovery' ? T('runtime.noRecoveryImages') : T('runtime.noIsoImages');
      els.cards.appendChild(p);
      return;
    }
    var grid = document.createElement('div');
    grid.className = 'card-grid';
    entries.forEach(function (entry) { grid.appendChild(cardFor(eid, version, entry)); });
    els.cards.appendChild(grid);
  }

  function setActiveEdition(eid) {
    state.edition = eid;
    Array.prototype.forEach.call(els.editions.querySelectorAll('.edition-tab'), function (t) {
      t.classList.toggle('active-tab', t.dataset.edition === eid);
    });
    var order = renderVersions(eid);
    var edition = state.data.editions[eid] || {};
    var preferred = edition.latest_version;
    state.version = order.indexOf(preferred) !== -1 ? preferred : order[0];
    setActiveVersion(state.version);
  }

  function setActiveVersion(version) {
    state.version = version;
    Array.prototype.forEach.call(els.versions.querySelectorAll('.version-tab'), function (t) {
      t.classList.toggle('active-tab', t.dataset.version === version);
    });
    renderCards(state.edition, version);
    syncVerifier();
  }

  /* ------------------------------------------------------------- verifier */

  function buildVerifierIndex() {
    verifierIndex = [];
    var seen = {};
    var edData = state.data.editions || {};

    Object.keys(edData).forEach(function (eid) {
      var name = edData[eid].name || eid;
      var versions = edData[eid].versions || {};
      Object.keys(versions).forEach(function (version) {
        var node = versions[version] || {};
        basesOf(node).forEach(function (base) {
          var boots = node[base] || {};
          Object.keys(boots).forEach(function (boot) {
            var info = boots[boot] || {};
            var url = KIND === 'recovery' ? info.squashfs : info.iso;
            var sha = info.sha256 || '';
            if (!url || !sha) return;
            var key = KIND + '|' + eid + '|' + version + '|' + base + '|' + boot;
            if (seen[key]) return;
            seen[key] = true;
            verifierIndex.push({
              sha: sha,
              name: fileName(url),
              label: name + ' · ' + version + ' · ' + baseLabel(base) + ' · ' + bootLabel(boot) + ' · ' + kindLabel(),
              edition: eid,
              version: version
            });
          });
        });
      });
    });
  }

  function syncVerifier() {
    if (!els.select) return;
    var options = verifierIndex.filter(function (item) {
      return item.edition === state.edition && item.version === state.version;
    });
    els.select.innerHTML = '';
    if (!options.length) {
      var placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = T('runtime.noChecksum');
      els.select.appendChild(placeholder);
      els.select.disabled = true;
      return;
    }
    els.select.disabled = false;
    options.forEach(function (item) {
      var opt = document.createElement('option');
      opt.value = item.sha;
      opt.textContent = item.label;
      opt.dataset.name = item.name;
      els.select.appendChild(opt);
    });
  }

  var busy = false;

  function fmtSize(n) {
    if (n < 1024) return n + ' B';
    var u = ['KB', 'MB', 'GB', 'TB'];
    var i = -1;
    do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
    return n.toFixed(2) + ' ' + u[i];
  }

  var K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function Sha256() {
    this.h = new Uint32Array([
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ]);
    this.buf = new Uint8Array(64);
    this.buflen = 0;
    this.len = 0;
  }

  Sha256.prototype.process = function (block) {
    var w = new Uint32Array(64);
    var i;
    for (i = 0; i < 16; i++) {
      w[i] = (block[i * 4] << 24) | (block[i * 4 + 1] << 16) | (block[i * 4 + 2] << 8) | block[i * 4 + 3];
    }
    for (i = 16; i < 64; i++) {
      var s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      var s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    var a = this.h[0], b = this.h[1], c = this.h[2], d = this.h[3];
    var e = this.h[4], f = this.h[5], g = this.h[6], h = this.h[7];
    for (i = 0; i < 64; i++) {
      var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
      var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0;
      d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    this.h[0] = (this.h[0] + a) | 0; this.h[1] = (this.h[1] + b) | 0;
    this.h[2] = (this.h[2] + c) | 0; this.h[3] = (this.h[3] + d) | 0;
    this.h[4] = (this.h[4] + e) | 0; this.h[5] = (this.h[5] + f) | 0;
    this.h[6] = (this.h[6] + g) | 0; this.h[7] = (this.h[7] + h) | 0;
  };

  Sha256.prototype.update = function (data) {
    this.len += data.length;
    var i = 0;
    if (this.buflen) {
      var need = 64 - this.buflen;
      var take = Math.min(need, data.length);
      this.buf.set(data.subarray(0, take), this.buflen);
      this.buflen += take;
      i = take;
      if (this.buflen === 64) { this.process(this.buf); this.buflen = 0; }
    }
    while (i + 64 <= data.length) { this.process(data.subarray(i, i + 64)); i += 64; }
    if (i < data.length) { this.buf.set(data.subarray(i), 0); this.buflen = data.length - i; }
  };

  Sha256.prototype.digest = function () {
    var bitLenHi = Math.floor(this.len / 0x20000000);
    var bitLenLo = (this.len << 3) >>> 0;
    var k = 55 - this.buflen;
    if (k < 0) k += 64;
    var out = new Uint8Array(this.buflen + 1 + k + 8);
    out.set(this.buf.subarray(0, this.buflen), 0);
    out[this.buflen] = 0x80;
    var dv = new DataView(out.buffer);
    dv.setUint32(out.length - 8, bitLenHi);
    dv.setUint32(out.length - 4, bitLenLo);
    for (var pos = 0; pos < out.length; pos += 64) this.process(out.subarray(pos, pos + 64));
    var hex = '';
    for (var j = 0; j < 8; j++) hex += ('00000000' + this.h[j].toString(16)).slice(-8);
    return hex;
  };

  function fail(err) {
    busy = false;
    els.progress.style.display = 'none';
    els.result.className = 'v-result mismatch';
    els.icon.textContent = '✕';
    els.title.textContent = T('runtime.verifyFailed');
    els.detail.textContent = String(err && err.message ? err.message : err);
  }

  function finish(computed, file) {
    els.progress.style.display = 'none';
    busy = false;
    var want = els.select.value;
    var opt = els.select.options[els.select.selectedIndex];
    var wantName = (opt && opt.dataset.name) || file.name;
    if (want && computed === want) {
      els.result.className = 'v-result match';
      els.icon.textContent = '✓';
      els.title.textContent = T('runtime.matchTitle');
      els.detail.textContent = T('runtime.matchDetail', { file: file.name, want: wantName });
    } else {
      els.result.className = 'v-result mismatch';
      els.icon.textContent = '✕';
      els.title.textContent = T('runtime.mismatchTitle');
      els.detail.textContent = T('runtime.mismatchDetail');
    }
    els.result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function handleFile(file) {
    if (busy) return;
    busy = true;
    els.result.className = 'v-result';
    els.bar.style.width = '0%';
    els.progress.style.display = 'block';
    els.fileinfo.style.display = 'flex';
    els.fname.textContent = file.name;
    els.fsize.textContent = fmtSize(file.size);

    var chunkSize = 16 * 1024 * 1024;
    var offset = 0;
    var total = file.size;
    var h = new Sha256();

    function readNext() {
      if (offset >= total) {
        els.progress.style.display = 'none';
        finish(h.digest(), file);
        return;
      }
      var next = Math.min(offset + chunkSize, total);
      var fr = new FileReader();
      fr.onload = function () {
        try { h.update(new Uint8Array(fr.result)); }
        catch (err) { fail(err); return; }
        offset = next;
        els.bar.style.width = Math.round(offset / total * 100) + '%';
        setTimeout(readNext, 0);
      };
      fr.onerror = function () { fail(fr.error); };
      fr.readAsArrayBuffer(file.slice(offset, next));
    }
    readNext();
  }

  function pickFile() {
    if (busy) return;
    els.progress.style.display = 'none';
    els.fileinfo.style.display = 'none';
    els.result.className = 'v-result';
    els.fileInput.value = '';
    els.fileInput.click();
  }

  /* --------------------------------------------------------------- modal */

  var modal = null;
  var modalTimer = null;

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'dl-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'dl-modal-title');
    modal.innerHTML =
      '<div class="dl-dialog">' +
        '<div class="dl-kicker">' + T('modal.kicker') + '</div>' +
        '<h2 id="dl-modal-title">' + T('modal.title') + '</h2>' +
        '<p>' + T('modal.body') + '</p>' +
        '<ul>' +
          '<li>' + T('modal.li1', { flash: FLASH_URL }) + '</li>' +
          '<li>' + T('modal.li2') + '</li>' +
          '<li>' + T('modal.li3') + '</li>' +
          '<li>' + T('modal.li4') + '</li>' +
        '</ul>' +
        '<div class="dl-file"></div>' +
        '<div class="dl-countdown"><div class="bar"></div></div>' +
        '<p class="dl-timer-text"></p>' +
        '<div class="dl-actions">' +
          '<button type="button" class="btn btn-secondary" data-role="cancel">' + T('modal.cancel') + '</button>' +
          '<button type="button" class="btn" data-role="skip">' + T('modal.skip') + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    modal.querySelector('[data-role="cancel"]').addEventListener('click', closeModal);
    modal.querySelector('[data-role="skip"]').addEventListener('click', function () {
      if (modal.pendingUrl) goTo(modal.pendingUrl);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
    return modal;
  }

  function goTo(url) {
    closeModal();
    window.location.assign(url);
  }

  function closeModal() {
    if (modalTimer) { clearInterval(modalTimer); modalTimer = null; }
    if (modal) {
      modal.classList.remove('open');
      modal.pendingUrl = '';
    }
  }

  function openDownloadModal(url, name) {
    ensureModal();
    modal.pendingUrl = url;
    modal.querySelector('.dl-file').textContent = name || url;
    modal.querySelector('.dl-dialog').scrollTop = 0;

    var total = 10;
    var left = total;
    var bar = modal.querySelector('.dl-countdown .bar');
    var text = modal.querySelector('.dl-timer-text');

    function paint() {
      bar.style.width = (left / total * 100) + '%';
      text.textContent = left > 0
        ? T(left === 1 ? 'modal.countdown' : 'modal.countdownPlural', { n: left })
        : T('modal.starting');
    }

    paint();
    modal.classList.add('open');
    if (modalTimer) clearInterval(modalTimer);
    modalTimer = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        clearInterval(modalTimer);
        modalTimer = null;
        goTo(url);
        return;
      }
      paint();
    }, 1000);
  }

  /* ---------------------------------------------------------------- boot */

  function wireEvents() {
    els.editions.addEventListener('click', function (e) {
      var tab = e.target.closest('.edition-tab');
      if (tab) setActiveEdition(tab.dataset.edition);
    });
    els.versions.addEventListener('click', function (e) {
      var tab = e.target.closest('.version-tab');
      if (tab) setActiveVersion(tab.dataset.version);
    });
    els.cards.addEventListener('click', function (e) {
      var btn = e.target.closest('.dl-btn');
      if (!btn || btn.disabled || btn.classList.contains('dl-20')) return;
      if (/2\.0/.test(String(btn.dataset.version || ''))) return;
      e.preventDefault();
      openDownloadModal(btn.dataset.url, btn.dataset.name);
    });

    if (els.drop) {
      els.drop.addEventListener('click', pickFile);
      els.change.addEventListener('click', pickFile);
      els.drop.addEventListener('dragover', function (e) { e.preventDefault(); els.drop.classList.add('drag'); });
      els.drop.addEventListener('dragleave', function () { els.drop.classList.remove('drag'); });
      els.drop.addEventListener('drop', function (e) {
        e.preventDefault();
        els.drop.classList.remove('drag');
        if (!busy && e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
      });
      els.fileInput.addEventListener('click', function (e) { e.stopPropagation(); });
      els.fileInput.addEventListener('change', function () {
        if (els.fileInput.files.length) handleFile(els.fileInput.files[0]);
      });
    }
  }

  fetchJson(MANIFEST_URL).then(function (data) {
    state.data = data;
    renderEditions();
    buildVerifierIndex();
    wireEvents();
    var first = editionOrder(data)[0];
    if (first) setActiveEdition(first);
  }).catch(function (err) {
    if (els.cards) {
      els.cards.innerHTML = '<p class="empty-note">' +
        T('runtime.loadFailed', { message: err.message }).replace(/[&<>]/g, function (c) {
          return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c];
        }) + '</p>';
    }
  });
})();
