await initHydra({feedStrudel:32})   // s0 = Strudel's scope/pianoroll drawing
s1.initImage('https://files.idyllic.app/files/static/3152233')

src(s1)
  .brightness(-0.15)                                  // dim the photo a bit so the code stays readable
  .modulateScale(osc(3, 0.05), () => H.fft[0] * 0.4)  // subtle pulse with the music
  .layer(src(s0).luma(0.1))                           // Strudel visuals over the photo
  .out()

samples('github:eddyflux/crate')
setcps(.75)
let chords = chord("<Gm7 C7 Am7 D7>/4").dict('ireal')

stack(
  stack(
    // DRUMS
    s("bd").struct("<[x*<1 2> [~@3 x]] x>").sometimesBy(.5, ply("2")),
    s("~ [rim, sd:<2 3>]").room("<.5 1>"),
    n("[0 <1 3>]*<2!3 4>").s("hh").sometimesBy(.5, ply("2")),
    s("rd:<1!3 2>*2").mask("<0 1 0 1>/16").gain(.8)
  ).bank('crate')
  .mask("<[0 1] 1 1 1>/16".early(.5))

  , // CHORDS
  chords.offset(-1).voicing().s("gm_epiano1:2")
  .phaser(6).room(1).gain(.7)

  , // MELODY
  n("<0!3 1*8>").set(chords).mode("root:g2")
  .voicing().s("gm_acoustic_bass").gain(.6).pan(sine.slow(2))

  , // BEEPS
  chords.n("[0 <4 3 <2 5>>*2](<3 5>,8)")
  .anchor("D5").voicing()
  .segment(4).clip(rand.range(.4,.8))
  .room(.75).shape(.3).delay(.25)
  .fm(sine.range(3,8).slow(8))
  .lpf(sine.range(500,1000).slow(8)).lpq(10)
  .rarely(ply("2")).chunk(4, fast(2))
  .gain(.5)
)
.pianoroll({labels:1})   // draws on the background canvas, which Hydra picks up as s0