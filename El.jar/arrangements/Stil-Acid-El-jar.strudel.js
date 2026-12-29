/* @title Stil - Acid Arab | Acid Live - El.jar
   Saxophone ténor (Vocals), guitares avec distorsion (Lead Guitar, Rhythm Guitar)
   basse électrique (doigts) et batterie - adaptation Strudel : El.jar
   Songsterr : https://www.songsterr.com/a/wsa/acid-arab-tabs-a1043233
  Inspiration sonore : @_switch_angel et @fjpolo (Refreneces/witchAngel/acid.strudel.js)
*/

const bpm = 132
const boucle = ''
const ordre = ['intro', 'couplet', 'appels', 'reprise', 'doubles', 'grave', 'final']

const saxOn = true
const leadOn = true
const rythmeOn = true
const basseOn = true
const batterieOn = true
const acidOn = true
const reponseAcidOn = true
const kickClubOn = true

const volumeAcid = slider(0.32, 0, 0.8)
const coupureAcid = slider(320, 100, 1800)
const resonanceAcid = slider(10, 1, 18)
const enveloppeAcid = slider(3.4, 0, 6)
const volumeReponse = slider(0.14, 0, 0.5)

const volumeBatterie = slider(0.7, 0, 1)
const espaceBatterie = slider(0.08, 0, 0.5)
const volumeBasse = slider(0.52, 0, 1)
const espaceBasse = slider(0.05, 0, 0.4)
const volumeRythme = slider(0.26, 0, 1)
const espaceRythme = slider(0.08, 0, 0.65)
const volumeLead = slider(0.42, 0, 1)
const espaceLead = slider(0.22, 0, 0.65)
const volumeSax = slider(0.65, 0, 1)
const espaceSax = slider(0.15, 0, 0.65)
const niveauEtouffe = slider(0.32, 0, 1)

setcpm(bpm/4)

const parties = {
  intro: [1, 24], couplet: [25, 44], appels: [45, 92], reprise: [93, 132],
  doubles: [133, 156], grave: [157, 188], final: [189, 210]
}
const cordes = { E: 40, A: 45, D: 50, G: 55, B: 59, e: 64 }
const pulsation = 'E2 E4 E2 E4 E2 E4 E2 E4'
const alternance = 'D4 G1 D4 G1 D4 G1 D4 G1'
const ouverture = 'D4 G1 D4 G1 D4 G1 D4 B2'
const reponse = 'D4 G1 ~@6'
const balancement = 'D4 D6 D4 D6 D4 D6 D4 D6'
const montee = 'G6 G6 G6 G4 G4 G1 G4 G1'
const descente = 'G4 G4 G4 G2 G2 G1 G2 G1'
const retour = 'G4 G4 G4 G2 G2 G1 G1 G1'
const relance = 'G6 G6 G6 G4 G6 G4 G4 G2'
const appel = '~@4 G4 G4 G4 G2'
const appelBas = '~@4 G4 G4 G4 G1'
const appelDouble = '~@4 A2+G4 A2+G4 A2+G4 E4+G1'

