/* @title انت عمري - Enta Omri (ambient oriental)
   Om Kalthoum - musique : Mohamed Abdel Wahab
   Arrangement guitare : T.R. - adaptation live Strudel : El.jar
   https://www.songsterr.com/a/wsa/tr-classic-guitar-arrangement-enta-omri-om-kalthoum-tab-s4802656
*/

const bpm = 84
const boucle = ''
const ordre = ['intro', 'trilles', 'danse', 'reponse', 'envol', 'retour', 'sommet', 'pont', 'reprise', 'final']
const guitareOn = true
const nappeOn = true
const echoOn = true
const roseauOn = true
const souffleOn = true
const rythmeOn = false

const volumeGuitare = slider(0.78, 0, 1)
const volumeNappe = slider(0.11, 0, 0.4)
const volumeEcho = slider(0.075, 0, 0.3)
const volumeRoseau = slider(0.17, 0, 0.4)
const volumeSouffle = slider(0.035, 0, 0.12)
const volumeRythme = slider(0.28, 0, 0.8)
const espace = slider(0.34, 0, 0.8)
setcpm(bpm/4)

const parties = {
  intro:   { debut: 1,   fin: 10,  drone: 'a2,e3', pulse: false },
  trilles: { debut: 11,  fin: 22,  drone: 'a2',    pulse: false },
  danse:   { debut: 23,  fin: 37,  drone: 'd3,a3', pulse: true },
  reponse: { debut: 38,  fin: 52,  drone: '~',     pulse: true },
  envol:   { debut: 53,  fin: 62,  drone: 'a2,e3', pulse: false },
  retour:  { debut: 63,  fin: 70,  drone: 'd3,a3', pulse: true },
  sommet:  { debut: 71,  fin: 79,  drone: 'a2',    pulse: true },
  pont:    { debut: 80,  fin: 85,  drone: '~',     pulse: true },
  reprise: { debut: 86,  fin: 102, drone: 'd3,a3', pulse: true },
  final:   { debut: 103, fin: 115, drone: 'a2,e3', pulse: false }
}

const reponses = {
  2: '~@3 a3 bb3 c#4', 3: 'd4@2 ~@4',
  5: '~@3 d4 c#4 bb3', 6: 'a3@2 ~@4',
  22: '~@2 e4 d4 c#4 bb3', 23: 'a3@2 ~@4',
  37: '~@2 f4 e4', 48: '~@8 d4 a3',
  60: '~@4 a3 bb3 c#4 d4', 61: 'e4@3 ~ d4@2 ~@2',
  62: '~@2 d4@2 c#4 bb3 a3@2',
  69: '~@4 g3 a3 bb3@2', 79: '~@4 d4 c#4 bb3 a3',
  85: '~@2 d4@2 g3@2', 90: '~@2 a3 bb3 c#4 d4',
  98: '~@2 f4 e4 d4@2', 109: '~@4 a3 bb3 c#4 d4',
  114: '~@2 e4 d4 c#4 bb3', 115: 'a3@4 ~@4'
}

const cordes = { E: 40, A: 45, D: 50, G: 55, B: 59, e: 64 }
const temps = {
  1: 3, 25: 2, 26: 3, 27: 2, 28: 3, 31: 2, 32: 3, 34: 2, 35: 3,
  37: 2, 38: 3, 40: 2, 41: 3, 42: 2, 43: 4, 44: 2, 45: 3, 46: 2,
  47: 3, 48: 5, 49: 3, 50: 5, 51: 3, 52: 2, 53: 4, 54: 3, 55: 4,
  56: 3, 57: 4, 73: 3, 74: 4, 76: 3, 77: 4, 78: 3, 79: 4, 80: 3,
  83: 5, 84: 3, 86: 5, 88: 3, 89: 5, 90: 3, 91: 5, 92: 3, 93: 5,
  94: 4, 95: 5, 96: 3, 97: 5, 98: 3, 99: 5, 100: 3, 101: 5, 102: 4,
  103: 3, 104: 4, 105: 3, 106: 4, 107: 3, 108: 5, 109: 4, 110: 3,
  111: 4, 112: 3, 113: 4, 114: 3, 115: 4
}

