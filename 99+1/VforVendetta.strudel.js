// "V for Vendetta" @by El.jar

setcpm(75/4)

// Instruments
const drone = _ => note("a#1,f1,a#2,f2").sound("gm_pad_new_age")
                    .attack(3).release(3)
                    .distort("5:0.01").lpf(500).room(5)

const cello = x => note(x).sound("gm_cello")
                    .attack(1).release(2)
                    .tremoloshape("tri").tremolodepth(0.5)

const attackcello = x => note(x).sound("gm_cello")
                        .tremoloshape("saw").tremolodepth(1)

const string_ensemble = x => note(x).sound("gm_string_ensemble_1")
                            .attack(1).release(2)
                            .tremoloshape("tri").tremolodepth(0.7)

const oboe = x => note(x).sound("gm_oboe")
                  .tremoloshape("tri").tremolodepth(0.5)

const piano = x => note(x).sound("piano").room(2)
                    .tremolosync(0.5).tremoloshape("tri").tremolodepth(0.5)

const folkharp = x => note(x).sound("folkharp").lpf(3000).room(1)

// Score
// 1-8

$: stack(
  drone()                                                  .gain(0.5),
  cello("<g#2 g2 a#1 g#2 g2 g#4 f4 g#4>").tremolosync(0.5) .gain(0.5),
  attackcello("<-!7 [[f2 g#2]!4]>").tremolosync(8)         .gain(0.6),
  string_ensemble("<-!7 c5>").tremolosync(0.25)            .gain(0.35)
).mask("<1!8 0!100>")

// 9-20
$: stack(
  piano("<[f3 c4!2 f3]*4 [g3 b3!2 g3]*4 [c#4 f4!2 c#4]*4 [a#4 g#5!2 a#4]*4>")  .gain(0.4),
  string_ensemble("c5, g#4").tremolosync(0.25)                                 .gain(0.5),
  attackcello("[f2!4]").tremolosync(8)                                         .gain(0.8),
).mask("<0!8 1!12 0!100>")

// 13-20
$: stack(
  folkharp("<[f3 c4!2 f3]*4 [g3 b3!2 g3]*4 [c#4 f4!2 c#4]*4 [a#4 g#5!2 a#4]*4>")                .gain("<0.4!3 0.2>"),
  cello("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)  .gain(0.4),
  oboe("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)   .gain(0.3)
).mask("<0!12 1!8 0!100>")

// 21-24
$: stack(
  piano("<[c5 d#5!2 -]*4 [c5 f5!2 -]*4 [c5 g5!2 -]*4 [c5 g#5!2 c5]*4 >")                        .gain(0.6),
  string_ensemble("c5, g#4,c6").tremolosync(0.5)                                                .gain(0.5),
  cello("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)  .gain(0.6),
  oboe("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)   .gain(0.2),
  attackcello("[f2!4]").tremolosync(4)                                                          .gain(0.8)
).mask("<0!20 1!4 0!100>")

// 25-28
$: stack(
  piano("<[c4 d#4!2 c4]*4 [c4 f4!2 c4]*4 [c4 g4!2 c4]*4 [c4 g#4!2 c4]*4 >")                     .gain(0.5),
  folkharp("<[c4 d#4!2 c4]*4 [c4 f4!2 c4]*4 [c4 g4!2 c4]*4 [c4 g#4!2 c4]*4 >")                  .gain(0.5),
  string_ensemble("c5, g5, g6").tremolosync(0.5)                                                .gain(0.4),
  cello("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)  .gain(0.8),
  attackcello("[f2!4]").tremolosync(4)                                                          .gain(0.8)
).mask("<0!24 1!4 0!100>")

//29-32
$: stack(
  piano("<[c4 d#4!2 c4]*4 [c4 f4!2 c4]*4 [c4 g4!2 c4]*4 [c4 g#4!2 c4]*4 >")                                              .gain(0.4),
  folkharp("<[c4 d#4!2 c4]*4 [c4 f4!2 c4]*4 [c4 g4!2 c4]*4 [c4 g#4!2 c4]*4 >")                                           .gain(0.4),
  string_ensemble("[f4, g#4, c5, c6] [f4, g4, b4, d5, d6] [c#5, f5, g#5, c#6] [d5, f5, g#5, a#5, a#6]").tremolosync(0.5) .gain(0.4),
  cello("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)                           .gain(0.4),
  attackcello("[f2!4]").tremolosync(4)                                                                                   .gain(1)
).mask("<0!28 1!4 0!100>")

// 33-36
$: stack(
  piano("<[c4 d#4!2 c4]*4 [c4 f4!2 c4]*4 [c4 g4!2 c4]*4 [c4 g#4!2 c4]*4 >")                                              .gain(0.3),
  folkharp("<[c4 d#4!2 c4]*4 [c4 f4!2 c4]*4 [c4 g4!2 c4]*4 [c4 g#4!2 c4]*4 >")                                           .gain(0.3),
  string_ensemble("[f3, g#3, c5] [f3, g3, b3, d5] [c#4, f4, g#4, c#5] [d4, f4, g#4, a#4, a#5]").tremolosync(0.5)         .gain(0.4),
  cello("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)                           .gain(0.4),
  oboe("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4] [d4, f4, g#4, a#4]>").tremolosync(0.5)                            .gain(0.3),
  attackcello("[f2!4]").tremolosync(4)                                                                                   .gain(1)
).mask("<0!32 1!4 0!100>")


// 37-40
$: stack(
  piano("<c4 d#5>").fast("<8!36 8 8 6 4>").lpf("<20000!36 2500 1500 1000 500>")                       .gain(0.3),
  cello("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, f4, g#4]!2>").tremolosync(0.5)                         .gain(0.3),
  oboe("<[f3, g#3, c4] [f3, g3, b3, d4] [c#4, g4, f4]!2>").tremolosync(0.5)                           .gain(0.1),
  ).mask("<0!36 1!4 0!100>")

_$: stack(
  // attackcello("[f2!4]").tremolosync(4)                                                                                   .gain(1),
  // s("sbd*4, sd").lpf(2000).lpenv("<4 2 1 0 -1 -2 -4>/4").fast(1),
  // s("hh*8").hpf(180).lpf(6000),
  // s("cr"),
  // n("0 .. 7").s("gm_alto_sax").lpf(3000).fast(1),
  n("4|0 .. 7").s("sawtooth").lpf(2000).fast(2),
  // s("sbd").struct("x(5,8)"),
  // s("sd").struct("x(3,8)").lpf(3500)  
)

all(x => x.pianoroll().lpf(slider(200,200,10000))
   )