const tabSax = {
  25: pulsation, 26: 'E2 E4 ~@6',
  27: 'Ex Ex Ex Ex Ex Ex Ex Ax', 28: 'Ax Ax ~@6',
  29: 'Ax Ax Ax Ax Ax Ax Ax Ax', 30: 'Ax Ax ~@6',
  31: 'Gx Gx Gx Gx Gx Gx Gx Gx', 32: 'Gx Gx ~@6',
  33: alternance, 34: reponse, 35: alternance, 36: 'G6 G4 ~@6',
  37: montee, 38: 'G4 G1 ~@6', 39: 'G4 G4 G4 G1 G1 G1 G1 G1', 40: 'G1 G1 ~@6',
  41: 'G4 G4 G4 G1 G1 G0 G1 G0', 42: 'G1 G0 ~@6',
  43: 'G4 G4 G4 G1 G1 G0 G1 G0', 44: 'G1 G0 ~@6',

  61: appel, 63: appel, 65: appel, 67: appelBas,
  77: appel, 79: appel, 81: appelBas, 83: appelBas,

  93: alternance, 94: reponse, 95: ouverture, 96: 'G6 G4 ~@6',
  97: montee, 98: 'G4@2 ~@6', 99: descente, 100: 'G2 G1 ~@6',
  101: balancement, 102: 'D4 D6 ~@6', 103: 'D4 D6 D4 D6 D4 D6 D4 G6', 104: 'G6 G4 ~@6',
  105: 'G6 G6 G6 G4 G4 D6 G4 D6', 106: 'G4@2 ~@6', 107: descente, 108: 'G2 G1 ~@6',

  133: appelBas, 135: appelBas, 137: appelDouble, 139: appelDouble,
  141: alternance, 142: reponse, 143: ouverture, 144: 'B2 B0 ~@6',
  145: 'B2 B2 B2 B0 B0 G1 B0 G1', 146: 'G4@2 ~@6', 147: retour, 148: 'G1 G1 ~@6',

  157: pulsation, 158: 'E2 E4 ~@6', 159: 'E2 E4 E2 E4 E2 E4 E2 A4', 160: 'A4 A2 ~@6',
  161: relance, 162: 'G4@2 ~@6', 163: retour, 164: 'G1 G1 ~@6',

  189: balancement, 190: 'D4 D6 ~@6', 191: 'D6 D6 D6 D6 D4 D6 D4 G6', 192: 'G6 G4 ~@6',
  193: 'G6 G6 G6 G4 G6 G4 G6 G4', 194: 'G4 ~@7', 195: retour, 196: 'G1 G1 ~@6',
  197: alternance, 198: reponse, 199: ouverture, 200: 'B2 B0 ~@6',
  201: relance, 202: 'G4@2 ~@6', 203: descente, 204: 'G1 G1 ~@6'
}

const entreeLead = 'D6 D6 D4 D6 D6 D6 D7 G4'
const riffLead = 'D6 D6 D6 D6 D6 D6 D7 G4'
const tenueLead = 'D7 D6@4 D4 D6 ~'
const coupureLead = 'D7 D6 ~@6'
const ornementLead = 'G11@0.5 G9@0.5 G11'
const monteeLead = 'D8 D6 D9 D6 D9 D6 ' + ornementLead
const finalLead = 'D8 D6 D9 D6 ~@2 ' + ornementLead
const tabLead = {
  5: 'e17:vib@8',
  93: entreeLead, 94: tenueLead, 95: entreeLead, 96: 'D7 D6@7',
  97: riffLead, 98: 'D7 D6 ~ D4 D6 ~@3',
  99: riffLead, 100: 'D7 D6 ~@2 D4 D6 ~@2',
  101: riffLead, 102: coupureLead, 103: riffLead, 104: coupureLead,
  105: riffLead, 106: 'D7 D6@2 D4 D6 ~@3', 107: riffLead, 108: tenueLead,
  109: monteeLead, 110: 'D6@8', 111: monteeLead, 112: 'D6@8',
  113: monteeLead, 114: 'D6@8', 115: monteeLead, 116: 'D6@8',
  149: finalLead, 150: 'D6@8', 151: finalLead, 152: 'D6@8',
  153: finalLead, 154: 'D6@8', 155: finalLead, 156: 'D6@8'
}

