// @title // Jazz Blues in F @by el.jar
//////////////////////////////////////////////////////////
let msg1 = "Helllloooo be relaxed"
let msg2 = "or Be More Relaxed"
let msg3 = "Just Relax !"
//////////////////////////////////////////////////////////
setcpm(130/4)

// Follow the Chords Below
let chords = chord(`<
    F7  Bb7  F7     [Cm7 F7]
    Bb7 Bo   F7     [Am7 D7]
    Gm7 C7  [F7 D7] [Gm7 C7]    >`)

$: n("0 - 1 -").set(chords).mode("root:f2")
  .voicing().s("gm_electric_guitar_jazz")

let chords2 = chord(`<
    F7  Bb7  F7     [Cm7 F7]
    Bb7 Bo   F7     [Am7 D7]
    Gm7 C7  [F7 D7] [Gm7 C7]    >`)

$: stack(stack(
    // Drums
    s("bd:[1 3]").struct("x <~ x> x x").gain(".4 .1 .2 .1").room("<.1 .3>").lpf(1500),
    s("~ [rim, sd:<2 3>]").room("<0 .2>"),
    n("[0 <~ 1 3>]*<2!3 3>").s("sh:[3 2]").attack(.08).lpf(4000),
    s("rd:<<1? 3>!3 2?>*2").struct("~ [~ x] ~ x*2").mask("<1 0 [1 0] 0>/4").lpf(5000).gain(.2)
  ).bank('yamaharm50').orbit(1).pan(sine.range(.3,.7)).early(.5).gain(.7)
 
  , // Piano
  chords.offset(-1).voicing().s("gm_epiano1:6")
  .phaser("<2 3>").room(.5).orbit(1).gain(.7).dec("<1 2>")
   
  , // Bass
   chords.n("<0 <1 -1>>*<1!3 2>")
  .chord("F5").voicing().s("gm_electric_guitar_muted").segment(2)
  .lastOf(4, x=>x.rev()).orbit(2).jux(rev)
   .mask("<1 [1 0] 0 1>/16")
       
  , // Melody
  chords2.n(run("<6 8 12>"))
  .chord("F5").voicing().s("gm_electric_guitar_jazz:9")
  .segment("<2 3 4>".slow(3)).clip(rand.range(.4,.8)).orbit(2).transpose("<-12 0>")
  .room(.5).delay(.25).late(sine.range(0,.02)).decay("<.2 .4 1>")
  .rarely(ply("2")).rarely(x=>x.speed("0.5")).chunk(4, slow(2)).gain(perlin.range(.8, 1.5))
  .mask("<1 [0 1] 1 [0 1]>/8").jux(rev)
)
.late("[0 .01]*4").late("[0 .01]*2").size(4)

vinyl:stack(
  s("crackle").gain(.3),
  s("white").gain(.03)
  ).pan(sine.slow(2))