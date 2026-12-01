// ============================================================
//  DICIEMBRE 2026
//  Solo hace falta escribir lo que cambia respecto a meses/base.js
//
//  Estados por día:
//    'abierto'  → ✓ verde (también abre un lun/mar/mie)
//    'cerrado'  → ✗ rojo  (cierra un día que normalmente abre)
//    'evento'   → ✓ + estrella «¡イベント! / ¡Evento!»
//    { estado: 'evento', texto: { ja: 'クリスマス', es: 'Navidad' } }  → texto propio
//    { estado: 'abierto', sticker: 'navidad' }  → ✓ + sticker «Merry Christmas»
//    { estado: 'cerrado', sticker: 'anio-nuevo' } → ✗ + sticker «Happy New Year»
//
//  Para el próximo mes: copia este archivo como meses/2027-01.js,
//  cambia anio/mes/tema/dias y corre:  ./render.sh 2027-01
// ============================================================
window.MES = {
  anio: 2026,
  mes: 12,
  tema: 'navidad',

  dias: {
    25: { estado: 'abierto', sticker: 'navidad' },
    // Ejemplos (quita las // para activarlos):
    // 24: 'evento',
    // 31: 'cerrado',
  },
};