const trioletMi = 'E0+A2@t E0+A2@t E0+A2@t E0+A2 ~@2'
const introRythme = trioletMi + ' ' + trioletMi
const motifMi = 'E0+A2 E0+A2 ~ E0+A2 E0+A2 E0+A2 '
const solDiese = Array(8).fill('E4+A6+D6').join(' ')
const tabRythme = {}
for (let mesure = 1; mesure <= 84; mesure++) {
  if (mesure === 77) continue
  if (mesure <= 8) tabRythme[mesure] = introRythme
  else if (mesure <= 66 || mesure === 68) tabRythme[mesure] = motifMi + '~@2'
  else if (mesure === 75) tabRythme[mesure] = motifMi + 'E1+A3 E3+A5'
  else tabRythme[mesure] = motifMi + 'E0+A2 E0+A2'
}
for (let mesure = 149; mesure <= 156; mesure++) tabRythme[mesure] = solDiese

const cordesBasse = { E: 28, A: 33, D: 38, G: 43 }
const tenueBasse = 'E4@3 E4 E4@4'
const syncopeBasse = 'E4@2 ~ E4 E4@2 ~@2'
const piqueBasse = 'E4 ~@2 E4 E4 ~@3'
const crochesBasse = 'E4 E4 E4 E4 E4 E4 E4 E4'
const monteeBasse = 'E4 E4 E4 E4 E4 E4 E5 E7'
const sautBasse = 'E4 D4 D4 D4 E4 E4 E4 E4'
const octavesBasse = 'E4 D6 D6 E4 E4 D6 E5 D7'
const reponseBasse = 'E4 D6 D6 E4 E4 D6 D6 D6'
const relanceBasse = 'E4 ~@2 E4 E4 E4 E5 E7'
const repliBasse = 'E4 E4@2 E2 E4 E4@3'
const finBasse = 'E4@3 E4 E4@2 A0 A2'
const retourBasse = 'E5 E4 E4 E4 E4 E4 E4 E4'
const tabBasse = {}
const passageBasse = (debut, fin, motif) => {
  for (let mesure = debut; mesure <= fin; mesure++) tabBasse[mesure] = motif
}
passageBasse(9, 20, tenueBasse)
passageBasse(21, 65, syncopeBasse)
passageBasse(66, 80, crochesBasse)
passageBasse(81, 84, tenueBasse)
passageBasse(85, 100, crochesBasse)
Object.assign(tabBasse, {
  72: sautBasse, 74: 'E4 D4 D4 E4 E4 E4 E4 E4', 75: monteeBasse,
  86: sautBasse, 88: sautBasse, 90: sautBasse,
  91: monteeBasse, 93: monteeBasse, 95: monteeBasse, 97: monteeBasse, 99: monteeBasse,
  101: octavesBasse, 102: reponseBasse, 103: octavesBasse, 104: reponseBasse, 105: octavesBasse
})
passageBasse(106, 110, syncopeBasse)
passageBasse(111, 115, piqueBasse)
passageBasse(116, 120, syncopeBasse)
passageBasse(121, 125, piqueBasse)
passageBasse(126, 150, syncopeBasse)
passageBasse(151, 155, tenueBasse)
passageBasse(156, 165, syncopeBasse)
passageBasse(166, 170, piqueBasse)
passageBasse(171, 175, crochesBasse)
passageBasse(176, 180, syncopeBasse)
Object.assign(tabBasse, {
  181: relanceBasse, 182: 'E4 ~@2 E4 E4 D4 D6 ~', 183: piqueBasse, 184: piqueBasse,
  185: relanceBasse, 186: repliBasse, 187: finBasse, 188: repliBasse, 189: finBasse
})
passageBasse(190, 200, crochesBasse)
Object.assign(tabBasse, {
  201: monteeBasse, 202: retourBasse, 203: monteeBasse, 204: retourBasse, 205: monteeBasse
})
passageBasse(206, 209, tenueBasse)
tabBasse[210] = crochesBasse

const programme = boucle ? [boucle] : ordre
const mesures = programme.flatMap(nom => {
  if (!parties[nom]) throw new Error('Partie inconnue : ' + nom)
  const [debut, fin] = parties[nom]
  return Array.from({ length: fin - debut + 1 }, (_, index) => debut + index)
})
const cycles = mesures.length
if (!cycles) throw new Error('Arrangement vide')

