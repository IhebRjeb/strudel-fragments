/* @title Sastanàqqàm - Tinariwen (ambient Sahara)
    Lead Guitar, Rhythm Guitar, basse électrique (doigts), batterie et saxophone ténor (Vocals)
    Adaptation Strudel : El.jar
   Songsterr : https://www.songsterr.com/a/wsa/tinariwen-tabs-a203638
*/

samples('github:tidalcycles/dirt-samples/master')

const bpm = 84
const boucle = ''
const ordre = ['intro', 'riff', 'reponse', 'pause', 'reprise', 'ostinato', 'relance', 'solo', 'final']
const leadOn = true
const rythmeOn = true
const basseOn = true
const batterieOn = true
const saxOn = true
const bourdonOn = true
const ventOn = true
const oiseauxOn = true
const troupeauOn = true
const expressionOn = true
const volumeLead = slider(0.56, 0, 1)
const volumeRythme = slider(0.32, 0, 1)
const volumeBasse = slider(0.59, 0, 1)
const volumeBatterie = slider(0.32, 0, 1)
const volumeSax = slider(0.49, 0, 1)
const volumeBourdon = slider(0.12, 0, 0.35)
const volumeVent = slider(0.19, 0, 0.5)
const volumeOiseaux = slider(0.14, 0, 0.5)
const volumeTroupeau = slider(0.08, 0, 0.3)
const espaceSax = slider(0.42, 0, 0.8)
const grosseCaisse = slider(0.9, 0, 1)
const caisseClaire = slider(0.65, 0, 1)
const cercle = slider(0.48, 0, 1)
const charleston = slider(0.34, 0, 1)
const espaceRythme = slider(0.25, 0, 0.65)
const espace = slider(0.38, 0, 0.75)
setcpm(bpm/4)

const parties = {
  intro: [1, 16], riff: [17, 24], reponse: [25, 34], pause: [35, 40],
  reprise: [41, 48], ostinato: [49, 56], relance: [57, 64], solo: [65, 72], final: [73, 80]
}
const cordes = { E: 40, A: 45, D: 50, G: 55, B: 59, e: 64 }
const trille = 'G3:t G4:t:lie G3:t:lie'
const appel = trille + ' D5 D3 ~@2 ' + trille + ' D5 D3 ~@2 D5@2 E3 E3'
const aigu = 'B8@3 B8@3 B8@3 D5@3 B8@2 E3@2'
const retour = 'G5@2 G3:lie D3 ~@2 G5@2 G3:lie D3 ~@2 D5@4'
const reponse = trille + ' D5 D3 D5:lie@2 ' + trille + ' D5 D3@3 D5@4'
const tenues = 'B8@3 B8@3 B8@3 B8@3 B8@4'
const ostinato = 'G3 D5 D5 A5 D3 D5 G3 D5 D5 A5 D3 D5 D5@4'
const balance = 'A5@2 D3@2 D5@2 G3@2 D3 D5 A5@2 D5@4'
const syncope = 'G5 G3 ~ D3 ~@2 G5 G3 ~ D3 ~@2 D5@2 E3@2'
const grave = 'D5 D3 A5@0.5 A3:lie@0.5 A1:lie A1:t A3:t:lie A1:t:lie'
const cadence = 'B5@2 E3 B3@3 G5@2 E3 A5@3 A1@4'
const fin = 'B5@2 E3 B3@3 G3@3 B3@3 G5@4'

