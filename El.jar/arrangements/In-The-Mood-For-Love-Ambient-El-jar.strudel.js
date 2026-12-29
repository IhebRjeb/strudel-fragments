/* @title In The Mood For Love - Valse ambient
   Musique : Shigeru Umebayashi - adaptation Strudel : El.jar
   Songsterr : https://www.songsterr.com/a/wsa/shigeru-umebeyashi-tabs-a9491
*/

const bpm = 104
const boucle = ''
const ordre = ['intro', 'theme', 'reprise', 'descente', 'outro']
const basseOn = true
const accordsOn = true
const guitareOn = true
const expressionOn = true
const nappeOn = true
const vaguesOn = true
const batterieOn = true
const volumeBasse = slider(0.68, 0, 1)
const volumeAccords = slider(0.39, 0, 1)
const volumeGuitare = slider(0.33, 0, 1)
const volumeNappe = slider(0.095, 0, 0.3)
const volumeVagues = slider(0.07, 0, 0.3)
const volumeBatterie = slider(0.32, 0, 0.8)
const espaceGuitare = slider(0.44, 0, 0.8)
const espace = slider(0.31, 0, 0.7)
setcpm(bpm/4)

const cordes = { d: 38, E: 40, A: 45, D: 50, G: 55, B: 59, e: 64 }
const midi = doigt => cordes[doigt[0]] + Number(doigt.slice(1))
const accord = doigts => '[' + doigts.split(' ').map(midi).join(',') + ']'
const doMineur = [accord('D5 G5 B4'), accord('G5 B4 e3')]
const faMineur = [accord('D6 G5 B6'), accord('G5 B6 e4')]
const solMajeur = [accord('D5 G4 B3'), accord('G4 B3 e3')]

const motif = (basses, accords) => basses.split(' ').map(doigt => [midi(doigt), ...accords])
const paireDo = motif('d10 E8', doMineur)
const couleur = motif('d10 E8', faMineur)
const intro = [...paireDo, ...couleur, ...paireDo, ...couleur]
const theme = [
  ...paireDo, ...couleur, ...couleur, ...paireDo,
  ...motif('d15 E13 d15 E13', faMineur),
  ...motif('E3 D5 E3 D5 E3 D5 E3 D5 E3 D5 E3 D5', solMajeur)
]
const descente = motif('d10 E8 E8 d10 d8 E6 E6 d8 d7 E5 E5 d7 d6 E4 E4 d6', doMineur)
const parties = {
  intro,
  theme,
  reprise: theme,
  descente: [...descente, ...descente],
  outro: [...intro, ...intro, ['~', '~', '~']]
}

const debut = { intro: 1, theme: 9, reprise: 33, descente: 57, outro: 89 }
const tabGuitare = {
  9: 'B11:montee@6', 10: '_@2 B9@2 B8:lie@2', 11: 'B9@6', 12: '_@6',
  13: 'B9:montee@6', 14: '_@2 B8@2 B6:descente@2', 15: 'B8@6', 16: '_@6',
  17: 'G8:montee@6', 18: '_@6', 19: 'G8@6', 20: '_@2 G7@2 G5@2',
  21: 'G7@6', 22: '_@6',
  25: 'B8@3 G10 G8 G7', 26: '_@6', 27: '_@6', 28: '~@4 B9@2',
  29: 'B8@6', 30: '_@6', 31: 'A10:montee@2 G7@2 G10@2', 32: 'B8@6',
  41: 'G8@6', 42: '_@6', 43: 'G8:montee@6', 44: '_@2 G7@2 G5:lie@2',
  45: 'G7@6', 46: '_@6', 48: '~@4 A10@2',
  49: 'B8@3 G10 G8 G7', 50: '_@6', 51: 'G7@6', 52: '_@4 B9@2',
  53: 'B8@6', 54: '_@6',
  57: '~@2 G8:montee@2 B8@2', 58: 'e8@2 e10@2 e11@2',
  59: 'e11@5.5 B8@0.25 B9:lie@0.25', 60: 'B8:lie@6', 61: '~@2 G8@2 G7@2',
  62: 'G8@2 B8@2 e8@2', 63: 'e8@4 D10@2', 64: 'D10@6',
  65: '~@2 D7 D8 D10 ~', 66: 'D10@2 G8@2 e8@2',
  67: 'e8@2 e10@2 e11@2', 68: 'e11@6', 69: '~@2 e11@2 e10@2',
  70: 'e8@4 e15:glisse@2', 71: '_ e16 e15 B18 B16@2', 72: 'G17@2 D17@4',
  73: '~@2 e15 e16 e15 G17', 74: 'e15@2 B16 B15 B15 G17',
  75: 'G17@0.5 G16:lie@0.5 D17 D17 A18 A18 A17', 76: 'A17 A15 A15@4',
  77: '~ E15@2 A17 A18:lie D17', 78: 'G19:montee@2 G17@2 G16 G17',
  79: 'B16 e15 e20:glisse@4', 80: '_@2 e20@3 e20:montee', 81: '_@2 G17:vibrato@4',
  82: '_@2 e17:montee@2 e17@2', 83: 'e17@4 G17@2', 84: 'e15 e16 e15 B18 B16 B18',
  85: 'e15 G17 G17@3 D17', 86: 'D17 D15 A18 D15 D17@2',
  87: '_@2 A15@2 A15@2', 88: '_@6',
  89: '~@2 A10 D10 G8@2', 90: 'B8@2 e8@2 e8@2', 91: 'e8@4 G8@2',
  92: '_@2 B8@4', 93: '_@3 B9 B8 G10', 94: 'B8@2 G10@2 B8@2',
  95: 'B9@4 D10@2', 96: '_@4 ~@2', 97: 'B11:montee@6', 98: 'B9@4 B8@2',
  99: 'B9@4 G10@2', 100: 'D10@4 G7@2', 101: 'G8@2 A10@2 G8@2',
  102: 'B8@3 G10 G8@2', 103: 'G10@6', 104: 'D10:sortie@4 ~@2'
}
for (let mesure = 33; mesure <= 40; mesure++) tabGuitare[mesure] = tabGuitare[mesure - 24]