const tab = {
  1: 'A0 ~@2 D5 D7@2',
  2: '_@4 A0 ~',
  3: '~ D8 D5@4',
  4: 'A0 ~@2 D5 D6 D7',
  5: '_@4 A0 ~',
  6: 'G3 G5 G7@4',
  7: 'G5:t G7:t B5:t _@2 A0@2',
  8: 'B6 G7 B5 G5 D8 D7',
  9: '_@2 A0@2 B6 G7',
  10: 'B5 G5 D8 D7@3',
  11: 'A0@2 e8@0.5 e8@0.5 e8 e5 B8',
  12: 'B7 B8 e5@2 A0@2',
  13: 'e8@0.5 e8@0.5 e8 e5 B8 B7 B8',
  14: 'e2 e3 e5@2 A0@2',
  15: 'e1 B3 e0 B1 G3 G2',
  16: 'A0@2 e1 B3 e0 B1',
  17: '_@2 A1+D3+G3@4',
  18: '_@6',
  19: 'A0+G2@0.5 G2@0.5 G2@0.5 G2@0.5 D2@0.5 G2@0.5 G2@0.5 G2@0.5 A0@0.5 G2@0.5 G2@0.5 G2@0.5',
  20: 'D2:s B2:s B2:s D2:s B2:s B2:s D2:s B2:s B2:s D2:s B2:s B2:s D2:s B2:s B2:s D2:s B2:s B2:s',
  21: 'e0@2 e12@4',
  22: '_@6',
  23: '~@2 E3+A5@2 E3+A5@2',
  24: 'E5+A7 E5+A7@2 E5+A7 E5+A7@2',
  25: 'E3+A5@2 E3+A5@2',
  26: 'A0@2 e1 B3 e0 B1',
  27: 'G3 G2@3',
  28: 'E3+A5@2 E5+A7 E5+A7 ~ E5+A7',
  29: 'E5+A7@2 E3+A5@2 E3+A5@2',
  30: 'A0@2 e1 B3 e0 B1',
  31: 'G3 G2@3',
  32: 'D0+e0@2 D0+e1@2 D0+e1@2',
  33: 'e0@2 e0 D0+G2+e1 D0+G2+e1@2',
  34: 'D0+B3@2 e0@2',
  35: 'D0+B3@2 e0@2 e0@2',
  36: 'D0+B3 D0+B3@2 D0+B3 D0+G2+e0@2',
  37: 'D0+G2+e0@2 ~@2',
  38: 'A3+B1@2 B3@2 A3+B3@2',
  39: 'A3+B1 e0@2 A3+B3@2 e0',
  40: 'G5@2 E6+A8+D8@2',
  41: 'E5+A7+D7@2 A0+B5@1.5 B8@0.5 B6@2',
  42: 'A0+G7 B6 B5@2',
  43: 'A0+G7@2 B8 B7 B8 e5 B8 B5',
  44: 'D5+B5@2 B6@2',
  45: 'A5+D7+B6@3 B5 B5 B5',
  46: 'A5+D7+B6@2 A5+D7+B6@2',
  47: 'D0+G7@2 B5@2 B5@2',
  48: 'D0+G7 G7@2 G7 B5@2 B5@2 ~@2',
  49: 'A3+G5@2 B3@2 B3@2',
  50: 'A3+G5 B5@2 A3+B3@2 B5 A3+G5@2 A1+G3@2',
  51: 'D0+G2@2 A0+e0 e3 D3+e1@2',
  52: 'A0+B3 D3+e1 D2+e0@2',
  53: 'A0+B3 e3 e2 e3 e5 e3 e0@2',
  54: 'A0+e0 B2 A0+e1 B3 A0+e3 B2',
  55: 'A0+G6+B5+e6@2 e5 e3 e5@2 e0@2',
  56: 'A0+e0 B2 A0+e1 B3 A0+e3 D0',
  57: 'D8+G10+B11+e10@2 e8 e6 e8@2 e5@2',
  58: 'A0+G6+B5+e6@2 e5 B8 e5@2 A0+G6+B5@2',
  59: 'A0+G6+B5+e6@2 e5 B8 B7 B8 e5 e6@0.5 e5@0.5',
  60: 'e6@2 e10@2 e10@4',
  61: 'e12@0.5 e8@3.5 e10@0.5 e6@3.5',
  62: 'e6@4 e9 e5@3',
  63: 'D0+G0+e0@2 G2+e1@2 G2+e1@2 D0+G2+e0 D0+G2+e0',
  64: '_ D0+G2+e0 e0 e1 e3 e5 e6 e5',
  65: 'D0+B3@2 e0@2 e0@2 D0+B3 D0+B3',
  66: 'G7 D0+G7 B5 B6 B8 e5 B8@2',
  67: 'A3+G5@2 G7@2 G7@2 A3+G5 B5',
  68: '_ G7@2 B5 G5@2 E6+A8+D8@2',
  69: 'E5+A7+D7@2 B5 B8 B6@2 G7 B6',
  70: 'B5@2 G7 B8 B7 B8 e5 B8',
  71: 'e0 B2 e1 B3 e3 B5 A0+G6+B5+e6@2',
  72: 'e5 B8 e5@2 G6+B5@2 e0 B2',
  73: 'e1 B3 e3 B5 A0+G9+B6+e10@2',
  74: 'e8 B11 e8@2 B10@2 G6+B5+e6@2',
  75: 'e5 B8 e5@2 G6+B5@2 A0+G6+B5+e6@2',
  76: 'A0+G6+B5+e6@2 e5 B8 B7 B8',
  77: 'e5 e6@0.5 e5@0.5 e6@2 e10@4',
  78: 'e12@0.5 e8@3.5 e10@0.5 e6@1.5',
  79: '_@2 e9@0.5 e5@3.5 e1 B3',
  80: 'e0:t B1:t G3:t G2@2 E3+G0@2',
  81: 'E3+A5+D5@2 E5+A7+D7 E5+A7+D7@2 E5+A7+D7',
  82: 'E5+A7+D7@2 E3+A5+D5@2 E3+A5+D5@2',
  83: 'D0+G7 B5@0.5 B6@0.5 G7 B5 G5 D8 D7@3 E3+A5+D5',
  84: '_ E5+A7+D7 E5+A7+D7@2 E5+A7+D7 E5+A7+D7',
  85: 'E5+A7+D7@2 E3+A5+D5@2 E3+A5+D5@2',
  86: 'A0 e0@0.5 e1@0.5 B3 e0 B1 G3 G2@3 D0+e0',
  87: '_ D0+G2+e1@2 D0+G2+e1@2 e0 e0@2 e0 D0+G2+e1',
  88: '_ D0+G2+e1@2 D0+G2+e1@3',
  89: 'D0+B3@2 e0@2 e0 D0+B3@2 D0+B3@2 D0+B3',
  90: 'D0+e0@2 D0+e0@4',
  91: 'A3+B1@2 B3@2 A3+B3@2 A3+B1 e0@2 A3+B3',
  92: '_ e0 A3+B1@2 A1+D3+G3@2',
  93: 'A0+D2+G2@2 A0+D2+e0 D4+e3 D3+e1@2 A0+D0+B3 D3+e1 D2+e0@2',
  94: 'A0+B3 e3 e2 e3 e5 e3 e0@2',
  95: 'D0+G0+e0@2 G2+e1@2 D0+G2+e1@2 e0 e0@2 e0',
  96: 'D0+G2+e1@2 D0+G2+e1@4',
  97: 'D0+B3@2 e0@2 e0 D0+B3@2 B3@2 B3',
  98: 'D0+e0@2 e0@4',
  99: 'A3+B1@2 B3@2 B3@2 A3+B1 e0@2 A3+B3',
  100: '_ e0 B1@2 A1+D3+G3@2',
  101: 'A0+D0+G2@2 e0 e3 e1@2 B3 e1 e0@2',
  102: 'B3 e3 e2 e3 e5 e3 e0@2',
  103: 'A0+e0 B2 A0+e1 B3 A0+e3 B2',
  104: 'A0+G6+B5+e6@2 e5 e3 e5@2 e0@2',
  105: 'A0+e0 B2 A0+e1 B5 A0+e3 D0',
  106: 'D8+G7+B6+e10@2 e8 e6 e8@2 e5@2',
  107: 'A0+G6+B5+e6@2 e5 B8 e5@2',
  108: 'A0+G2+B2+e0@2 A0+G6+B5+e6@2 e5 B8 B7 B8 e5 e6@0.5 e5@0.5',
  109: 'e6@2 e10@2 e10@4',
  110: 'e12@0.5 e8@3.5 e10@0.5 e6@1.5',
  111: 'e9@0.5 e5@2.5 B5@0.5 B6@0.5 G7 B5 G5 D8',
  112: 'D7@2 E3+A5+D5@2 E5+A7+D7 E5+A7+D7',
  113: '~ E5+A7+D7 E5+A7+D7 ~ E3+A5+D5@2 E3+A5+D5@2',
  114: 'E5+A7+D7@6',
  115: 'A0+G2@8'
}

