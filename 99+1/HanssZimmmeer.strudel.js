// "In HanssZimmmeer Mood" @by El.jar
setcpm(108/4)

const celloGain = slider(0.612,0,1)
const pianoGain = slider(0.911,0,1)
const hiGain = slider(0.767,0,1)
const loGain = slider(0.575,0,1)
const violinGain = slider(0.462,0,1)
const arpGain = slider(0.779,0,1)
const violaGain = slider(0.376,0,1)
const drumGain = slider(0.833,0,1)

const chords = chord(`D- F G-@2 D- A-7 G-@2`).slow(16)
const chords2 = chord(`Cadd9 Dadd9 A- G G- Csus A- D-`).slow(16)

_$piano: chords.voicing().s("piano").transpose("<0 -12 -12@2>")
  .room(1).roomsize(7).lpf(slider(1216,0,2000)).orbit(3).gain(pianoGain)

_$cello : n("<0>*1").set(chords).voicing().s("gm_cello").gain(1.3).lpf(1000)
  .transpose("<0 -12 -12@2>").room(1).roomsize(7).orbit(4).gain(celloGain)

_$superHi : n("<0>*1").set(chords).voicing().s("supersaw").gain(1.3).lpf(500).attack(0.05).transpose("<0 -12 -12@2>").orbit(5).gain(hiGain)

_$superLo: n("<0>*1").set(chords).voicing().s("supersaw").gain(1.3).lpf(500).attack(0.05)
  .transpose("<-12 -24@3>").orbit(6).gain(loGain)

_$arp : n("<0 4 7 6 5 8>*12").set(chords).voicing().s("supersaw").transpose(-12).lpf(300).lpenv(3).room(1).gain(arpGain)

_$arpHarm: n("<7 6 5 4 3 2>*12").set(chords).voicing().s("supersaw").transpose(0).lpf(300).lpenv(3).room(1).gain(arpGain)

_$drum: stack(
  s("bd").lpf(300).room(1).roomsize(8).mask("<1 0 0 0>"),
  s("bd:2!6").lpf(500).orbit(3),
  s("bd:6!4").lpf(900).orbit(4),
  s("[- sd:6]*2").lpf(900).orbit(4),
  s("cr").lpf(1500).room(1).roomsize(8).mask("<1 0 0 0>")
).bank("yamahatg33").orbit(2).gain(drumGain)

all(x => x.spectrum()//.lpf(slider(10000,200,10000))
   )