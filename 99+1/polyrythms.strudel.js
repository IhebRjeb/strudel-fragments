// @title * polyrhythms
// inspired by "I heard you like polyrhythms" by "Virtual Riot"

setcpm(120/4)

const myNotes = [
  "E8","D8","B7","A7","G7","F#7","E7","D7","B6","A6","G6","F#6","E6","D6","B5","A5","G5","F#5","E5","D5","B4","A4","G4","F#4","E4","D4","B3","G3","E3","D3","B2","G2","E2","B1","E1"
];

const totalTime = 128;
const fastestLaps = 160;

polyrhythms: stack(
  ...myNotes.map((n, i) =>
    note(n)
      .slow(totalTime / (fastestLaps - i))
      .delay(i * 0.01)
      .s("<gm_fx_rain:8@26 sine@20 gm_fx_rain:2@14 sine@20 gm_fx_rain:5@8 gm_fx_rain:8@16 gm_fx_rain:2@20 gm_fx_rain:8@8>")
    .lpf(slider(20000,200,20000))
      .sustain(0).decay(0.3).o(2)
  )
)
.gain(0.15)

const bd = s("bd:1")
    .struct("x ~ x ~ x ~ x ~")
    .gain(sine.range(0.9,1.3).slow(64))
    .lpf(sine.range(100,500).slow(48)).o(3)

const sd = s("ace_sd")
    .struct("~ x ~ x ~ x ~ x")
    .gain(sine.range(0.5, .8).slow(64))
    .lpf(sine.range(2000, 4000).slow(48)).o(3)

const cb = s("dr550_cb")
    .struct("~ ~ x ~ ~ ~ x ~")
    .gain(sine.range(0.4,0.7).slow(48))
    .lpf(sine.range(1000,1500).slow(48)).o(3)
    .room(sine.range(0.1,0.35).slow(64))
    .size(0.3)

const horn =  note("c4 - - - - - - -")
    .s("saw").transpose(+14)
    .attack(1).release(4)
    .lpf(sine.range(1000,2000).slow(56))
    .phaser(12)
    .gain(1)
    .slow(2).o(4)

const hh =  s("hh*8")
    .gain(sine.range(0.15,0.35).slow(40))
    .hpf(sine.range(6000,9000).slow(60))
    .pan(sine.range(-0.4,0.4).slow(32))
    .every(16, fast(2))

const oh = s("oh")
    .struct("~ x ~ x ~ x ~ x")
    .gain(sine.range(0.2,0.45).slow(48))
    .room(sine.range(0.1,0.35).slow(64))
    .size(0.3)

const verse1 =
note("<0 1 2!2 3>".pick(["[e1 g1 <d1 b1> <b1 a1>]"]))
    .s("supersaw").transpose(0)
    .attack(0.01).release(0.25)
    .lpf(sine.range(200,4200).slow(96))
    .resonance(sine.range(0.6,0.95).slow(80))
    .gain(sine.range(0.25,0.6).slow(88))
    .slow(8).o(5)

const chorus =
note(["[<g1 c1> d1 <e1 g1> f1]"])
      .s("supersaw").transpose(0)
    .attack(0.01).release(0.25)
    .lpf(sine.range(200,4200).slow(96))
    .resonance(sine.range(0.6,0.95).slow(80))
    .gain(sine.range(0.25,0.4).slow(88))
  .layer(
    x => x.transpose(-12),
    x => x.transpose(12)  
  )
    .slow(8).o(5)

const verse2 =
note(["[b1!2 <e1!2 a1!2> d1!2 <a1!2 e1!2>]"])
    .s("supersaw").transpose(0)
    .attack(0.01).release(0.25)
    .lpf(sine.range(200,4200).slow(96))
    .resonance(sine.range(0.6,0.95).slow(80))
    .gain(sine.range(0.25,0.6).slow(88))
    .phaser(sine.range(2,8).slow(44))
    .slow(8).o(5)

$: s("noise")
    .attack(4).release(6)
    .lpf(sine.range(200,5000).slow(120))
    .gain(sine.range(0,0.18).slow(96))
    .room(1)
    .size(1)
    .slow(4)

$: arrange(
  [10, silence],
  [6, stack(bd)],
  [4, stack(bd,sd)],
  [4, stack(bd,sd,cb)],
  [2, silence],
  [2, horn],
  [4, silence],
  [16, stack(bd,sd,cb,verse1)],
  [8, stack(bd,sd,cb,chorus)],
  [2, stack(bd,sd,cb)],
  [2, stack(bd,sd)],
  [2, stack(bd)],
  [2, silence],
  [16, stack(bd,sd,cb,hh,verse2)],
  [16, stack(bd,sd,cb,hh,chorus)],
  [2, stack(bd,sd,cb,hh)],
  [2, stack(bd,sd,hh)],
  [2, stack(bd,hh)],
  [2, stack(bd,horn.transpose(-12))],
  [2, stack(bd,sd)],
  [2, stack(bd,sd,oh)],
  [2, stack(bd,sd,cb,oh)],
  [8, stack(bd,sd,cb,oh,chorus)],
  [4, stack(bd,sd,cb,oh,verse1)],
  [4, stack(bd,sd,cb,hh,verse2)],
  [2, stack(bd,sd,oh)],
  [2, silence],
)

all(x => x._scope() )

all(x => x._pianoroll({cycles:48,autorange:1,width: 1000,height: 500}))


// I heard you like polyrhythems.
// I also heard you like to like and sub. =)