const nappes = []
const vagues = []
const frappes = []
const phrase = []
const programme = boucle ? [boucle] : ordre
const mesures = programme.flatMap(nom => {
  if (!parties[nom]) throw new Error('Partie inconnue : ' + nom)
  for (let index = 0; index < parties[nom].length; index++) {
    const mesure = debut[nom] + index
    const [, accordBas, accordHaut] = parties[nom][index]
    if (mesure === 105) {
      nappes.push('~')
      vagues.push('~')
    } else {
      if (index % 2 === 0) {
        const voicing = nom === 'reprise' || mesure >= 97 ? accordHaut : accordBas
        nappes.push(voicing + '@2')
      }
      if (index % 4 === 0) vagues.push('[~ pink@3]@4')
    }
    let rythme = '~'
    if (nom === 'theme' && index % 2 === 0) rythme = 'bd ~ ~'
    if (nom === 'reprise' || (mesure >= 57 && mesure <= 72)) {
      rythme = index % 2 === 0 ? 'bd [~ hh] ~' : '~ rim [~ hh]'
    }
    if (mesure >= 89 && mesure <= 96 && index % 4 === 0) rythme = 'bd ~ ~'
    frappes.push('[' + rythme + ']')
    let total = 0
    for (const symbole of (tabGuitare[mesure] ?? '~@6').split(' ')) {
      const [noteTab, valeur = '1'] = symbole.split('@')
      const [doigt, geste] = noteTab.split(':')
      const poids = Number(valeur) * 4
      if (doigt === '_') {
        phrase[phrase.length - 1].poids += poids
      } else {
        const court = (mesure === 71 || mesure === 89) && total === 16 ||
          (mesure === 72 || mesure === 90) && total === 0
        const hauteur = doigt === '~' ? '~' : midi(doigt)
        const jeu = { note: hauteur, clip: court ? 0.45 : 1, release: 0.12 }
        if (expressionOn && geste) {
          if (geste === 'lie') {
            jeu.attack = 0.014
            jeu.velocity = 0.85
          } else if (geste === 'vibrato') {
            jeu.vib = 5.2
            jeu.vibmod = 0.18
          } else {
            const intervalle = { montee: 2, descente: -2, sortie: -4 }
            jeu.penv = geste === 'glisse' ? hauteur - phrase.at(-1).jeu.note : intervalle[geste]
            jeu.panchor = geste === 'sortie' ? 0 : 1
            jeu.pattack = geste === 'sortie' ? 120 / bpm : geste === 'glisse' ? 0.13 : 0.075
            jeu.psustain = 1
          }
        }
        if (expressionOn && poids <= 2) jeu.release = 0.025
        phrase.push({ jeu, poids })
      }
      total += poids
    }
    if (total !== 24) throw new Error('Duree guitare incorrecte : ' + mesure)
  }
  return parties[nom]
})
if (!mesures.length) throw new Error('Arrangement vide')
const cycles = mesures.length * 3 / 4
const pizzicato = ligne => note(mini(ligne.join(' ')).slow(cycles))
  .s('gm_pizzicato_strings').room(espace).release(0.08).orbit(0)
const basse = pizzicato(mesures.map(([grave]) => grave + ' ~ ~')).gain(volumeBasse)
const accords = pizzicato(mesures.map(([, second, tiers]) => '~ ' + second + ' ' + tiers)).gain(volumeAccords)

const ligneGuitare = phrase.map(({ jeu, poids }, index) => (jeu.note === '~' ? '~' : index) + '@' + poids)
const guitare = mini(ligneGuitare.join(' ')).slow(cycles).withValue(index => phrase[index].jeu)
  .s('gm_distortion_guitar').gain(volumeGuitare).room(espaceGuitare).orbit(1)

const texture = ligne => mini(ligne.join(' ')).slow(cycles)
const nappe = note(texture(nappes)).s('supersaw')
  .attack(1.3).release(1.6).hpf(150).lpf(perlin.range(380, 1350).slow(11))
  .pan(sine.range(0.35, 0.65).slow(13)).room(0.68).gain(volumeNappe).orbit(2)
const ressac = s(texture(vagues)).attack(2.4).release(1.7)
  .bpf(sine.range(450, 1900).slow(17)).bpq(1.2)
  .pan(perlin.range(0.18, 0.82).slow(7)).room(0.6).gain(volumeVagues).orbit(3)
const batterie = s(texture(frappes)).bank('RolandTR808')
  .lpf(2900).room(0.12).gain(volumeBatterie).orbit(4)

live: stack(
  basseOn ? basse : silence,
  accordsOn ? accords : silence,
  guitareOn ? guitare : silence,
  nappeOn ? nappe : silence,
  vaguesOn ? ressac : silence,
  batterieOn ? batterie : silence
)

all(x => x._pianoroll({labels: true, cycles: 6, autorange: 1, width: 1000, height: 400}).spectrum())