// Convierte cada [data-tabs] en pestañas con sus hijos [data-tab].
// Sin JavaScript la página muestra todas las secciones seguidas.
(function () {
  var grupos = Array.prototype.map.call(document.querySelectorAll('[data-tabs]'), function (caja) {
    var paneles = Array.prototype.filter.call(caja.children, function (h) { return h.dataset.tab; });
    var lista = document.createElement('div');
    lista.className = caja.tagName === 'MAIN' ? 'tabs tabs-principal' : 'tabs tabs-temas';
    lista.setAttribute('role', 'tablist');
    lista.setAttribute('aria-label', caja.dataset.tabs);

    var botones = paneles.map(function (panel, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'tab-' + panel.id;
      b.textContent = panel.dataset.tab;
      if (panel.dataset.cuenta) {
        var cuenta = document.createElement('span');
        cuenta.className = 'cuenta';
        cuenta.textContent = panel.dataset.cuenta;
        b.appendChild(cuenta);
      }
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', b.id);
      b.addEventListener('click', function () {
        activar(i);
        history.replaceState(null, '', '#' + panel.id);
      });
      lista.appendChild(b);
      return b;
    });

    function activar(n) {
      paneles.forEach(function (panel, i) {
        panel.hidden = i !== n;
        botones[i].setAttribute('aria-selected', String(i === n));
        botones[i].tabIndex = i === n ? 0 : -1;
      });
      lista.scrollLeft = botones[n].offsetLeft - lista.clientWidth / 3;
    }

    lista.addEventListener('keydown', function (ev) {
      var i = botones.indexOf(document.activeElement);
      var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: botones.length - 1 }[ev.key];
      if (i < 0 || n === undefined) return;
      ev.preventDefault();
      n = (n + botones.length) % botones.length;
      botones[n].focus();
      botones[n].click();
    });

    caja.insertBefore(lista, paneles[0]);
    activar(0);
    return { paneles: paneles, activar: activar };
  });

  function desdeHash() {
    var destino = document.getElementById(location.hash.slice(1));
    if (!destino) return;
    grupos.forEach(function (g) {
      g.paneles.forEach(function (panel, i) {
        if (panel.contains(destino)) g.activar(i);
      });
    });
    destino.scrollIntoView();
  }

  window.addEventListener('hashchange', desdeHash);
  desdeHash();
})();
