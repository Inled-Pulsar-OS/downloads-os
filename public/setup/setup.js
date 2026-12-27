(function () {
  var chooser = document.getElementById('chooser');
  var cont = document.getElementById('continue');
  var stepChoose = document.getElementById('step-choose');
  var stepWarn = document.getElementById('step-warn');
  var warnFile = document.getElementById('warn-file');
  var selected = null;

  function fmtSize(bytes) {
    if (!bytes) return '';
    return (bytes / (1024 * 1024 * 1024)).toFixed(1).replace('.', ',') + ' GB';
  }

  async function loadManifest(paths) {
    for (var i = 0; i < paths.length; i++) {
      try {
        var res = await fetch(paths[i], { cache: 'no-cache' });
        if (!res.ok) continue;
        var json = await res.json();
        if (json && json.editions) return json;
      } catch (err) { /* try next path */ }
    }
    return null;
  }

  function at(obj) { return obj && typeof obj === 'object' ? obj : null; }

  function detail(manifest, edId, ver, family, boot) {
    var ed = at(manifest && manifest.editions && manifest.editions[edId]);
    var v = at(ed && ed.versions && ed.versions[ver]);
    var fam = at(v && v[family]);
    return at(fam && fam[boot]);
  }

  function buildItems(isos, releases) {
    var source = at(releases && releases.editions) ? releases : isos;
    var editions = at(source && source.editions);
    var items = [];
    if (!editions) return items;

    Object.keys(editions).forEach(function (edId) {
      var ed = editions[edId];
      var versions = Object.keys(at(ed.versions) || {}).sort().reverse();
      versions.forEach(function (ver) {
        ['arch', 'debian'].forEach(function (family) {
          var boots = at(ed.versions[ver] && ed.versions[ver][family]);
          if (!boots) return;
          Object.keys(boots).forEach(function (boot) {
            var info = at(boots[boot]);
            if (!info) return;
            var isoDetail = detail(isos, edId, ver, family, boot);
            var relDetail = detail(releases, edId, ver, family, boot);
            var sha = (isoDetail && isoDetail.sha256) || (relDetail && relDetail.sha256) || info.sha256 || '';
            var size = (isoDetail && isoDetail.size_bytes) || info.size_bytes || (relDetail && relDetail.size_bytes) || 0;
            var isLatest = ver === ed.latest_version;

            if (info.iso) {
              items.push({
                title: 'Pulsar OS ' + ver + ' — ' + (ed.name || edId),
                subtitle: family + ' · ' + boot.toUpperCase() + ' · ISO' + (isLatest ? ' · última de esta edición' : ''),
                url: info.iso,
                sha: sha,
                size: size
              });
            }
            if (info.squashfs) {
              items.push({
                title: 'Pulsar OS ' + ver + ' — ' + (ed.name || edId),
                subtitle: family + ' · ' + boot.toUpperCase() + ' · SquashFS (recuperación)' + (isLatest ? ' · última de esta edición' : ''),
                url: info.squashfs,
                sha: sha,
                size: size
              });
            }
          });
        });
      });
    });
    return items;
  }

  function render(items) {
    chooser.innerHTML = '';
    if (!items.length) {
      chooser.innerHTML = '<p class="hint">No hay versiones publicadas todavía.</p>';
      cont.disabled = true;
      return;
    }
    items.forEach(function (item, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'row';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', 'false');
      btn.innerHTML =
        '<span class="meta"><span class="name"></span><small></small></span>' +
        '<span class="size">' + fmtSize(item.size) + '</span>';
      btn.querySelector('.name').textContent = item.title;
      btn.querySelector('small').textContent = item.subtitle;
      btn.addEventListener('click', function () { select(item, btn); });
      btn.addEventListener('dblclick', function () { select(item, btn); cont.click(); });
      chooser.appendChild(btn);
      if (i === 0) select(item, btn);
    });
  }

  function select(item, btn) {
    selected = item;
    Array.prototype.forEach.call(chooser.querySelectorAll('.row'), function (r) {
      r.setAttribute('aria-selected', String(r === btn));
    });
    cont.disabled = false;
    warnFile.textContent = item.title + ' · ' + item.subtitle.split(' · ').slice(1).join(' · ') +
      (item.size ? ' · ' + fmtSize(item.size) : '');
  }

  function showError() {
    chooser.innerHTML = '<p class="hint">No se pudo cargar el catálogo de versiones. ' +
      'Comprueba que <a href="../isos.json">isos.json</a> y <a href="../releases.json">releases.json</a> ' +
      'estén junto a esta carpeta y recarga la página.</p>';
    cont.disabled = true;
  }

  var isosPaths = ['../isos.json', '/isos.json', 'isos.json'];
  var relPaths = ['../releases.json', '/releases.json', 'releases.json'];

  Promise.all([loadManifest(isosPaths), loadManifest(relPaths)]).then(function (results) {
    var items = buildItems(results[0], results[1]);
    if (!items.length && !results[0] && !results[1]) return showError();
    render(items);
  }).catch(showError);

  function goWarn() {
    stepChoose.hidden = true;
    stepWarn.hidden = false;
  }
  function goChoose() {
    stepWarn.hidden = true;
    stepChoose.hidden = false;
  }

  cont.addEventListener('click', goWarn);
  document.getElementById('back').addEventListener('click', goChoose);
  if (/[?&]step=warn/.test(location.search)) goWarn();

  function link(text, href) {
    var a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = text + ' ↗';
    return a;
  }

  function openWindows() {
    var verify = 'verify.html?sha=' + encodeURIComponent(selected.sha) +
      '&name=' + encodeURIComponent(selected.title + ' · ' + selected.subtitle) +
      '&url=' + encodeURIComponent(selected.url);
    var dlWin = window.open(selected.url, '_blank');
    var verWin = window.open(verify, '_blank');

    var old = document.getElementById('popup-help');
    if (old) old.remove();

    var help = document.createElement('div');
    help.id = 'popup-help';
    if (dlWin && verWin) {
      help.className = 'popup-help ok';
      help.innerHTML = '<strong>Listo.</strong> Si alguna pestaña no apareció, ábrela aquí:';
    } else {
      help.className = 'popup-help';
      help.innerHTML = '<strong>Tu navegador ha bloqueado las ventanas emergentes.</strong> ' +
        'Autorízanos a abrir pestañas en este sitio (icono de bloqueo en la barra de direcciones) y pulsa de nuevo, o abre los enlaces manualmente:';
      if (dlWin) window.location.href = selected.url;
    }
    help.appendChild(link('Descargar de SourceForge', selected.url));
    help.appendChild(link('Verificar integridad', verify));
    stepWarn.appendChild(help);
  }

  document.getElementById('confirm').addEventListener('click', openWindows);
})();
