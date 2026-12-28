// ============================================================================
// Bilingual EN / ES translator for Open Clash.
// ============================================================================

export type Lang = 'en' | 'es';
let currentLang: Lang = 'en';

export const ES: Record<string, string> = {
  'OPEN CLASH': 'OPEN CLASH',
  'ARCADE': 'ARCADE',
  'VERSUS CPU': 'VERSUS CPU',
  'SURVIVAL': 'SUPERVIVENCIA',
  'TRAINING': 'ENTRENAMIENTO',
  'SELECT FIGHTER': 'ELIGE LUCHADOR',
  'SELECT OPPONENT': 'ELIGE RIVAL',
  'SELECT WORLD': 'ELIGE MUNDO',
  'FIGHT!': '¡PELEA!',
  'ROUND 1': 'RONDA 1',
  'ROUND 2': 'RONDA 2',
  'FINAL ROUND': 'RONDA FINAL',
  'K.O.!': '¡K.O.!',
  'PERFECT K.O.!': '¡K.O. PERFECTO!',
  'DOUBLE K.O.!': '¡DOBLE K.O.!',
  'YOU WIN!': '¡VICTORIA!',
  'DEFEAT': 'DERROTA',
  'DRAW': 'EMPATE',
  'TIME OVER — P1': 'TIEMPO AGOTADO — J1',
  'TIME OVER — CPU': 'TIEMPO AGOTADO — CPU',
  'SUPER READY!': '¡SÚPER LISTO!',
  'COMBO': 'COMBO',
  'PAUSE': 'PAUSA',
  'RESUME': 'CONTINUAR',
  'REMATCH': 'REVANCHA',
  'NEXT CHALLENGER': 'SIGUIENTE RIVAL',
  'MAIN MENU': 'MENÚ PRINCIPAL',
  'SETTINGS': 'AJUSTES',
  'SOUND': 'SONIDO',
  'MUSIC': 'MÚSICA',
  'HAPTICS': 'VIBRACIÓN',
  'DIFFICULTY': 'DIFICULTAD',
  'EASY': 'FÁCIL',
  'NORMAL': 'NORMAL',
  'HARD': 'DIFÍCIL',
  'LANGUAGE': 'IDIOMA',
  'ON': 'SÍ',
  'OFF': 'NO',
  'START': 'INICIAR',
  'BACK': 'VOLVER',
  'LOCKED — BEAT ARCADE': 'BLOQUEADO — GANA ARCADE',
  'ARCADE CHAMPION!': '¡CAMPEÓN ARCADE!',
  'UMBRA UNLOCKED!': '¡UMBRA DESBLOQUEADO!',
  'WIN STREAK': 'RACHA',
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
  'TRAINING • HOLD BACK: BLOCK • Y: PARRY/DASH': 'PRÁCTICA • ATRÁS: BLOQUEAR • Y: PARRY/DASH',
  '16-BIT PIXEL ART FIGHTER • 6 WORLDS • RUST ENGINE': 'LUCHA PIXEL-ART 16-BIT • 6 MUNDOS • MOTOR RUST',
};

export function setLang(l: Lang): void {
  currentLang = l;
}

export function getLang(): Lang {
  return currentLang;
}

export function tr(text: string): string {
  if (currentLang === 'en') return text;
  if (ES[text]) return ES[text];
  const mHits = /^(\d+) HITS!$/.exec(text);
  if (mHits) return `¡${mHits[1]} GOLPES!`;
  const mSuper = /^SUPER (\d+)%$/.exec(text);
  if (mSuper) return `SÚPER ${mSuper[1]}%`;
  const mStage = /^STAGE (\d+)\/(\d+)$/.exec(text);
  if (mStage) return `COMBATE ${mStage[1]}/${mStage[2]}`;
  return text;
}
