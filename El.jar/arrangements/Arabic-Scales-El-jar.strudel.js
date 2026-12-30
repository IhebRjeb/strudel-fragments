/* @title Arabic Scales On The Bass - Electric Guitar (jazz), Lead Guitar + Electric Bass (finger)
   Arabic Scales - https://www.songsterr.com/a/wsa/arabic-scales-tabs-a582056
   Transcription Strudel : El.jar, d'apres les captures Songsterr m.1-53
*/

setcpm(120 / 4)
const boucle = '' // '' = tout, ou 'hijaz', 'bayati', 'ajam', 'nahawand', 'rass'
const ordre = ['hijaz', 'bayati', 'ajam', 'nahawand', 'rass']
const guitareOn = true
const basseOn = true
const volumeGuitare = slider(0.7, 0, 1)
const volumeBasse = slider(0.6, 0, 1)

// Corde + case ; @ en douziemes de noire (croche par defaut), _ prolonge sans attaque.
const cordes = { E: 40, A: 45, D: 50, G: 55, B: 59, e: 64 }
const sections = {
  hijaz: [
    'A4 E6 A4 A5 A4 E6 A4 E6',                 // 1
    'E5@18 A7 A5 A4 E6 A4 E6 E5',              // 2 (5/4)
    'D7@42 D7',
    'A8@24 D7 A8 A7 A5',
    'A5 A4@18 A4 A5 A7@12 A5 A4',              // 5 (5/4)
    'A5 A4@18 A4 A5 A7 A8',
    'A7@12 A8 A7 A5 A4 A5 A4 E6 A4',           // 7 (5/4)
    'E6@12 E5@12 E5@24',
    '_@12 ~@36'
  ],
  bayati: [
    'E5 E5@3 E6 E5 E6 E8@21',                  // 10
    'E5 E5@3 E6 E5 E6 E8 A5@9 A5',
    'A7 A5 A7 A8 A7 A5 E8 A5',
    'A1@12 A0@36',
    'A0 D7 D5 A8 D5 A8 A7@12',
    '_@12 A7@12 A7 A5 A7 A8',                  // 15
    'D5 A8 D5 D7@30',
    'D5 D5 D5 D3 D5 D3 D2 D0',
    'D2 D0 D2 D0 A3 D0 A3 A1',
    '_@24 A0@12 E0@12',
    '_@48'                                     // 20
  ],
  ajam: [
    '~@48', '~@48', '~@48', '~@48', '~@48',    // 21-25
    'D4 D2 D4@16 D4@4 D6@4 D4@4 D6@4 D7@4',   // 26
    'D6@4 D4@4 D2@4 D4@4 D2@4 A5@16 A4@4 A5@4 A4@4',
    'A5@4 D2@4 A5@4 A4@4 A2@4 A4@4 A2@4 E5@20',
    '_@12 D7@36',
    '~@48'                                     // 30
  ],
  nahawand: [
    '~@48', '~@48', '~@48', '~@48', '~@48',    // 31-35
    'D2@3 D0@3 D2@3 D3@9 D2 D0@3 D2@3 D0@3 D2@3 D3@3 G0@3 D3@3 G0@3',
    'G2@3 G0@3 D3@3 G0@3 '.repeat(4).trim(),   // 37
    'G2@27 G0@3 G2@3 G0@3 D3@3 G0@3 D3@3 D2@3', // 38 : blanche liee a une double croche, bend non simule
    '_@3 D0@3 D2@3 D0@3 D2@15 D0@3 D2@3 D0@3 A3@12',
    'A2@48'                                    // 40
  ],
  rass: [
    'E7@24 E5@24',                             // 41
    '_@12 ~@36',
    'A5@3 A7@21 A5 A7 A5 E8',
    'A5 A7@18 A5 A7 A5 A7',
    'D4 A7 D4@4 D5@4 D4@4 D5@4 D7@4 D5@16',   // 45
    '_@16 D4@4 D5@4 D4@4 D5@4 D7@4 D5@4 D4@4 A7@4',
    'D4@4 A7@4 A5@40',
    'A5@4 A7@4 A5@4 E8 A5 E8 A5 A7@12',
    'A5@4 A7@4 A5@4 E8 A5 E8 E7 E5 E7',
    'E5 E7 E8 E7 E5 E7 E8 E7',                 // 50
    'A2 A3 D0 A3 D0 D2 D0 D2',
    'D4 D2 D4 G0 D4 G0 G2@12',
    '~@48'                                     // 53
  ]
}

