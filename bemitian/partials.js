/* BEMITIAN SA — en-tête & pied de page partagés (injectés sur chaque page) */
(function () {
  var NAV = [
    { id: 'accueil', label: 'Accueil', href: 'Accueil.html' },
    { id: 'services', label: 'Services', href: 'Services.html' },
    { id: 'realisations', label: 'Réalisations', href: 'Realisations.html' },
    { id: 'apropos', label: 'À propos', href: 'A-propos.html' },
    { id: 'moyens', label: 'Moyens', href: 'Moyens.html' },
    { id: 'contact', label: 'Contact', href: 'Contact.html' }
  ];

  var page = (document.body.getAttribute('data-page') || '').toLowerCase();
  var sym = (window.bemSym ? window.bemSym('rev', 40) : '');
  var symFoot = (window.bemSym ? window.bemSym('rev', 46) : '');

  function navLinks(extraClass) {
    return NAV.map(function (n) {
      var on = (n.id === page) ? ' class="active" aria-current="page"' : '';
      return '<a href="' + n.href + '"' + on + '>' + n.label + '</a>';
    }).join('');
  }

  // Favicon (pavé de marque) + couleur de thème
  var favSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#1C2025"/><polygon points="16,74 26,66 70,66 60,74" fill="#fff"/><polygon points="28,54 38,46 82,46 72,54" fill="#fff"/><polygon points="40,34 50,26 90,26 80,34" fill="#E2541A"/></svg>';
  var favLink = document.createElement('link');
  favLink.rel = 'icon'; favLink.type = 'image/svg+xml';
  favLink.href = 'data:image/svg+xml,' + encodeURIComponent(favSvg);
  document.head.appendChild(favLink);
  var themeMeta = document.createElement('meta');
  themeMeta.name = 'theme-color'; themeMeta.content = '#1C2025';
  document.head.appendChild(themeMeta);

  var headerHTML =
    '<header class="hdr" id="hdr">' +
      '<div class="hdr__in">' +
        '<a class="hdr__brand" href="Accueil.html">' +
          '<span id="brandsym" data-cur="rev">' + sym + '</span>' +
          '<span class="nm">BEMITIAN <span class="sa">SA</span></span>' +
        '</a>' +
        '<nav class="hdr__nav">' + navLinks() + '</nav>' +
        '<a class="hdr__cta" href="Contact.html">Demander un devis</a>' +
        '<button class="hdr__burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</header>' +
    '<div class="mnav" id="mnav">' +
      '<button class="mnav__close" id="mclose" aria-label="Fermer">&times;</button>' +
      navLinks() +
      '<a href="Contact.html" style="color:var(--orange)">Demander un devis →</a>' +
    '</div>';

  var footerHTML =
    '<footer class="ftr">' +
      '<div class="s-wrap">' +
        '<div class="ftr__top">' +
          '<div class="ftr__brand">' +
            '<div style="display:flex;align-items:center;gap:13px">' + symFoot + '<span class="nm">BEMITIAN <span class="sa">SA</span></span></div>' +
            '<p>Entreprise de travaux publics à Abidjan : VRD, terrassement, assainissement, enrobés et viabilisation. La maîtrise du terrain, de l\'étude à la livraison.</p>' +
          '</div>' +
          '<div class="ftr__col">' +
            '<h4>Navigation</h4>' +
            NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join('') +
          '</div>' +
          '<div class="ftr__col">' +
            '<h4>Contact</h4>' +
            '<a href="tel:+22500000000">+225 00 00 00 00</a>' +
            '<a href="mailto:contact@bemitian.ci">contact@bemitian.ci</a>' +
            '<p>Abidjan, Côte d\'Ivoire</p>' +
            '<p>Lun – Ven · 8h – 18h</p>' +
          '</div>' +
        '</div>' +
        '<div class="ftr__bottom">' +
          '<span>© <span id="year"></span> BEMITIAN SA — Tous droits réservés</span>' +
          '<span>VRD · Terrassement · Assainissement · Viabilisation</span>' +
        '</div>' +
      '</div>' +
    '</footer>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.outerHTML = headerHTML;
  if (f) f.outerHTML = footerHTML;

  // Bouton WhatsApp flottant (numéro placeholder — à remplacer)
  var WA_NUMBER = '22500000000';
  var WA_TEXT = encodeURIComponent('Bonjour BEMITIAN SA, je souhaite des informations sur vos services.');
  var waIcon =
    '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">' +
      '<path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.7 1.4 5.8 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.9 1 1-4.8-.2-.4c-1-1.6-1.5-3.4-1.5-5.3C5 9.5 9.9 4.7 16 4.7S27 9.5 27 15.6 22.1 24.8 16 24.8z"></path>' +
      '<path fill="currentColor" d="M21.4 18c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6 0-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.1 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z"></path>' +
    '</svg>';
  var wa = document.createElement('a');
  wa.className = 'wa-fab';
  wa.href = 'https://wa.me/' + WA_NUMBER + '?text=' + WA_TEXT;
  wa.target = '_blank';
  wa.rel = 'noopener';
  wa.setAttribute('aria-label', 'Contacter BEMITIAN SA sur WhatsApp');
  wa.innerHTML = waIcon + '<span class="wa-fab__label">WhatsApp</span>';
  document.body.appendChild(wa);
})();
