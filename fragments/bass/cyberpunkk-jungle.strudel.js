// Into Syberpunk jungle
samples('github:yaxu/clean-breaks')

const Mel2 = "<0@2 -2@2 -@2 3@2>"
const Mel = "<<-2 -5>@2 <0 -2>@2 -3@2 -4@2>"
const Bass = "<7@0.5 0@1.5 -2@2 -1@2 3@2>"

const Scale = "g:minor"

$amenBreak : s("amen/4").fit().slice(16,"4 5 6 7")//.room(.2)//.hpf(1000).compress(.25,.75)
$apacheBreak : s("apache/2").fit().hpf(200).room(.2)

subBass: n("<0>".add(Bass)).s("supersaw").scale(Scale).lpf(500).detune(0).transpose(-24)//.dist(1)// lpf 500 to 800 nd w add some dist

$pluck: n("<4 - - - - - - ->*8".add(Mel2)).s("tri").scale(Scale)
  .lpf(cosine.range(200,1500).slow(32)).transpose(12).attack(12).attack(0.2)
  .detune(0.2).room(1).release(4).fm(0.4).fmwave("white").penv(0).pattack(1)
  .lpenv(cosine.range(-5,6).slow(28)).delay(0.5).cutoff(sine.range(300,3000).slow(48))

$Kalimba: n("<4 7 0 2>*8".add(Mel2)).s("gm_kalimba").scale(Scale).rarely(jux(rev))
  .lpf(cosine.range(-5,6).slow(32)).cutoff(sine.range(400,3000).slow(48))


$ghostTrain: n("<4 - - 7 ->*8".add(Mel2)).s("sine").scale(Scale)
  .lpf(200).superimpose( x => x.detune(0.5))
  .detune(0.2).release(1).lpenv(cosine.range(-5,6).slow(28))
  .cutoff(sine.range(500,2000).slow(48))
  .fm(slider(0.4,0,1)).fmwave("brown")
  .fmi("4").fmenv("exp").fmh(slider(0.194,0,1)).gain(0.4)