const cordesBasse = { E: 28, A: 33, D: 38, G: 43 }
const tabBasse = {
  hijaz: [
    'G6 D8 G6 G7 G6 D8 G6 D8',                 // 1
    'D7@18 G9 G7 G6 D8 G6@9 D8@9',             // 2 (5/4)
    'D7@12 G14@36',
    'G14@4 D15@20 G14@4 D15@4 D14@8 D12@8',
    'G7 G6@18 G6@4 G7@4 G9@12 G7@8 G6@4 G7@4', // 5 (5/4)
    'G6@12 G6@4 G7@4 G9@12 G10@12 G10@4',
    '_ G7 G6 G7@4 G6@2 D8 G6@12 D8@18',         // 7 (5/4)
    'A0@12 D7@36',
    '~@48'
  ],
  bayati: [
    'D7 D8 D7 D8 D10@24',                      // 10
    'D7 D8 D7 D8 G7 G5 G7 G5',
    'G7 G9 G7 G9 G10 G9 G7 D10',
    '_ D7@42',
    'G14@12 G12 D15 G12 D15 D14@12',
    '_@24 D12 D14 D15 G12',                    // 15
    'G14@24 A12 G14@18',
    'G12 G12 G10 G10 G12 G10 G9 D12',
    'D14 D12 D14 D12 D14 D12 D10 D12',
    '_ D10 D8@18 D7@12 A0',
    '_@48'                                     // 20
  ],
  ajam: [
    '~@24 D7@12 D9@12',                        // 21
    'D7 D9 G6@24 D7@4 D9@4 G6@4',
    '_@4 D9@4 D11@4 G6@4 D9@4 G6@4 G7@24',
    'G6@4 G7@4 G6@4 G7@4 G9@8 G7@4 G6@4 D9@4 G6@4 D9@8',
    'D7@24 D7 D7 D7 D7',
    'G11 G9 G11@18 G11@3 G13@3 G11@3 G13@3 G14@3 G13@3', // 26
    '_@3 G11 G9@3 G11@3 G9 G7@15 G6@3 G7@3 G6@3 G7@3',
    'G9 G7 G6 G4 G6 G4 G6 G4',
    'G2@18 G14@30',
    '~@48'                                     // 30
  ],
  nahawand: [
    'D7@18 D7@30',                             // 31
    '_@30 D7@12 D7',
    '_ D7@12 D7@30',
    'D7 G14@3 G12@3 D15@12 D15@18 D17',
    '_ G14 D17@3 D15@3 D14 D12 D14 D12 D14',
    'D12@4 D14@4 D12@4 D14@4 D15@8 D14@8 D12@4 D14@4 D12@4 D14@4', // 36
    'D15@4 G12@4 '.repeat(6).trim(),
    'G14@36 G12@4 G14@4 G12@4',
    'G10@4 G12@4 G10@4 G12 G10 G9@8 D12@4 G9@4 D12@4 D10@4',
    'G9@18 G7@3 G9@3 G7@4 D10@8 D9@8 D7@4'     // 40
  ],
  rass: [
    'D9@24 D7@24',                             // 41
    '_@24 G7@3 G9@21',
    'G7 G9 G7 G5 G7 G5 G7 G9',
    '_@18 G7 G9 G7 G9 G11',
    'G9 G11 G12 G11 G12 G14 G12 G11',
    '_@18 G11@3 G12@3 G11@3 G12 G14 G12 G11@3', // 46
    '_@3 G9 G11 G9 G7@27',
    'G7 G9 G7@3 G5 G7@9 G5 G7 G9',
    '_ G7@3 G9@3 G7@3 G5 G7 G5 G4 G2 G4@3',
    '_@3 G2 G4 G2 G4 G5 G4 G2 G4@3',           // 50
    'D9 D10 D12 D10 D12 D14 D12 D14',
    'D16 D14 D16 D17 D16 D17 D19@12',
    'A12@48'                                   // 53
  ]
}

const lireTab = (tab, accordage) => {
  const mesures = (boucle ? [boucle] : ordre).flatMap(nom => tab[nom])
  const phrase = []
  let unites = 0
  for (const mesure of mesures) {
    for (const symbole of mesure.split(' ')) {
      const [doigt, duree = '6'] = symbole.split('@')
      const poids = Number(duree)
      unites += poids
      if (doigt === '_') {
        phrase.at(-1).poids += poids
      } else {
        const midi = doigt === '~' ? '~' : accordage[doigt[0]] + Number(doigt.slice(1))
        phrase.push({ midi, poids })
      }
    }
  }
  return note(mini(phrase.map(({ midi, poids }) => midi + '@' + poids).join(' ')))
    .slow(unites / 48).clip(1)
}

live: stack(
  guitareOn ? lireTab(sections, cordes).s('gm_electric_guitar_jazz').gain(volumeGuitare) : silence,
  basseOn ? lireTab(tabBasse, cordesBasse).s('gm_electric_bass_finger').gain(volumeBasse) : silence
)._pianoroll()