const tabLead = {
  17: appel, 18: appel,
  19: 'B3@2 G5 B3@2 G5 B3@2 G5 B3@2 G5 B3@2 E3 E3',
  20: 'B3@2 G5 B3@2 G5 B3 G5 E3 G3:vib@2 D5 D5@2 E3@2',
  21: 'B8@3 D5@3 B8@3 B8@3 B8@2 E3@2', 22: aigu, 23: aigu,
  24: 'B8 B6:lie G7 B6 G7 G5:lie G7 G5:lie D8 G3@2 G5 G5@4',
  25: retour, 26: retour,
  27: 'A1@2 A3:lie A5:lie ~@2 D3 D5:lie@5 D5@4',
  28: 'G5 G3:lie D5 D3 ~@2 G3 G5:lie D5 D3 ~@2 D5@4',
  29: 'A5 A5 A5 D3 D5@2 G3@2 D3 D3 D5@2 D5@2 x x',
  30: 'A5 D3 D5 D5 D5@2 G3@2 D3 D3 D5@2 D5@2 x x',
  31: 'G3@2 G5:lie@2 B3@2 E3@2 G5@2 E3@2 D5@2 E3@2',
  32: 'D5@2 G3 G5:lie G5@2 E3@2 G5@2 E3@2 G3@4',
  33: 'B3@4 G5@2 E3@2 D5 D3:lie A5 A3:lie E6@4',
  34: 'D3@2 A5 D5 ~ A5 A5@2 E3@4 D5@2 E3@2',
  41: reponse, 42: reponse,
  43: 'B6@3 B3 G5@2 B3@2 G5 B3@2 G5 B3@3 G5',
  44: 'B3@2 G5 B3@2 G5 B3 G5 G3 G3@3 G0@4',
  45: tenues, 46: tenues,
  47: 'B8 B6:lie G7 B6 G7 G5 G7 G5 D8 D8@3 G5@4',
  48: 'G5@2 G3:t:lie G0:t:lie D3:t _ D5:lie G5@2 G3:t:lie G0:t:lie D3:t _@2 D5@4',
  49: ostinato, 50: ostinato, 51: ostinato,
  52: trille + ' D5 D3 D5@2 ' + trille + ' D5 D3 D5@2 D5@4',
  53: balance, 54: balance,
  55: 'A5@2 D3@2 D5@2 G3@2 D3 D3 D5@2 D5@4',
  56: 'G3@2 G5@2 B3@4 ~@8',
  57: 'D5@2 G3@2 G5@2 ~@2 G5@2 G3@2 G3@4',
  58: 'B3@4 ~@2 B3@4 G3@2 D5@4',
  59: 'G3 D5 D5 D5 D5@2 G3 D5 D3@2 D5@2 D5@4',
  60: 'D0 D3 D5 D5 D5@2 G3 D5 D3@2 D5@2 D5@3 D0',
  61: 'D0 D3 D5 D5 D5@2 G3 D5 D3@2 D5@2 D5@2 E3@2',
  62: 'G3@2 E3@2 B1@2 B3@2 E3@2 E3@2 E3@2 E3@2',
  63: 'E3@2 G3@2 B1@2 E3@2 B1@2 G3@2 G3@3 E3',
  64: 'B3@2 E3@2 B1 G3@3 D5 D3 A5@2 A1@3 A0',
  65: 'D3 D5 ~ D5 ~@2 G3 D5 D3@2 D5@2 D5@2 E3@2',
  66: syncope, 67: syncope,
  68: grave + ' D0 D3:lie ~ D3 D5:lie@2 D5@2 E3@2',
  69: grave + ' A1:t A3:t:lie A1:t:lie E3 A5 D3@2 D5@2 E3@2',
  70: syncope,
  71: 'B3@2 G5 B3@2 G5 B3@2 G5 B3@2 G5 B3@2 G5 G5',
  72: 'B3@2 G5 B3@2 G5 B3 G5 ~ G3:vib@2 D5 D5@2 E3@2',
  73: 'B6:bend@2 B3 G5 ~@2 G3 D0 ~ D3 ~@2 D5@2 E3@2',
  74: 'G3@2 E3 D3 D5@2 G5@2 E3 D3 E3@2 D5@2 E3@2',
  75: 'B5@2 E3 D3 D5@2 B5 B3 E3 D3 E3@2 D5@2 E3@2',
  76: cadence, 77: fin, 78: cadence, 79: fin, 80: '~@16'
}

