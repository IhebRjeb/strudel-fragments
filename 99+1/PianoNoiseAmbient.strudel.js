// "Piano Noise Ambient" @by El.jar

setcpm(108/4)

const key = "C minor" ;

$: "<4 ~ <11 [13 11]> ~ 0 ~ [2 4] 8 ~ [6 4] ~ 2 0!3 ~!5>*2"
    .layer(x => x.add("0,2,7,20"))
    .scale(key).note()
    .attack("<0. .1 .5 .2 0.5 .3>")
    .sound("piano")
    .s("piano, metal:2,kalimba")
    .lpf(500)
    .fm(0.4).fmh(0.5)
    .room(0.4)
    .pan(0.5)

$: n("<0 ,4 ,7 ,9>").color("white").vib(.25).delay(0.2)
    .bpd(.4).pan(brand)
    .bpr("<.5 .25 .1 0>/4")
    .bps("<0.2 .5 .4 0.9>")

$: s("bytebeat:5, <sbd:1 ~>").bbexpr('t*(t>>3^t>>80)').beat("0,6,7",8)
.delay(0.03).gain(0.2).room(.2).roomsize(4)

$: slowcat("e5","b4",["d5","c5"]).s(choose("sine","triangle","square","bd:5"))
   .channels("3:4").chop(4).room(.4).roomsize(4)

$: s("yamahatg33_sd").lpf(3500).hpf(180).lpa(.5)
.lpenv("<4 2 1 0 -1 -2 -4>/4").postgain(.8).sometimesBy(.2, x => x.ply(2))

all(x => x.spectrum().lpf(slider(10000,200,10000)))