setcpm(80/4)

//@title "8Bit Nabi" Electro Beat @by el.jar
/////////////////////////////////////////////////////////
let rubs = "<g:major e:minor c:major d:major>"

let rbass = n(irand(7).rib(7,1).sub(7)
  .struct("[1 1]? 0 0 <1!3 0>? 0 [1 1]? 0 <1!3 0>"))
  .scale(rubs).s("<gm_slap_bass_2:3>, sine")
  .transpose("<<0 -12> -5 -12 -7>").lpf(2000)
  .every(4, x=>x.rev())
  .gain("<.8 0!2 .8>").o(7)

let rbeats = stack(
  s("bd:4").beat("0,6?,9.15,13?",16).o(1),
  s("sd:2").beat("3?,4,12,15?",16).o(8),
  s("hh:2!4, hh:3!8").rarely(ply("<2 4>"))
    ).lpf(2000).room(.2).gain("<.8!3 0>")
.every(4, x=>x.rev())

let rkeys = n("[0,2,5,7?,11?,13?]").scale(rubs)
  .delay(.3).room(.5).lpf(900).piano().gain("<0 1!3>").o(5)

let rstrum = stack(
  n("0").scale(rubs),
  n("2").scale(rubs).late(0.02),
  n("4").scale(rubs).late(0.04),
  n("5").scale(rubs).late(0.05),
  n("9?").scale(rubs).late(0.09),
  n("12?").scale(rubs).late(0.12)
  ).s("<gm_acoustic_guitar_nylon>")
.delay(.1).room(rand.range(.1,.9)).cut(1).jux(iter(4))
.gain("<.6!2 0>").degradeBy(sine.range(0,.4)).o(4)

let rblings = n(choose(2,4,6,9,11,13,14)
           .add("0 | 7 | 5")
           .seg(16)).scale(rubs)
.degradeBy(sine.range(.7, 1)).s("<gm_fx_rain gm_pad_new_age>")
.delay(.3).room(.6).size(12).jux(rev)
.postgain("<.6!3 0>").o(3)

let birds = note("g4? f4? b4? a4?").s("<gm_bird_tweet:1 gm_bird_tweet:2? gm_bird_tweet:5?>")
    .vibrato(sine.range(.5, 16)).gain("<.5 0!2>").delay(0.3)
  .transpose(choose(-7, -3, 0, 3, 7)).lpf(1500).jux(rev).o(2)

let crow = s("crow").fast(rand.range(.5,1.5)).room(.5).gain("<0!4 .2>").jux(rev).o(8)

let vinyl = stack(
  s("crackle").gain(.07),
  s("white").gain(.008).o(1)
  )

let looni = chord("<CM9!2 Am9 <Dm9 GM13>>")
  .voicing()

let lkeys = n("[2,5,7?]").set(looni).s("sawtooth")
  .every(4, x=>x.rev())
  .delay(.5).room(.5).lpf(3000).gain(sine.range(.2, .4)).o(7)

let lbass = n(irand(8)).struct("x x*2 <x -> x*3").rarely(ply(2))
  .set(looni).s("gm_synth_bass_2:1").gain(.4).room(.67).o(6)

let lbeats = stack(
  s("alesissr16_bd:4").beat("0,6,9.2,13?",16).o(3),
  s("alesissr16_rd").beat("4,12,15?",16).o(5),
  s("alesissr16_rim!8").delay("<0 1 2 1>").rarely(ply("<0 2 4>"))
  .gain(sine.range(.3, .6))).lpf("<1000 1300 1700 2000 1700 1300>").o(4)

let lmelody = n(choose(2,4,6,9,11,13,14)
  .add("0 | 7 | 13").seg(16)).set(looni)
  .degradeBy(sine.range(.6, .8)).s("gm_epiano1:2").delay("<0 .4 .8 .4>")
  .room(.4).size(8).jux(rev).postgain(.5).o(4)

let lmelody2 = n(choose(2,4,6,9,11,13,14)
  .add("7 | 13").seg(1)).set(looni)
  .s("gm_fx_echoes:67").jux(rev).postgain("<.1 .2 .3 .2>").o(3)

let lstrum = stack(
  // n("7").set(looni),
  // n("3").set(looni).late(.05),
  n("1 3 7").set(looni)//.late(.1)
  ).s("bytetype")
  .every(4, x=>x.rev())
  .delay(.1).room(.5).size(8).gain("<.3 .2>").o(2)

$: arrange(
   [4, stack(rbeats, rstrum, birds, crow)],
   [2, stack(rbeats, lstrum, birds, crow)],
   [8, stack(lkeys, lstrum)],
   [4, stack(lkeys, lstrum, rbeats)],
   [8, stack(rbass, rbeats, rkeys, rblings)],
   [4, stack(rbass, lbeats, rkeys, rblings)],
   [8, stack(lkeys, lbass, lbeats, lstrum)],
   [4, stack(lbass, lbeats, rkeys, lstrum, rblings)],
   [8, stack(rbass, rbeats, rkeys, rstrum, rblings)],
   [4, stack(lkeys, rbass, lbeats, lmelody, lmelody2, rstrum)],
   [8, stack(lkeys, lbass, lbeats, lmelody, lmelody2, lstrum, birds, crow)],
   [4, stack(rbeats, rstrum, lkeys, lmelody2, birds, crow)],
)
 
$: s("gm_breath_noise")
    .attack(2).release(4)
    .lpf(sine.range(300,3000).slow(16))
    .gain(sine*2)
    .room(0.8)
    .size(0.9).o(7)