const barre = 'E3+A5+D5+G3+B3+e3'
const etouffe = barre + ':mort'
const introRythme = [barre + '@3', barre, etouffe + '@2', barre + '@4', barre + '@2', etouffe + '@4'].join(' ')
const solReSol = 'G0+B3+e3'
const balancement = [3, 3, 3, 1, 2, 4].map(poids => solReSol + '@' + poids).join(' ')
const tabRythme = {
  16: '~@15 E3',
  24: aigu, 25: aigu, 26: aigu,
  27: 'E3@3 E3@3 E3@3 E3@3 E3@2 E3@2',
  28: 'E3@3 E3@3 E3@3 E3@3 E3@4'
}
for (let mesure = 5; mesure <= 10; mesure++) tabRythme[mesure] = introRythme
for (let mesure = 17; mesure <= 23; mesure++) tabRythme[mesure] = tabLead[mesure]
for (let mesure = 47; mesure <= 79; mesure++) tabRythme[mesure] = balancement

const cordesBasse = { E: 28, A: 33, D: 38, G: 43 }
const attaque = 'E3@2 ~ E3 ~ E3:mort E3@2 '
const doubleSol = 'E3@2 ~ E3@2 ~ E3@2 '
const rebond = attaque + '~@2 E3:mort E3:mort '
const montee = doubleSol + '~@3 E3 A1@2 A3@2'
const marche = 'E3@2 ~ E3 ~ E3 E3@2 ~@2 E3@2 A1@2 A3@2'
const casse = attaque + '_ E3:mort '
const appels = casse + 'E3:mort E3:mort D3 D5:lie E3:mort E3:mort'
const repli = casse + 'A3 A5:lie D3@2 D5@2'
const espaceBasse = 'E3@2 ~@4 E3@2 ~@8'
const contretemps = attaque + '~@2 E3:mort E3 '
const ornement = 'G3@0.5 G4:lie@1.5 G0 D3 D4:lie@2 G3@0.5 G4:lie@1.5 G0 D3 D3@0.5 D4:lie@1.5'
const accents = 'G3:accent G4:lie D5:accent D3:accent D5:lie D5 G3:accent G3:accent D5:accent D3:accent D5:lie D5 '
const frappesBasse = 'G3:accent G4:lie D3:mort D3 ~ D3:mort G3:accent G4:lie D3:mort D3 D3:accent D5:lie '
const finBasse = 'G5@3 G3 D5 G3 D5 D3 D5 D3 D3 D5 E3@4'
const tabBasse = {
  5: rebond + 'E3:mort@2 E0@2', 6: attaque + '_@4 ~@2 E0@2',
  7: attaque + '~@3 E1 A1@2 A0@2', 8: attaque + '~@3 E1 A1@2 A0@2',
  9: rebond + 'E1@2 ~@2', 10: attaque + '~@4 A1@4',
  11: rebond + 'E1@2 ~@2', 12: rebond + 'E1@2 ~@2', 13: attaque + '~@8',
  25: appels, 26: repli, 27: appels, 28: repli,
  29: 'E3@2 ~@14', 30: 'E3@2 ~@14', 31: espaceBasse,
  32: 'E3@2 ~@4 E3@2 ~@2 A3 A5:lie D3@4',
  33: 'G7@3 G5@3 A3@2 A1@2 G3@2 E1@3 E1',
  34: 'A3@2 A5 D3 D5:lie G3@3 D5 D3 A5 A3 A1@2 E3@2',
  35: attaque + '~@3 E1 A1@2 ~ E3:mort', 36: attaque + '~@4 A1@2 ~@2',
  37: rebond + 'E6@2 ~ E3:mort', 38: rebond + 'E6@2 ~ E3:mort',
  39: 'D12:slide@2 ~ D10 ~ A13 A10 A13 A10 E13 E10 E6 E6@2 ~ A3',
  40: 'A5@2 D3 D3 D5:lie G3 G5@6 E0@2 E1@2',
  41: contretemps + 'D3@2 D5@2', 42: attaque + 'G3@3 D5 D3 A5 A0@2',
  43: contretemps + 'D3@2 D5@2', 44: contretemps + 'D3@2 D5@2',
  45: contretemps + 'D3 D3 D3 ~', 46: contretemps + 'D3 D3 D5 ~',
  47: contretemps + 'A1@2 E3 ~', 48: contretemps + 'E1@2 E3 ~',
  49: attaque + '~ E3:mort A5@2 D3@4', 50: attaque + '~ A5:mort A5 A5 D3 D5 D3@2',
  51: attaque + 'G3@2 D5 D3 A5 A3 E6@2',
  52: 'G4@2 D5 D3 D5@2 G3 G5@2 D3 D5@2 E1@2 E0@2',
  53: doubleSol + '~@8', 54: espaceBasse, 55: espaceBasse, 56: espaceBasse,
  57: doubleSol + '~@3 A3 A1@4',
  58: 'G7@3 G5@2 G3 D5 G3 D5 D3 A5 A0 A1@3 E3',
  59: '~@16', 65: 'E3@2 ~@4 G5@4 D5@2 E1@2 E3@2',
  66: ornement + ' E3@2 A3 A5:lie', 67: ornement + ' E3@2 A3 A5:lie',
  68: ornement + ' E3@2 A3 A5:lie',
  69: accents + 'E3:accent@2 A3 A5:lie', 70: accents + 'E3:accent@2 A3 A5:lie',
  71: accents + 'E3@2 E0@2', 72: accents + 'E3@2 A3 A5:lie',
  73: frappesBasse + 'E3@2 A3 A5:lie', 74: frappesBasse + 'E3@2 A3 A5:lie',
  75: frappesBasse + 'E3@2 D3@2',
  76: 'G5@3 G3 D5 G3 D5 D3 A5 A3 E5@2 E6@4',
  77: finBasse, 78: 'G5@3 G3 D5 G3 D5 D3 A5 D3 A0 A0 A1@4',
  79: finBasse, 80: '_@16'
}
for (let mesure = 1; mesure <= 4; mesure++) tabBasse[mesure] = 'E3@2 ~ E3@2 E3:mort E3@2 ~@4 A1@2 E1@2'
for (let mesure = 14; mesure <= 16; mesure++) tabBasse[mesure] = attaque + '~@3 E1 A1@2 ~@2'
for (let mesure = 17; mesure <= 20; mesure++) tabBasse[mesure] = montee
for (let mesure = 21; mesure <= 24; mesure++) tabBasse[mesure] = marche
for (let mesure = 60; mesure <= 64; mesure++) tabBasse[mesure] = espaceBasse

