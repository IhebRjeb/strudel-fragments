/* @title Ya Man Hawa - guitares claire et jazz, batterie, sax tenor et basse (live edit)
   Original : Bedouin Burger (Zeid Hamdan, Lynn Adib)
   Arrangement live Strudel : El.jar
    Repere : tablatures Songsterr, Electric Guitar (clean), Drums et Vocals, regenerated
*/

const durees = Array.from({length: 95}, (_, index) => [27, 65].includes(index + 1) ? 0.5 : 1)
const debutGuitare = durees.slice(0, 64).reduce((total, duree) => total + duree, 0)
const cycles = durees.reduce((total, duree) => total + duree, 0)

tempo: mini('153@' + debutGuitare * 2 + ' 110@' + (cycles - debutGuitare) * 2)
  .slow(cycles).withValue(bpm => ({s: '~', cps: bpm / 240}))

const ouverture = slider(4200, 900, 7500)
const espace = slider(0.16, 0, 0.6)
const laLie = 'a2@2 a3@4 a3@4 a3@3 a2 g3@2'
const solLie = 'g2@2 g3@3 g2 g3@4 g3@3 g2 f3@2'
const solReponse = 'g2@2 g3@3 g2 g3@2 g2@2 g3@3 g2 f3@2'
const retourLa = 'a2@2 a3@2 a2@2 a3@2 a2@2 a3@3 a2 g3@2'
const laAigu = 'a3@2 a4@2 a3@2 a4@2 a3@2 a4@2 a3@2 g4@2'
const solAigu = 'g3@2 g4@2 g3@2 g4@2 g3@2 g4@2 g3@2 f4@2'

const mesures65a95 = [
  '~@4',
  laLie, laLie, laLie,
  solLie, solReponse, solReponse, retourLa,
  laAigu, laAigu, laAigu,
  solAigu, solAigu,
  laAigu, laAigu,
  '[a3,e4,a4]@8', '~@8'
]

guitare: note(mini('~@' + debutGuitare * 8 + ' ' + mesures65a95.join(' ')).slow(cycles))
  .s('gm_electric_guitar_clean')
  .clip(1).release(0.09)
  .lpf(ouverture).room(espace).gain(0.75)
  ._pianoroll()

const roulement = '- - - - bd bd bd bd bd - - - - - - -'
const roulementCourt = '- - - - - bd bd bd bd - - - - - - -'
const relance = '- - - - bd bd bd bd - - - - - - - bd'
const toms = '- - - - sd bd bd bd bd - - - sd - - -'
const cymbales = '- - hh - sd bd bd bd bd - oh - - - hh -'
const finBreak = '- - hh - sd bd bd bd bd - - - - - - -'
const groove = '[hh,bd] - hh - hh - hh - [hh,sd] - hh - hh - [hh,bd] bd'
const mesuresBatterie = durees.map(() => '-')
const placer = (mesures, motif) => mesures.forEach(mesure => { mesuresBatterie[mesure - 1] = motif })

placer([2, 4, 6], roulement)
placer([8, 10, 12], roulementCourt)
placer([14, 16, 29, 31, 33, 35, 57, 59, 61], relance)
placer([44, 94], 'bd')
placer([48, 49], toms)
placer([50], cymbales)
placer([51], cymbales.replace('oh', 'hh'))
placer([52], finBreak)
placer([65], 'sd')
placer(Array.from({length: 28}, (_, index) => index + 66), groove)

const partitionBatterie = mesuresBatterie.map((motif, index) => '[' + motif + ']@' + durees[index] * 2)
batterie: s(mini(partitionBatterie.join(' ')).slow(cycles))
  .bank('RolandTR909').gain(slider(0.169, 0, 1))._pianoroll()

