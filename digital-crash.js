setCps(127/60/4)
samples('github:mmmgarlic/randumsample')

 

S$: s("glass3").room(1.2).lpf("<400 500 800 1400 1400>")
S$: s("[kick2_taxi - ]").lpf(1000)
// hush()
S$: n("0 .. 7").s("sawtooth").transpose("<-12 0 -2 5 43>".slow(1))
$: s("whirr*4").lpf(500)
$: s("casiosk1_hh").beat("< [2,6,8,12,14] [1 4 6 8 11 15]> ",16)
$: s("r88_hh*4")
$: s("sbd*4").lpf(400)//.mask("<[1 1 0 0] 0 [0 1 0] 1 0 >")
$: s("snareaccent_blameitonu").struct(" - - - x")
$: s("sfx_femmebot")

 

$: s("vox_vroom").lpf("<800@6 4000@2>").distort("<0 1.2 .3 .4:.5>").lpa("<.5 .25 .1 .01>/4").lpenv(4).postgain(".1")
S$: s("lt*4").room(.6).lpf(slider(5000,100,5000))