const appelSax = 'G0@2 G0 G0 G0@2 G3@2 G0@2 G0@2 D3@2 ~@2'
const reponseSax = 'G0@2 G0 G0 G0@2 G3@2 G0@2 G0@2 G0@2 ~@2'
const chuteSax = 'B3@2 B1@2 G3@2 G0@2 D3@2 D0@2 '
const finSax = 'G0@2 G0 G0 G0@2 G3 G3 G0@2 G0@2 G0@4'
const repriseSax = 'G0 G0 G0 G0 G0@2 G3@2 G0@2 G0@2 G0@2 ~@2'
const tabSax = {
  5: appelSax, 6: reponseSax,
  7: 'G3@2 B3 B3 B3 B3 B3@2 B1@2 B1@2 B1@2 ~@2',
  8: '~@2 B1@2 B1 B1 B1 B1 B1@2 G3@2 G3@2 ~@2',
  9: chuteSax + 'A3@2 ~ D0:mort',
  10: 'G0@2 G0 G0 D3@2 G3@2 G0@2 G0@2 G0@2 ~@2',
  11: appelSax, 12: reponseSax,
  13: 'G3@2 B3@2 B3 B3 B3 B3 B1@2 B1@2 G3@4',
  14: '~@2 B1@2 B1@2 B1 B1 B1@2 G3@2 G3@4',
  15: chuteSax + 'A3@2 ~ D3', 16: finSax,
  29: appelSax, 30: repriseSax,
  31: 'B1@2 B3@2 B3 B3 B1@2 B1@2 B1@2 G3@2 ~@2',
  32: 'G0 G0 B1@2 B1@2 B1 B1 B1 B1 G3@2 G3@2 ~@2',
  33: 'B3@2 B1@2 G3 G3@3 G0@2 D0@2 A3@3 G0',
  34: 'G0@2 G0@2 G0@2 G3@2 G0@2 G0@2 D3@2 ~@2',
  35: 'G0 G0 G0 G0 G0@2 G3@2 G0@2 G0@2 D3@2 ~@2', 36: repriseSax,
  37: 'G3@2 B3@2 B3 B3 B3@2 B1@2 B1@2 G3@4',
  38: 'D3@2 B1@2 B1 B1 B1@2 B1@2 G3@2 G3@4',
  39: chuteSax + '~@2 D3@2', 40: finSax,
  53: 'G0@2 G0@2 G0@2 G3@2 G0@2 G0@2 D3@4',
  54: 'G0@2 G0@2 G0 G0 G3 G4 G0 G0 G0 G0 D3@4',
  55: 'G0@2 G0 G0 G0 G0 G3 G4 G0 G0 G0@2 G0@4',
  56: 'G3@2 B3@2 B3@2 B1 B1 B1@2 G3@2 G3@4',
  57: 'B1@2 B1@2 B1@4 B1@2 G3@2 G3@4',
  58: 'B3@2 B1 G3@3 B1@4 G3@2 G0@4',
  59: 'G3 G0 G0 G0@3 G3 G0 G0@2 G0 G0 G0@2 ~@2',
  60: 'G0 G0 G0 G0@3 G3@2 G0@2 G0@2 G0@2 ~@2', 61: repriseSax,
  62: 'G3@2 B3 B3 B3 B3 B3@2 B1@2 B1@2 G3@4',
  63: 'G0@2 B1@2 B1 B1 B1 B1 B1@2 G3@2 G3@4',
  64: chuteSax + '~@3 G0', 65: finSax
}

