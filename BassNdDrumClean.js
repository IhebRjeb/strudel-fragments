setcpm(174/4)

_atos: note("[f3,c4]").s("sawtooth").lpf(700).gain(.18)
  .attack(2).release(3).room(.9).roomsize(8)

_hats: s("[~ hh]*4").bank("RolandTR909").hpf(6000).gain(.18).pan(.55)

_snare: s("[~ sd]*2").bank("RolandTR909").hpf(180).room(.2).roomsize(2).gain(.8)

samples('github:tidalcycles/dirt-samples')

_amen: s("breaks165:0").loopAt(1).hpf(600).gain(.35)

_kick: s("<[bd ~@9 bd ~@5]!3 [bd ~@9 bd ~@4 bd]>").bank("RolandTR909").lpf(4000)

_sub: note("<f1 f1 db1 eb1>").struct("x ~@9 x ~@5")
  .s("sine").decay(.35).sustain(.3).release(.12).lpf(120).gain(.9)

_reese: note("<f1 f1 db1 eb1>").add(note("<12@14 24@2>"))
  .s("supersaw").unison(3).detune(.35).spread(.3)
  .hpf(90).lpf(sine.range(300,1400).slow(16)).lpq(4)
  .distort("1.5:.3").gain(.25)


_crash: s("cr").bank("RolandTR909").hpf(400).gain(.35)

const MOTIF = `<
  [f4 ~@2 ab4 ~@2 c5 ~@3 ab4 ~@5]
  [f4 ~@2 ab4 ~@2 eb5 ~@3 c5 ~@5]
  [f4 ~@2 ab4 ~@2 c5 ~@3 ab4 ~@5]
  [db5 ~@2 c5 ~@2 ab4 ~@3 g4 ~@5]
  >`

_motif: note(MOTIF)
  .s("sawtooth").hpf(300).lpf(3200)
  .decay(.14).sustain(0).gain(.35)
  .delay(.3).delaysync(3/16).delayfeedback(.35)
  // .struct("x - - x - - x - x")

_piano: note(MOTIF).s("piano").hpf(180).lpf(3000).gain(.18)

_motif_slow: note(MOTIF).slow(2).s("supersaw")
  .unison(5).detune(.2).spread(.8)
  .lpf(1000).attack(.05).decay(.6).sustain(.5).release(1.5)
.room(.8).roomsize(7).gain(.25)

_chords: note("<[f3,ab3,c4] [f3,ab3,c4] [db3,f3,ab3] [eb3,g3,bb3]>")
  .s("sawtooth").lpf(900).attack(.8).release(2)
  .room(.9).roomsize(8).gain(.16)

_seq1: n("[0 3 5 17 9 10 22 14 16 27 7 19 13 21 29 26]").s("amencutup").hpf(600).gain(.2)

_fill: s("[~@10 sd ~@2 sd sd ~]").bank("RolandTR909")
  .hpf(250).room(.2).gain(".45 .55 .65").mask("<0!7 1>")

_motif_far: note(MOTIF)
  .s("sawtooth").hpf(300).lpf(700)
  .decay(.12).sustain(0).gain(.25)
  .room(.9).roomsize(8)

_ghost: s("[~@3 sd:3 ~@7 sd:3 ~@4]").bank("RolandTR909")
  .hpf(400).gain(.22).gain(.45)

_ride: s("rd*4").bank("RolandTR909").hpf(3000).gain(.10)
  .pan(.4)