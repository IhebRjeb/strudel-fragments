// Hi am ambieding the atmosphere

setcpm(120/4)

samples('github:tidalcycles/dirt-samples/master')

$drone:
  s("tri"). //triangle wave synth
    seg(16). //sampled 16 times per cycle
      fm(sine.range(1,8).slow(4)). // FM LFO
      fmh(slider(6.464,0,8)). // Timbre
      fmwave("<sine square sawtooth crackle>/4").
      adsr("0.2:0.1:0.5:1"). //envelope the samples overlap
      room("1:5"). //Reverb
      pan(perlin.slow(4)). // moving pan
      postgain(.45). // make it quiter
      lpf(slider(1119.7,100,10000)).
      _scope()
$: note("[-7 -5 0 2 3 -5 -7 2 0 -5 3 2]")
  .add(note("b5"))
  .mask("[0 1 1] [0 1 0] [0 0 1] [1 1 0]")
  .s("piano")
  .slow(2)

$:s("<crow - >").speed(.5).hpf(180).lpf(3000).room(.25).roomsize(4).postgain(.4).sometimesBy(.1, x => x.ply(2))

$: note("<bb Bb f# c3 A4 Eb2 c#5>/2").s("piano")

$drum: s("sbd").lpf(5000).postgain(.75)

_$snare: s("<t3_sd(5,16)>").hpf(180).lpf(3500).postgain(.7)

_$clap: s("<cp>/4")

$hithat:s("compurhythm78_hh*8").postgain(.6).lpf(4000).lpenv("<.25 .7 1.2 5>/4")


_$cheap: s("<baa:1 baa:4>/8").loopAt(1.5).lpf(1500).room(.25).postgain(.75)

_$birds: s("<birds:2 - birds:3 >/4").room(.25).postgain(.75)