const programme = boucle ? [boucle] : ordre
const mesures = programme.flatMap(nom => {
  if (!parties[nom]) throw new Error('Partie inconnue : ' + nom)
  const [debut, finPartie] = parties[nom]
  return Array.from({ length: finPartie - debut + 1 }, (_, index) => debut + index)
})
const cycles = mesures.length
if (!cycles) throw new Error('Arrangement vide')

const lireGuitare = (tab, accordage = cordes, son = 'gm_electric_guitar_clean') => {
  const phrase = []
  const jeux = []
  for (const mesure of mesures) {
    const ligne = tab[mesure] ?? '~@16'
    let total = 0
    for (const symbole of ligne.split(' ')) {
      const [position, duree = '1'] = symbole.split('@')
      const [doigt, ...gestes] = position.split(':')
      const poids = gestes.includes('t') ? 4 : Number(duree) * 6
      total += poids
      if (doigt === '_') {
        phrase.at(-1).poids += poids
        continue
      }
      if (doigt === '~') {
        phrase.push({ motif: '~', poids })
        continue
      }
      const mort = doigt === 'x' || gestes.includes('mort')
      const doigts = doigt.split('+')
      const jeu = { s: mort && son === 'gm_electric_guitar_clean' ? 'gm_electric_guitar_muted' : son, release: 0.055 }
      if (doigts.length > 1) jeu.velocity = 1 / Math.sqrt(doigts.length)
      if (mort) Object.assign(jeu, { clip: 0.2, velocity: 0.42 / Math.sqrt(doigts.length), release: 0.015 })
      if (expressionOn && gestes.includes('lie')) Object.assign(jeu, { attack: 0.012, velocity: 0.83 })
      if (expressionOn && gestes.includes('accent')) jeu.velocity = 1.15
      if (expressionOn && gestes.includes('slide')) Object.assign(jeu, { penv: 2, panchor: 1, pattack: 0.08, psustain: 1 })
      if (expressionOn && gestes.includes('vib')) Object.assign(jeu, { vib: 5.4, vibmod: 0.18 })
      if (expressionOn && gestes.includes('bend')) {
        Object.assign(jeu, { penv: 1, panchor: 0, pattack: 0.1, pdecay: 0.16, psustain: 0 })
      }
      const indices = doigts.map(corde => {
        const note = corde === 'x' ? accordage.A : accordage[corde[0]] + Number(corde.slice(1))
        return jeux.push({ ...jeu, note }) - 1
      })
      const motif = indices.length === 1 ? indices[0] : '[' + indices.join(',') + ']'
      phrase.push({ motif, poids })
    }
    if (total !== 96) throw new Error('Mesure ' + mesure + ' : ' + total + '/96')
  }
  const ligne = phrase.map(({ motif, poids }) => motif + '@' + poids).join(' ')
  return mini(ligne).slow(cycles).withValue(index => jeux[index])
}
const lead = lireGuitare(tabLead).delay(0.18).delaysync(3/16).delayfeedback(0.32)
  .gain(volumeLead).room(espace).orbit(1)
