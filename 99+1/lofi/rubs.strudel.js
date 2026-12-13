setcpm(67/5)
//@title Rubs @by El.jar
////////////........................///////////////
let memo1 = "Lofi Chill featuring Art of Rubs"
let memo2 = "Like and Sub helps a lot"
let memo3 = "Thank you for watching!"
////////////........................///////////////
let chords =
  "<g:major <f#:major f#2:major> b:minor <a2:minor d:major>>"

Sbass: n(irand(7).rib(7,1).sub(7)
  .struct("[1 1]? 0 0 <1!3 0>? 0 [1 1]? 0 <1!3 0>"))
  .scale(chords).s("<gm_slap_bass_2:3>, sine")
  .transpose("<<0 -12> -5 -12 -7>").lpf(2000)
  .gain("<.8 0!2 .8>")

Sbeats: stack(
  s("bd:4").beat("0,6?,9.15,13?",16),
  s("sd:2").beat("3?,4,12,15?",16),
  s("hh:2!4, hh:3!8").rarely(ply("<2 4>"))
    ).lpf(2000).room(.2).gain("<.8!3 0>")

Skeys: n("[0,2,5,7?,11?,13?]").scale(chords)
  .delay(.3).room(.5).lpf(900).piano().gain("<0 1!3>")

Sstrum: stack(
  n("0").scale(chords),
  n("2").scale(chords).late(0.02),
  n("4").scale(chords).late(0.04),
  n("5").scale(chords).late(0.05),
  n("9?").scale(chords).late(0.09),
  n("12?").scale(chords).late(0.12)
  ).s("<gm_acoustic_guitar_nylon>")
.delay(.1).room(rand.range(.1,.9)).cut(1).jux(iter(4))
.gain("<.6!2 0>").degradeBy(sine.range(0,.4))

Stwinkles: n(choose(2,4,6,9,11,13,14)
           .add("0 | 7 | 5")
           .seg(16)).scale(chords)
.degradeBy(sine.range(.7, 1)).s("<gm_fx_rain gm_pad_new_age>")
.delay(.3).room(.6).size(12).jux(rev)
.postgain("<.6!3 0>")

Swhistle: note("g4? f4? b4? a4?").s("<gm_bird_tweet:1 gm_bird_tweet:2? gm_bird_tweet:5?>")
    .vibrato(sine.range(.5, 16)).gain("<.5 0!2>").delay(0.3)
  .transpose(choose(-7, -3, 0, 3, 7)).lpf(1500).jux(rev)

Scrow: s("crow").fast(rand.range(.5,1.5)).room(.5).gain("<0!4 .2>").jux(rev)