const lireTab = (tab, articulation = () => ({}), accordage = cordes) => {
  const jeux = []
  const ligne = mesures.map(mesure => {
    if (!tab[mesure]) return '~'
    let total = 0
    const phrase = tab[mesure].split(' ').map(symbole => {
      const [position, duree = '1'] = symbole.split('@')
      const poids = duree === 't' ? 2 : Number(duree) * 6
      total += poids
      if (position === '~') return '~@' + poids
      const [accord, geste] = position.split(':')
      const doigts = accord.split('+')
      const indices = doigts.map(doigt => {
        const caseTab = doigt.slice(1)
        const etouffe = caseTab === 'x'
        const note = accordage[doigt[0]] + (etouffe ? 0 : Number(caseTab))
        const jeu = etouffe
          ? { note, clip: 0.18, release: 0.02 }
          : { note, velocity: 1 / Math.sqrt(doigts.length), release: 0.06 }
        if (geste === 'vib') Object.assign(jeu, { vib: 5.2, vibmod: 0.18 })
        return jeux.push({ ...jeu, ...articulation(mesure) }) - 1
      })
      return '[' + indices.join(',') + ']@' + poids
    })
    if (total !== 48) throw new Error('Duree incorrecte : mesure ' + mesure)
    return '[' + phrase.join(' ') + ']'
  })
  return mini(ligne.join(' ')).slow(cycles).withValue(index => jeux[index])
}

const phraseSax = lireTab(tabSax)
const sax = stack(
  phraseSax.filterValues(jeu => jeu.clip === undefined),
  phraseSax.filterValues(jeu => jeu.clip !== undefined).velocity(niveauEtouffe)
).s('gm_tenor_sax').gain(volumeSax).room(espaceSax).orbit(1)

const lead = lireTab(tabLead).s('gm_distortion_guitar')
  .gain(volumeLead).room(espaceLead).orbit(2)

const palmMute = { clip: 0.48, release: 0.018, lpf: 2400 }
const rythme = lireTab(tabRythme, mesure => mesure <= 84 ? palmMute : {})
  .s('gm_distortion_guitar').gain(volumeRythme).room(espaceRythme).orbit(3)

const basse = lireTab(tabBasse, undefined, cordesBasse).s('gm_electric_bass_finger')
  .gain(volumeBasse).room(espaceBasse).orbit(4)

const huitCroches = '12345678'
const groove = { bd: '145', sd: '37', hh: huitCroches }
const charleyCoupe = { ...groove, hh: '13457' }
const raccordProvisoire73a78 = groove
const grilleBatterie = mesure => {
  if (mesure <= 5) return { bd: '15', sd: huitCroches }
  if (mesure <= 10) return { bd: '15', hh: '234678' }
  if (mesure <= 15) return { bd: huitCroches }
  if (mesure === 16) return { bd: '1', hh: huitCroches }
  if (mesure <= 72) return groove
  if (mesure <= 78) return raccordProvisoire73a78
  if (mesure <= 80) return { bd: '145', hh: huitCroches }
  if (mesure <= 84) return { bd: '1357', hh: '2468' }
  if (mesure <= 95) return groove
  if (mesure <= 100) return charleyCoupe
  if (mesure <= 125) return groove
  if (mesure <= 130) return { bd: '145', sd: '37' }
  if (mesure === 132) return { ...groove, lt: '67' }
  if (mesure <= 140) return groove
  if (mesure <= 145) return charleyCoupe
  if (mesure === 164) return {}
  if (mesure <= 188) return groove
  if (mesure <= 195) return {}
  if (mesure <= 200) return { rd: '1357', rideDouce: '2468' }
  if (mesure <= 205) return { rd: huitCroches }
  if (mesure <= 209) return { bd: '145', sd: '37', rd: huitCroches }
  return { ...groove, sd: '1357' }
}
const tabBatterie = mesures.map(mesure => {
  const motif = grilleBatterie(mesure)
  const club = (mesure >= 17 && mesure <= 80) || (mesure >= 85 && mesure <= 125)
    || (mesure >= 133 && mesure <= 188) || (mesure >= 206 && mesure <= 209)
  return kickClubOn && club && motif.bd ? { ...motif, bd: '1357' } : motif
})
const percussion = (voix, niveau, son = voix) => {
  const ligne = tabBatterie.map(motif => {
    const frappes = motif[voix]
    if (!frappes) return '~'
    const pas = huitCroches.split('').map(pas => frappes.includes(pas) ? son : '~')
    return '[' + pas.join(' ') + ']'
  })
  return s(mini(ligne.join(' ')).slow(cycles)).velocity(niveau)
}
const batterie = stack(
  percussion('bd', 1), percussion('sd', 0.72), percussion('hh', 0.38),
  percussion('lt', 0.75), percussion('rd', 0.45), percussion('rideDouce', 0.16, 'rd')
).bank('RolandTR909').gain(volumeBatterie).room(espaceBatterie).orbit(5)