const rythme = lireGuitare(tabRythme).gain(volumeRythme).pan(0.36).room(espaceRythme).orbit(2)
const basse = lireGuitare(tabBasse, cordesBasse, 'gm_electric_bass_finger')
  .filterWhen(temps => mesures[Math.floor(temps) % cycles] > 4).gain(volumeBasse).orbit(3)
const sax = lireGuitare(tabSax, cordes, 'gm_tenor_sax').gain(volumeSax).room(espaceSax).orbit(5)

const croches = [0, 2, 4, 6, 8, 10, 12, 14]
const temps = [0, 4, 8, 12]
const pied = [0, 3, 6]
const piedRelance = [...pied, 12]
const piedDecale = [...pied, 10]
const tabBatterie = {}
const batterieDe = (debut, fin, motif) => {
  for (let mesure = debut; mesure <= fin; mesure++) tabBatterie[mesure] = motif
}
batterieDe(1, 4, { bd: piedRelance, hh: croches, rim: [9] })
batterieDe(5, 8, { bd: pied, hh: croches })
batterieDe(9, 10, { bd: [0, 3, 6, 10, 12] })
batterieDe(11, 12, { bd: piedDecale, hh: Array.from({length: 16}, (_, pas) => pas) })
batterieDe(13, 16, { bd: piedRelance, hh: croches })
batterieDe(17, 28, { bd: pied, hh: croches, rim: temps })
batterieDe(29, 36, { bd: piedRelance, rim: croches })
batterieDe(37, 39, { bd: piedDecale, hh: croches, sd: [12] })
tabBatterie[40] = { bd: piedDecale, hh: croches, sd: [9, 12] }
batterieDe(41, 44, { bd: pied, hh: croches, rim: temps })
batterieDe(45, 48, { bd: [0, 3, 6, 9, 12, 15], sd: [4, 8, 14] })
batterieDe(49, 52, { bd: [0, 3, 6, 9, 12, 15], hh: croches, rim: temps })
batterieDe(53, 56, { bd: [0, 2, 4, 8], rim: [0, 3, 6, 9, 10, 12, 14] })
batterieDe(57, 60, { bd: [0, 2, 4, 8, 10, 14], rim: [0, 3, 6, 9, 12, 15] })
batterieDe(61, 64, { bd: piedDecale, hh: croches, rim: [12] })
batterieDe(65, 68, { bd: piedDecale, hh: croches, sd: [4, 12] })
batterieDe(69, 72, { bd: [...piedDecale, 14], hh: croches, rim: temps })
batterieDe(73, 76, { bd: piedDecale, sd: [4, 12] })
batterieDe(77, 79, { bd: piedDecale, hh: croches, rim: [0, 4, 8, 9, 12] })
tabBatterie[80] = {}