const phrase = []
const nappes = []
const chants = []
const vents = []
const frappes = []
let pulsations = 0
let signature = 3
const metrique = [0]
for (let mesure = 1; mesure <= 115; mesure++) {
  signature = temps[mesure] ?? signature
  metrique.push(signature)
}

const programme = boucle ? [boucle] : ordre
if (!programme.length) throw new Error('Arrangement vide')
for (const nom of programme) {
  const partie = parties[nom]
  if (!partie) throw new Error('Partie inconnue : ' + nom)
  for (let mesure = partie.debut; mesure <= partie.fin; mesure++) {
    const battements = metrique[mesure]
    let total = 0
    for (const symbole of tab[mesure].split(' ')) {
      const [accord, valeur = '1'] = symbole.split(/[@:]/)
      const poids = valeur === 't' ? 4 : valeur === 's' ? 2 : Number(valeur) * 6
      total += poids
      if (accord === '_') {
        if (mesure === partie.debut) throw new Error('Liaison en debut de partie : ' + nom)
        phrase[phrase.length - 1].poids += poids
      } else {
        const notes = accord === '~' ? '~' : accord.split('+').map(doigt => cordes[doigt[0]] + Number(doigt.slice(1))).join(',')
        phrase.push({ notes, poids })
      }
    }
    if (total !== battements * 12) throw new Error('Duree incorrecte : mesure ' + mesure)
    chants.push('[' + (reponses[mesure] ?? '~') + ']@' + battements)
    if ((mesure - partie.debut) % 2 === 0) {
      const longueur = battements + (mesure < partie.fin ? metrique[mesure + 1] : 0)
      nappes.push('[' + partie.drone + ']@' + longueur)
      vents.push('[' + (mesure === 115 ? '~' : '~ white@2 ~') + ']@' + longueur)
    }
    const motif = ['bd', ...Array(battements - 2).fill('[~ hh]'), 'rim']
    frappes.push('[' + (partie.pulse ? motif.join(' ') : '~') + ']@' + battements)
    pulsations += battements
  }
}

