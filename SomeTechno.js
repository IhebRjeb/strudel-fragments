setcpm(140/4)

 
kick: s("bd*4").bank("RolandTR909")
  .lpf(5500).distort("1.2:.65").gain(.82).orbit(0)

_tick: s("hh*8").bank("RolandTR909").gain("[.07 .18]*4").hpf(2800).lpf(7600).pan(.57).orbit(1)

const chords = "<[d4,f4,a4,c5]!4 [bb3,d3,f4,a4]!4 [f4,a4,c5,e5]!4 [c4,e4,g4,d5]!4>"

_pad: note(chords).s("triangle").hpf(350).lpf(1800).attack(.2).decay(.4).sustain(.45).release(.7).gain(.13).room(.6).roomsize(5).orbit(6)

_bass: note("<[~ d2 ~ d2 ~ d2 ~ [d2 a1]]!3 [ ~ d2 ~ d2 ~ f2 ~ c2]>")
  .s("sawtooth")
  .hpf(35).lpf(360).lpq(2)
  .attack(.003).decay(.12).sustain(0).release(.04).orbit(0)

_rim: s("<[~ ~ rim ~ ~ rim ~ ~] [ ~ ~ rim ~ ~ ~ rim [~ rim]]>").bank("RolandTR909").hpf(650).gain(.16).pan(.3).delay(.18).delaysync(3/16).delayfeedback(.24).orbit(3)

const hook = `<
  [~ d4 ~ ~ a4 ~ c5 ~ ~ a4 ~ f4 ~ ~ e4 ~]
  [~ d4 ~ ~ a4 ~ c5 ~ ~ a4 ~ f4 ~ e4 ~ c4]
  [~ d4 ~ ~ a4 ~ d5 ~ ~ c5 ~ a4 ~ ~ f4 ~]
  [~ d4 ~ ~ f4 ~ a5 ~ ~ g5 ~ e4 ~ c4 ~ ~]
>`

_lead: note(hook).s("sawtooth").hpf(300).lpf(3000)//700>.lpf(2500) > .lpf(900) // 3000
  .lpq(3).lpenv(1.4).lpd(.1)
  .attack(.004).decay(.14).sustain(0).release(.08)
  .gain(.25).delay(.23).delaysync(3/16).delayfeedback(.3)
  .room(.18).roomsize(3).pan(.53).orbit(4)


clap: s("~ cp ~ cp").bank("RolandTR909")
  .hpf(500).lpf(6500).gain(.32)
  .room(.12).roomsize(2).orbit(2)

_openhat: s("[~ oh]*4").bank("RolandTR909")
  .hpf(4500).lpf(10500).clip(.65).gain(.19).pan(.62).orbit(1)

_shuffle: s("hh*16").bank("RolandTR909")
  .gain("[.035 .075 .055 .12]*4")
  .hpf(4200).lpf(9000).swingBy(.08,4).pan(.38).orbit(1)

_low_pulse: note("~ ~ ~ d2 ~ ~ ~ d2 ~ ~ ~ a1 ~ ~ ~ c2")
  .s("triangle").decay(.07).sustain(0).release(.025)
  .lpf(220).gain(.16).orbit(0)

_stab: note(chords).struct(" ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ ")
  .s("sawtooth").hpf(350).lpf(1500).lpenv(1.8).lpd(.105)
  .decay(.28).sustain(0).release(.12).gain(.105)
  .delay(.28).delaysync(3/16).delayfeedback(.38)
  .room(.35).roomsize(4).pan(.42).orbit(5)

_ride: s("[~ rd]*4").bank("RolandTR909")
  .hpf(5500).lpf(10000).gain(.105).pan(.7).orbit(1)


_acid: note("d3 ~ ~ d3 ~ ~ a3 ~ d3 ~ ~ f3 ~ e3 ~ c3 ")
  .s("sawtooth").hpf(250)
  .lpf(sine.slow(8).range(650,2100)).lpq(7).lpenv(2).lpd(.09)
  .decay(.09).sustain(0).release(.035).gain(.12)
  .delay(.17).delaysync(3/16).delayfeedback(.27).pan(.36).orbit(7)

_build: s("<[sd*4]!4 [sd*8]!3 [sd*16]>").bank("RolandTR909")
  .hpf(700).lpf(5500).gain(saw.slow(8).range(.04, .25))
  .room(.15).roomsize(2).orbit(2)

_lift: s("pink*16").hpf(saw.slow(8).range(900,6500)).lpf(8500)
  .attack(.025).decay(.09).sustain(0).release(.04)
  .gain(saw.slow(8).range(.005, .08)).pan(.5).orbit(9)

_crash: s("<cr ~!15>").bank("RolandTR909")
  .hpf(1800).lpf(8000).gain(.18).orbit(1)

_amswer: note("<~ ~ [~ ~ d5 ~ ~ c5 ~ a4] [~ ~ f5 ~ ~ e5 ~ c5]>")
  .s("triangle").hpf(500).lpf(3800)
  .decay(.16).sustain(0).release(.15).gain(.17)
  .delay(.32).delaysync(3/16).delayfeedback(.33)
  .room(.3).roomsize(4).pan(.65).orbit(8)

turnaround: s("<~!15 [~ ~ ~ ~ ~ ~ sd [sd sd]]>")
  .bank("RolandTR909").hpf(800).lpf(5000).gain(.22).orbit(2)