const percussion = (son, niveau) => {
  const ligne = mesures.map(mesure => {
    const pas = tabBatterie[mesure][son] ?? []
    if (!pas.length) return '~'
    const grille = Array(16).fill('~')
    for (const position of pas) grille[position] = son
    return '[' + grille.join(' ') + ']'
  })
  return s(mini(ligne.join(' ')).slow(cycles)).velocity(niveau)
}
const batterie = stack(
  percussion('bd', grosseCaisse), percussion('sd', caisseClaire),
  percussion('rim', cercle), percussion('hh', charleston)
).bank('YamahaRX5').filterWhen(temps => {
  const mesure = mesures[Math.floor(temps) % cycles]
  return mesure >= 9 && (mesure < 35 || mesure > 40) && mesure < 77
}).lpf(3800).gain(volumeBatterie).room(0.19).orbit(4)

const paysage = motif => mini(mesures.map(motif).join(' ')).slow(cycles)
const bourdon = note(paysage(mesure => {
  if (mesure >= 77) return '~'
  if (mesure <= 4 || (mesure >= 35 && mesure <= 40)) return '[g2,d3,g3]'
  return tabSax[mesure] ? 'g2' : '[g2,d3]'
})).s('triangle').fm(sine.range(0.25, 1.8).slow(13)).fmh(2)
  .attack(1.2).release(2.1).lpf(perlin.range(320, 1150).slow(9))
  .pan(sine.range(0.36, 0.64).slow(17)).room(0.68).gain(volumeBourdon).orbit(6)

const rafales = ['wind:0', 'wind:3', 'wind:6', 'wind:9']
const vent = stack(
  s(paysage(mesure => mesure % 2 ? rafales[Math.floor(mesure / 2) % 4] : '~'))
    .speed(0.32).attack(0.7).release(0.9).hpf(110).lpf(2400),
  s(paysage(mesure => mesure === 80 ? '~' : 'pink')).attack(1.4).release(2.2)
    .bpf(sine.range(500, 1800).slow(11)).bpq(1.4).velocity(0.33)
).pan(perlin.range(0.15, 0.85).slow(7)).room(0.55).gain(volumeVent).orbit(7)

const appelsLointains = {
  2: 'birds:2', 18: 'birds:3', 27: 'crow:0', 42: 'birds:2',
  51: 'birds:3', 67: 'crow:0', 78: 'birds:2'
}
const oiseaux = s(paysage(mesure => appelsLointains[mesure] ?? '~'))
  .speed(0.82).hpf(450).lpf(4800).pan(sine.range(0.2, 0.8).slow(19))
  .room(0.58).gain(volumeOiseaux).orbit(8)
const troupeau = s(paysage(mesure => [4, 40, 76].includes(mesure) ? 'baa:4' : '~'))
  .speed(0.84).hpf(160).lpf(1400).pan(0.72).room(0.67).gain(volumeTroupeau).orbit(9)

live: stack(
  leadOn ? lead : silence,
  rythmeOn ? rythme : silence,
  basseOn ? basse : silence,
  batterieOn ? batterie : silence,
  saxOn ? sax : silence,
  bourdonOn ? bourdon : silence,
  ventOn ? vent : silence,
  oiseauxOn ? oiseaux : silence,
  troupeauOn ? troupeau : silence
)
// all(pattern => pattern._pianoroll({labels: true, cycles: 4, autorange: 1, width: 1000, height: 400}).spectrum())