const amorce = '~ ~ 44 ~  ~ ~ 47 ~  ~ 44 ~ ~  42 ~ 44 ~'
const acide = '~ 44 44 ~  47 ~ 44 51  ~ 44 56 57  56 ~ 47 44'
const rebond = '~ 44 47 44  ~ 51 ~ 44  56 57 ~ 56  ~ 51 47 42'
const tension = '44 ~ 56 57  56 51 44 ~  47 44 51 56  57 56 51 47'
const motifAcid = mesure => {
  if (mesure === 164 || (mesure >= 189 && mesure <= 195) || mesure === 210) return '~'
  if (mesure <= 8 || (mesure >= 126 && mesure <= 132) || mesure >= 206) return amorce
  if (tabSax[mesure] || tabLead[mesure]) return mesure % 2 ? amorce : rebond
  if (mesure % 4 === 0 || mesure >= 171) return tension
  return mesure % 2 ? acide : rebond
}
const sequenceAcid = mini(mesures.map(mesure => '[' + motifAcid(mesure) + ']').join(' '))
  .slow(cycles).withValue(note => ({
    note, velocity: note >= 56 ? 1 : 0.68, clip: note === 56 ? 1 : 0.72,
    ...(note === 57 ? { penv: 1, panchor: 1, pattack: 0.055 } : {})
  }))
const acid = sequenceAcid.s('sawtooth').attack(0.003).release(0.035)
  .lpf(coupureAcid).lpq(resonanceAcid).lpenv(enveloppeAcid)
  .lpd(sine.range(0.07, 0.24).slow(13)).lps(0.08)
  .distort(mini('2.2:0.3')).gain(volumeAcid).orbit(6)

const appelsAcid = mesures.map((mesure, index) => {
  if (mesure < 17 || mesure >= 206 || !tabBatterie[index].bd) return '~'
  if (tabSax[mesure] || tabLead[mesure]) return '~'
  return mesure % 4 === 0 ? '[~ ~ 68 69 68 ~ 63 ~]' : '~'
})
const reponseAcid = note(mini(appelsAcid.join(' ')).slow(cycles)).s('triangle')
  .attack(0.005).release(0.12).fm(1.5).fmh(2)
  .delay(0.32).delaytime(45 / bpm).delayfeedback(0.36)
  .pan(sine.range(0.25, 0.75).slow(7)).gain(volumeReponse).orbit(7)

live: stack(
  saxOn ? sax : silence,
  leadOn ? lead : silence,
  rythmeOn ? rythme : silence,
  basseOn ? basse : silence,
  batterieOn ? batterie : silence,
  acidOn ? acid : silence,
  reponseAcidOn ? reponseAcid : silence
)

all(pattern => pattern._pianoroll({labels: true, cycles: 4, autorange: 1, width: 1000, height: 400}).spectrum())