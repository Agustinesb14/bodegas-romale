/*! © 2026 necesitounaapp.es. Todos los derechos reservados. */
// Disuade la copia rápida sin estorbar: bloquea el menú contextual y el arrastre de imágenes y del 3D,
// y avisa con discreción si alguien copia mucho texto de golpe. Formularios y campos funcionan con normalidad.
(function () {
  var AVISO = '© 2026 necesitounaapp.es. Contenido protegido.'
  var LIMITE_CARACTERES = 300

  function esMedio(el) {
    return el && el.closest && el.closest('img, picture, canvas, video, svg')
  }

  function esCampo(el) {
    return el && el.closest && el.closest('input, textarea, select, [contenteditable="true"]')
  }

  function mostrarAviso() {
    var caja = document.getElementById('aviso-copia')
    if (!caja) {
      caja = document.createElement('div')
      caja.id = 'aviso-copia'
      caja.setAttribute('role', 'status')
      caja.setAttribute('aria-live', 'polite')
      caja.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;' +
        'background:rgba(30,10,14,.92);color:#f6efe6;font:500 13px/1.4 system-ui,sans-serif;' +
        'padding:10px 16px;border-radius:999px;box-shadow:0 6px 24px rgba(0,0,0,.3);transition:opacity .3s;pointer-events:none'
      document.body.appendChild(caja)
    }
    caja.textContent = AVISO
    caja.style.opacity = '1'
    clearTimeout(caja._temporizador)
    caja._temporizador = setTimeout(function () { caja.style.opacity = '0' }, 2600)
  }

  document.addEventListener('contextmenu', function (e) {
    if (esMedio(e.target)) e.preventDefault()
  })

  document.addEventListener('dragstart', function (e) {
    if (esMedio(e.target)) e.preventDefault()
  })

  document.addEventListener('copy', function (e) {
    if (esCampo(e.target)) return
    var texto = String(window.getSelection ? window.getSelection() : '')
    if (texto.length < LIMITE_CARACTERES) return
    e.preventDefault()
    if (e.clipboardData) e.clipboardData.setData('text/plain', AVISO)
    mostrarAviso()
  })
})()
