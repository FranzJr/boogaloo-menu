// ============================================================
//  DATOS FIJOS DEL CALENDARIO BOOGALOO (valen para todos los meses)
//  Cambia aquí el horario o los días de descanso habituales.
//  Cada mes puede sobrescribir cualquier campo en meses/AAAA-MM.js
// ============================================================
window.BASE = {
  // Días que normalmente está cerrado (lun, mar, mie, jue, vie, sab, dom)
  cerrado_semana: ['lun', 'mar', 'mie'],

  // Horario que aparece abajo a la izquierda
  horario: {
    ja: [['木曜日と金曜日', '4 pm – 10 pm'], ['土曜日と日曜日', '12 pm – 7 pm']],
    es: [['Jueves y Viernes', '4 pm – 10 pm'], ['Sábados y Domingos', '12 pm – 7 pm']],
  },
  cerrado_texto: { ja: '月曜日から水曜日', es: 'Lunes a Miércoles' },

  direccion: ['2 Chome-16 Chugo,', 'Nakagawa Ward,', 'Nagoya, Aichi 454-0921'],

  lema: {
    ja: ['¡美味しい料理,', 'こだわりのコーヒー,', '心地よい空間!'],
    es: ['¡Buena Comida,', 'buen café,', 'buen ambiente!'],
  },

  // Tema visual: 'normal' | 'navidad' | 'halloween' | 'anio-nuevo'
  tema: 'normal',

  // Excepciones por día del mes (ver meses/2026-12.js)
  dias: {},
};