const mesuresSax = {
  5: '~@5 a3@3',
  6: 'd4@2 e4 e4 e4 e4 e4 e4',
  7: '~ e4 e4 e4 e4 e4 e4 e4',
  8: 'e4 ~ e4 e4 e4 e4 e4 f4',
  9: '_ e4@2 f4@2 d4@2 e4',
  10: '_ d4 ~@6',
  12: '~@7 d4',
  13: 'f4@3 d4 d4 f4@3',
  14: '_@2 d4@2 d4@2 e4@2',
  15: 'c#4@4 ~@2 d4@2',
  16: 'e4 d4@3 ~@2 f4@2',
  17: '_ e4@3 ~@4',
  21: '~@2 e4@2 e4 c#4@2 d4@0.5 c#4@0.5',
  22: '_ a3@2 a3@2 a3@2 a3',
  23: 'e4@2 e4@4 f4@2',
  25: '~@6 e4 e4',
  26: 'e4 e4 e4 e4 e4 f4 e4@2',
  27: '_ f4 e4@2',
  28: 'd4@8',
  30: 'd4 d4 f4@2 d4@2 d4 f4',
  31: '_ d4 d4@2 d4@2 d4 f4',
  32: 'e4@2 c#4@2 c#4@2 c#4@2',
  33: 'c#4@2 c#4@2 d4@2 e4@2',
  34: 'd4@2 ~@2 g4@2 f4@2',
  35: 'e4@2 ~@6',
  40: 'a4 a4 a4 a4 a4 g4 f4@2',
  41: 'g4@2 g4 f4 e4@2 f4 g4',
  42: '_@5 a4 f4 d4',
  43: '_@8',
  44: '_@8',
  45: 'f4 e4 d4@2 e4 d4@3',
  48: 'a4 a4 a4 a4 a4 g4 a4 g4',
  49: 'a4 g4 f4@2 f4 g4 a4@2',
  50: '_@4 f4@2 g4@2',
  51: '_@4 f4@2 d4@2',
  52: '_@6 e4@2',
  53: 'd4@2 e4 d4@5',
  56: '~@4 a4 a4 a4@2',
  57: 'a4@2 g4 a4@3 f4 f4',
  58: '_ e4@3 f4 e4 d4 d4',
  59: '_@2 e4@2 d4@2 e4 d4',
  60: '_ d4 e4 c#4@4 d4',
  61: '_ a#3@3 ~@4',
  64: '~@6 e4 e4',
  65: 'e4 e4 e4 e4',
  66: 'e4 e4 f#4 e4 d4 d4 e4 d4',
  67: 'c#4 e4 c#4 d4@2 ~@2 e4',
  68: 'e4 e4 e4 e4 f#4 e4 d4 d4',
  69: 'e4 d4 c#4 e4 c#4 d4 ~@2',
  70: 'c#4 d4 e4 e4 f#4@2 g4@2',
  71: 'a4 a4 a4 g4 e4 a4 a4 f4',
  72: '~@3 a4@2 a4 g4@2',
  73: 'a4@2 g4 f4 g4@2 f4 e4',
  74: 'f4 f4 e4@2 ~ a4@2 a4',
  75: 'g4@2 a4@2 g4 f4 g4@2',
  76: 'f4 e4 f4 f4 e4@2 ~ a4',
  77: 'a4 g4 g4@2 f4@2 e4 d4',
  78: 'd4@2 c#4 e4 c#4 a#3 a3@2',
  79: '_@2 ~@6',
  80: '~ e4 e4 e4 e4 e4 f#4 e4',
  81: 'd4 d4 d4 d4 c#4 d4 c#4 d4',
  82: '_ e4 ~ e4 e4 e4 e4 e4',
  83: 'f#4 e4 d4 d4 d4 d4 c#4 d4',
  84: 'c#4 d4 e4 f4 d4 d4 e4 e4',
  85: 'g4 ~ g4 g4 a4 a4 a4 g4',
  86: 'f4 e4 g4 g4 e4 ~@2 a4',
  87: 'a#4 a4 g#4 ~ a4@1.5 a4 g4 f4@0.5',
  88: 'g4 ~ e4 e4 f4 e4 e4 ~',
  89: '~ a#4 a#4 a4 g#4 ~ a4 a4',
  90: 'g4 f4 g4 ~ f4 e4 f4 e4',
  91: '~@3 a4 a4 g#4 a4 f4',
  92: 'f#4 e4 f#4 e4 d4 c#4 c#4 e4',
  93: 'c#4 b3 a3@2 ~@4'
}

const lireMesures = (mesures, unitesParCycle, defaut = '~') => {
  const phrase = []
  for (const [index, duree] of durees.entries()) {
    const mesure = mesures[index + 1] ?? defaut + '@' + duree * unitesParCycle
    for (const symbole of mesure.split(' ')) {
      const [hauteur, poids = 1] = symbole.split('@')
      if (hauteur === '_') phrase[phrase.length - 1][1] += Number(poids)
      else phrase.push([hauteur, Number(poids)])
    }
  }
  return mini(phrase.map(([hauteur, poids]) => hauteur + '@' + poids * 16 / unitesParCycle).join(' ')).slow(cycles)
}

saxTenor: note(lireMesures(mesuresSax, 8))
  .s('gm_tenor_sax').gain(slider(0.548, 0, 1)).room(0.15)._scope()._pianoroll({labels:true})
.mask("<1!61 0!100>").color('red')

