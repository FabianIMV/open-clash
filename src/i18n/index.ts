// ============================================================================
// Bilingual EN / ES translator for Open Clash.
// ============================================================================

export type Lang = 'en' | 'es';
let currentLang: Lang = 'en';

/** Spanish if the first language that can be read is Spanish; otherwise, or if
 *  nothing can be read, English. Each source gives a locale (`es-CL`) or a
 *  list of them, the preferred one first. */
export function langFromLocales(sources: Array<() => unknown>): Lang {
  for (const read of sources) {
    try {
      const v = read();
      const locale: unknown = Array.isArray(v) ? v[0] : v;
      if (typeof locale === 'string' && /^[a-z]{2,3}([-_]|$)/i.test(locale)) return /^es([-_]|$)/i.test(locale) ? 'es' : 'en';
    } catch {
      // Not available on this phone: try the next one
    }
  }
  return 'en';
}

export const ES: Record<string, string> = {
  'OPEN CLASH': 'OPEN CLASH',
  'ARCADE': 'ARCADE',
  'VERSUS CPU': 'VERSUS CPU',
  'SURVIVAL': 'SUPERVIVENCIA',
  'TRAINING': 'ENTRENAMIENTO',
  'SELECT FIGHTER': 'ELIGE LUCHADOR',
  'FIGHT!': '¡PELEA!',
  'ROUND 1': 'RONDA 1',
  'ROUND 2': 'RONDA 2',
  'FINAL ROUND': 'RONDA FINAL',
  'K.O.!': '¡K.O.!',
  'PERFECT K.O.!': '¡K.O. PERFECTO!',
  'DOUBLE K.O.!': '¡DOBLE K.O.!',
  'DEFEAT': 'DERROTA',
  'DRAW': 'EMPATE',
  'TIME OVER - P1': 'TIEMPO - J1',
  'TIME OVER - CPU': 'TIEMPO - CPU',
  'PAUSE': 'PAUSA',
  'RESUME': 'CONTINUAR',
  'REMATCH': 'REVANCHA',
  'NEXT CHALLENGER': 'SIGUIENTE RIVAL',
  'MAIN MENU': 'MENÚ PRINCIPAL',
  'SOUND': 'SONIDO',
  'MUSIC': 'MÚSICA',
  'HAPTICS': 'VIBRACIÓN',
  'EASY': 'FÁCIL',
  'NORMAL': 'NORMAL',
  'HARD': 'DIFÍCIL',
  'ON': 'SÍ',
  'OFF': 'NO',
  'START': 'INICIAR',
  'BACK': 'VOLVER',
  'ARCADE CHAMPION!': '¡CAMPEÓN ARCADE!',
  'UMBRA UNLOCKED!': '¡UMBRA DESBLOQUEADO!',
  'BEST STREAK': 'MEJOR RACHA',
  'SCORE': 'PUNTOS',
  'LIGHT': 'SUAVE',
  'HEAVY': 'FUERTE',
  'SPECIAL': 'ESPECIAL',
  'PARRY': 'PARRY',
  'SUPER': 'SÚPER',
  'Wind Monk': 'Monje del Viento',
  'Forge Knight': 'Caballero de la Forja',
  'Neon Rogue': 'Pícara de Neón',
  'Tide Lancer': 'Lancera de la Marea',
  'Sun Alchemist': 'Alquimista Solar',
  'Clockwork Boss': 'Jefe Mecánico',
  'Rushdown': 'Presión rápida',
  'Powerhouse': 'Fuerza bruta',
  'Zoner / Agile': 'Distancia / Ágil',
  'Long Reach': 'Largo alcance',
  'Arcane Zoner': 'Magia a distancia',
  'All-Rounder Boss': 'Jefe versátil',
  'Gale Kick': 'Patada Vendaval',
  'Tempest Cyclone': 'Ciclón Tempestad',
  'Magma Slam': 'Golpe de Magma',
  'Volcano Quake': 'Terremoto Volcánico',
  'Pulse Blade': 'Hoja de Pulso',
  'Phantom Blitz': 'Asalto Fantasma',
  'Wave Thrust': 'Estocada Ola',
  'Tidal Surge': 'Oleada Abismal',
  'Solar Orb': 'Orbe Solar',
  'Eclipse Nova': 'Nova Eclipse',
  'Gear Slash': 'Corte Engranaje',
  'Void Rend': 'Desgarro del Vacío',
  'SKY PAGODA': 'PAGODA CELESTE',
  'MOLTEN ANVIL': 'YUNQUE FUNDIDO',
  'CYBER ROOFTOP': 'AZOTEA NEÓN',
  'CORAL HARBOR': 'PUERTO CORAL',
  'AMBER OBSERVATORY': 'OBSERVATORIO ÁMBAR',
  'CLOCKWORK SANCTUM': 'SANTUARIO MECÁNICO',
  'Cloudtop Shrine of the Wind': 'Santuario del Viento en las Nubes',
  'Volcanic Foundry of Brass': 'Forja Volcánica de Latón',
  'Midnight Neon Skyline': 'Horizonte Neón de Medianoche',
  'Sunlit Pier & Reef Arch': 'Muelle Soleado y Arco de Coral',
  'Golden Dome Under the Stars': 'Cúpula Dorada Bajo las Estrellas',
  'Final Arena of Infinite Gears': 'Arena Final de Engranajes Infinitos',
  'YOU WIN!': '¡VICTORIA!',
  'WIN STREAK': 'RACHA',
  'SURVIVAL OVER': 'FIN DE LA RACHA',
  'NEW RECORD!': '¡NUEVO RÉCORD!',
  'TAP TO START': 'TOCA PARA EMPEZAR',
  '7 fighters, one great clock': '7 luchadores, un gran reloj',
  'Five rivals and a boss': 'Cinco rivales y un jefe',
  'Pick rival and world': 'Elige rival y mundo',
  'One life, no rest': 'Una vida, sin pausa',
  'Practice every move': 'Practica cada golpe',
  'VIBRATION': 'VIBRACIÓN',
  'YOU': 'TÚ',
  'RIVAL': 'RIVAL',
  'WORLD': 'MUNDO',
  'RANDOM': 'AL AZAR',
  'POWER': 'FUERZA',
  'SPEED': 'VELOCIDAD',
  'REACH': 'ALCANCE',
  'LOCKED': 'BLOQUEADO',
  'Clear the arcade to play as Umbra': 'Completa el arcade para jugar con Umbra',
  'MOVES': 'GOLPES',
  'HOW TO PLAY': 'CÓMO JUGAR',
  'CHANGE FIGHTER': 'CAMBIAR LUCHADOR',
  'DUMMY': 'MUÑECO',
  'STAND': 'DE PIE',
  'CROUCH': 'AGACHADO',
  'JUMP': 'SALTA',
  'GUARD': 'CUBRE',
  'CPU': 'CPU',
  'CONTINUE': 'CONTINUAR',
  'TRY AGAIN': 'OTRA VEZ',
  'THE END': 'FIN',
  'BEST': 'MEJOR',
  'COUNTER': 'CONTRAGOLPE',
  'PARRY!': '¡PARRY!',
  'TECH': 'ESCAPE',
  'PUNISH': 'CASTIGO',
  'ARMOR': 'ARMADURA',
  'FIRST HIT': 'PRIMER GOLPE',
  'MAX': 'MAX',
  'Light attack': 'Golpe suave',
  'Heavy attack': 'Golpe fuerte',
  'Low kick': 'Golpe bajo',
  'Sweep: knocks down': 'Barrido: derriba',
  'Air attacks: block standing': 'Ataques aéreos: se cubren de pie',
  'Throw: beats blocking': 'Agarre: vence al bloqueo',
  'Hold back: block': 'Mantén atrás: bloquear',
  'Down + back: block low': 'Abajo + atrás: bloqueo bajo',
  'Parry: no direction': 'Parry: sin dirección',
  'Dash: with a direction': 'Dash: con una dirección',
  'Super: with the bar full': 'Súper: con la barra llena',
  'Combo: A, A, B, X': 'Combo: A, A, B, X',
  'Hold ◀ or ▶ and press B near a rival to throw. Press B to escape one.': 'Mantén ◀ o ▶ y pulsa B cerca del rival para agarrarlo. Pulsa B para escapar de un agarre.',
  'Realm Explorer': 'Explorador de los Reinos',
  'Tricky All-Rounder': 'Versátil e impredecible',
  'Boomerang': 'Búmeran',
  'Drill Drop': 'Caída Taladro',
  'Prism Rush': 'Embestida Prisma',
  'Rising Gust': 'Ráfaga Ascendente',
  'Anvil Charge': 'Carga de Yunque',
  'Shade Step': 'Paso Sombra',
  'Spiral Tide': 'Marea Espiral',
  'Sun Pillar': 'Pilar Solar',
  'Gravity Well': 'Pozo de Gravedad',
  'AWAKEN': 'PODER',
  'Heaven Storm': 'Tormenta Celestial',
  'White Eruption': 'Erupción Blanca',
  'Thousand Neon Cuts': 'Mil Cortes de Neón',
  'Leviathan': 'Leviatán',
  'Last Noon': 'El Último Mediodía',
  'End of Time': 'Fin del Tiempo',
  'Rainbow Star': 'Estrella Arcoíris',
  'New specials and a new Super': 'Especiales y súper nuevos',
  'READY': 'LISTO',
  'Storm Heart': 'Corazón de Tormenta',
  'White Steel': 'Acero al Blanco',
  'Neon Overload': 'Sobrecarga de Neón',
  'High Tide': 'Marea Alta',
  'High Noon': 'Sol de Mediodía',
  'Thirteenth Hour': 'Hora Trece',
  'Prism Heart': 'Corazón Prisma',
  'Jumps again in the air': 'Salta otra vez en el aire',
  'Heavy blows burn through blocks': 'Sus golpes fuertes queman el bloqueo',
  'Throws two blades': 'Lanza dos hojas',
  'Reaches much farther': 'Llega mucho más lejos',
  'A bigger sun that burns twice': 'Un sol más grande que quema dos veces',
  'Every hit gives him life': 'Cada golpe le devuelve vida',
  'Juggles two boomerangs': 'Usa dos búmeranes a la vez',
  'Awaken: with the thin bar full': 'Despertar: con la barra fina llena',
  'Stronger and faster for 10 seconds': 'Más fuerte y rápido por 10 segundos',
  'ROOT VILLAGE': 'ALDEA RAÍZ',
  'Where the Open Realms Begin': 'Donde empiezan los Reinos Abiertos',
  'The wind does not push. It waits for you to lean.': 'El viento no empuja. Espera a que te inclines.',
  'Good steel. A little more heat and you will hold.': 'Buen acero. Un poco más de calor y aguantarás.',
  'You were fighting where I used to be.': 'Peleabas donde yo ya no estaba.',
  'The sea has a longer reach than you.': 'El mar tiene más alcance que tú.',
  'An excellent experiment. Shall we repeat it?': 'Un experimento excelente. ¿Lo repetimos?',
  'Your time ran out long before the bell.': 'Tu tiempo se acabó mucho antes de la campana.',
  'Great match! Which way to the next world?': '¡Gran combate! ¿Por dónde se va al próximo mundo?',
  'With the last gear silent, Kairo opened the pagoda doors and let the wind go wherever it wanted.': 'Cuando calló el último engranaje, Kairo abrió las puertas de la pagoda y dejó que el viento fuera adonde quisiera.',
  'Bram melted the crown of Umbra and forged seven bells, one for each world.': 'Bram fundió la corona de Umbra y forjó siete campanas, una para cada mundo.',
  'Vesper left her name in lights over the whole city. By morning, nobody could find her.': 'Vesper dejó su nombre en luces sobre toda la ciudad. Por la mañana, nadie pudo encontrarla.',
  'Cora brought the harbor clock back from the deep. The tide has been on time ever since.': 'Cora rescató del fondo el reloj del puerto. Desde entonces, la marea llega a tiempo.',
  'Solis charted a new star with the light he took back, and gave it no name at all.': 'Solis trazó una estrella nueva con la luz que recuperó, y no le puso ningún nombre.',
  'Umbra stopped the great clock with one hand. For the first time, it was he who chose the hour.': 'Umbra detuvo el gran reloj con una mano. Por primera vez, la hora la eligió él.',
  'Rumbo went home to Root Village with a new story, and a new door to look behind.': 'Rumbo volvió a la Aldea Raíz con una historia nueva, y con otra puerta por abrir.',
};

/** Texts with numbers in them. */
const TEMPLATES: Array<[RegExp, (m: RegExpExecArray) => string]> = [
  [/^(\d+) HITS$/, (m) => `${m[1]} GOLPES`],
  [/^(\d+) DMG$/, (m) => `${m[1]} DAÑO`],
  [/^STAGE (\d+)\/(\d+)$/, (m) => `COMBATE ${m[1]}/${m[2]}`],
  [/^STREAK (\d+)$/, (m) => `RACHA ${m[1]}`],
  [/^LV (\d+)$/, (m) => `NV ${m[1]}`],
  [/^ROUND (\d+)$/, (m) => `RONDA ${m[1]}`],
];

export function setLang(l: Lang): void {
  currentLang = l;
}

export function getLang(): Lang {
  return currentLang;
}

export function tr(text: string): string {
  if (currentLang === 'en') return text;
  if (ES[text]) return ES[text];
  for (const [pattern, build] of TEMPLATES) {
    const m = pattern.exec(text);
    if (m) return build(m);
  }
  return text;
}