const cycles = pulsations / 4
const partition = phrase.map(({notes, poids}) => '[' + notes + ']@' + poids).join(' ')
const melodie = note(mini(partition).slow(cycles))
const nylon = melodie.s('gm_acoustic_guitar_nylon')
  .gain(volumeGuitare).room(espace).release(0.12).orbit(1)
const nappe = note(mini(nappes.join(' ')).slow(cycles)).s('triangle')
  .attack(1.25).release(2.6).lpf(sine.range(240, 1350).slow(13))
  .pan(sine.range(0.3, 0.7).slow(17)).room(0.65).gain(volumeNappe).orbit(2)
const roseau = note(mini(chants.join(' ')).slow(cycles)).s('sine')
  .fm(sine.range(0.25, 1.3).slow(7)).fmh(2).vib(4.8).vibmod(0.12)
  .attack(0.09).release(0.45).pan(0.36).room(0.55).gain(volumeRoseau).orbit(5)
const souffle = s(mini(vents.join(' ')).slow(cycles))
  .attack(0.65).release(1.5).bpf(perlin.range(550, 2600).slow(9)).bpq(4)
  .pan(sine.range(0.15, 0.85).slow(11)).room(0.7).gain(volumeSouffle).orbit(6)
const reflet = melodie.filterValues(valeur => valeur.note >= 64)
  .s('sine').late(3/16).attack(0.04).decay(0.3).sustain(0).release(0.55)
  .pan(0.72).delay(0.28).delaysync(3/16).delayfeedback(0.36)
  .room(0.7).gain(volumeEcho).orbit(3)
const pulse = s(mini(frappes.join(' ')).slow(cycles)).bank('RolandTR909')
  .lpf(3200).gain(volumeRythme).orbit(4)

live: stack(
  guitareOn ? nylon : silence,
  nappeOn ? nappe : silence,
  roseauOn ? roseau : silence,
  souffleOn ? souffle : silence,
  echoOn ? reflet : silence,
  rythmeOn ? pulse : silence
)

all(x => x._pianoroll({labels: true, cycles: 8, autorange: 1, width: 1000, height: 400}).spectrum())