kawaiTenor: note(lireMesures(mesuresSax, 8))
  .s('kawai').gain(slider(0.42, 0, 1)).room(0.15)._scope()._pianoroll({labels:true})

const laOuvertJazz = '[a2,e3,a3,c#4,e4]'
const laBarreJazz = '[a2,e3,a3,c#4,e4,a4]'
const solMineurJazz = '[g2,d3,g3,bb3,d4,g4]'
const mesuresJazz = {
  19: '~@4 c4@2 d4@2', 20: '~@2 c4@2 d4@2 ~@2',
  35: laOuvertJazz + ' ~@7',
  39: '~@4 ' + laBarreJazz + '@4', 40: '_@8', 41: '_@8', 42: '_@8',
  43: solMineurJazz + '@8', 44: '_@8', 45: '_@8', 46: '_@8',
  48: laBarreJazz + '@8', 49: '_@8', 50: '_@8', 51: '_@8',
  52: solMineurJazz + '@8', 53: '_@8', 54: '_@8', 55: '_@8',
  56: laBarreJazz + '@8', 57: '_@8', 58: '_@8', 59: '_@8', 60: '_@8',
  61: '_@8', 62: '_@8', 63: '_@8', 64: '_@8'
}

guitareJazz: note(lireMesures(mesuresJazz, 8))
  .s('gm_electric_guitar_jazz').clip(1).gain(slider(0.572, 0, 1))._pianoroll()

const appelLa = 'a1 a2 a1 a1 ~@4 a1@3 a1 ~@2 a1@2'
const reponseLa = '_ a1@3 ~@12'
const laLieBasse = 'a1 a2 a1 a1@5 a1@3 a1@3 a1@2'
const reprise = hauteur => 'n n n n n@2 ~@2 n@2 ~ n@2 ~ n@2'.replaceAll('n', hauteur)
const coupsEspaces = 'a1 a1 a1 a1 ~@4 a1 ~@2 a1 ~@2 a1 ~'
const cordeLa = 'a1 a1 a1 a1@5 a1@3 a1@3 a1@2'
const finCordeLa = '_@14 a1 a1'
const bassePiquee = (grave, octave, liee = false) => [grave, octave, grave, grave, '~@4', grave + '@3', grave + (liee ? '@3' : ''), ...(liee ? [] : ['~@2']), grave + '@2'].join(' ')
const mesuresBasse = {
  1: appelLa, 2: reponseLa, 3: appelLa, 4: reponseLa,
  5: appelLa, 6: reponseLa, 7: appelLa, 8: reponseLa,
  9: appelLa, 10: reponseLa, 11: appelLa, 12: reponseLa,
  13: laLieBasse, 14: '_@16', 15: laLieBasse, 16: '_@16', 17: '_@16', 18: '_@16',
  28: reprise('a#1'), 30: reprise('a#1'),
  32: coupsEspaces, 33: 'a1 ~@15', 34: coupsEspaces, 35: 'a1 ~@15',
  44: 'g1@16', 45: '_@16', 46: '_@16', 47: '_@16',
  48: appelLa, 49: '_@16', 50: 'a1 a2 a1 a1 ~@4 a1@3 a1@3 a1@2',
  51: '~@14 a1 a2', 52: 'g1 g1 ~@6 g1@3 g1@3 g1@2',
  55: '~@14 a1 a2', 56: cordeLa, 57: finCordeLa, 58: cordeLa, 59: finCordeLa,
  60: cordeLa, 61: finCordeLa, 62: reprise('a1'),
  66: 'a1@16', 67: 'a1@16', 68: 'a1@16', 69: 'a1@16', 70: 'a1@16', 71: 'a1@16',
  72: 'g1@16', 73: 'g1@16', 74: 'g1@16', 75: 'g1@16', 76: 'g1@16', 77: 'g1@16',
  78: 'a1@16', 79: 'a1@16', 80: bassePiquee('a1', 'a2'), 82: bassePiquee('a1', 'a2'),
  84: bassePiquee('a1', 'a2', true), 86: bassePiquee('g1', 'g2', true), 94: 'a1@16', 95: '_@16'
}

basse: note(lireMesures(mesuresBasse, 16))
  .s('gm_electric_bass_finger').gain(slider(0.567, 0, 1))
  .clip(lireMesures({80: '1@8 0.5@8', 82: '1@8 0.5@8', 84: '1@8 0.5@8', 86: '1@8 0.5@8'}, 16, '1'))
  .velocity(lireMesures({84: '0.8@8 1@8', 86: '0.8@8 1@8'}, 16, '0.8'))._scope()

