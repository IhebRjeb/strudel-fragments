$: n("<0 <- 7>>*4").scale("c:minor").s("saw").transpose(-24)
  .lpf(600).lpenv(sine.range(-3,6).slow(12)).adsr(".1:.1:.5:.2")
  .warp(slider(0.305,0,1)).warpmode("brownian").orbit(2).wt(slider(0.2,0,1))
  .fm(slider(17.12,0,32)).fmwave("sine").dist(.5)._scope()

$: n("<0>*4").scale("c:minor").s("saw").transpose(-24)
  .lpf(600).lpenv(sine.range(-3,-5).slow(12)).adsr(".1:.1:.5:.2")
  .warp(slider(0.37,0,1)).warpmode("warmwhole").room(1).orbit(2)
  .fm(slider(7.072,0,32)).fmwave("sine").dist(.5)._scope()

$shutter: s("bd!3").gain(0).duckorbit(2)

$: stack(
  s("bd:2").beat("0,3,6",16),
  s("[- sd:4]").room(.6),
  s("[- cp:3]").room(1),
  s("hh!4")
).bank("RolandTR909")//.speed(2).lpf(1200)