// Into Refus du Sol world

const Melody = "<-4@2 -2@2 0@2 -5@2>"
const Scale = "A:minor"

$squareLead : n("<0 - - - - - - ->*8".add(Melody)).s("square").scale(Scale).lpf(400).often(seg("16|24|32|12|16"))
  .lpenv(sine.range(-4,4).slow(16)).room(.5).delay(.5).gain(0.7)


_$squareLead : n("<0 [- 0] 7 [14 15]>*8".add(Melody)).s("square").scale(Scale)//.lpf(500).often(seg("16|24|32|12|16"))
  .lpenv(sine.range(-4,4).slow(16)).room(1).delay(.5).gain(0.7)


_$squareBass : n("<0 [- 7] [- 8] 0 - - 0 <- [0 7]>>*8".add(Melody)).s("square saw").scale(Scale).lpf(400).often(seg("16|24|32|12|16"))
.lpenv(cosine.range(0,5).slow(16)).transpose(-24).distort(.6).gain(1.2)

_$chords : n("[0,4,9]".add(Melody)).s("supersaw").scale(Scale).lpf(500)
  .lpenv(sine.range(-4,4).slow(28)).transpose(-12).room(1).release(2).attack(0.1).gain(0.5)

_$chords : n("[0,4,9]".add(Melody)).s("supersaw").scale(Scale).lpf(500)
  .lpenv(sine.range(-4,4).slow(28)).transpose(0).room(1).release(2).attack(0.1).gain(0.5)


_drums: stack(
  // s("bd!4"),
  // s("hh:3*16").cut(1),
  // s("[[hh] oh:2]*4").cut(1),
  s("[- clap]*2"),
  s("[- sd:6]*2").hpf(600).room(0.5)
).bank("RolandTR909")