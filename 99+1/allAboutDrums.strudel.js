// in the live Coding All Is Permited
setcpm(140/4)

// ---------- visuals ----------
all(x => x.pianoroll({ labels: 0, cycles: 8, playhead: 0.5 }))

// ---------- switches ----------
let RRISER = 1
let DRUMS  = 1
let SSAW   = 1
let MMEL   = 1
let DDUCK  = 1

let INTRO_VOL = slider(0.5, 0, 0.5)
let cscale = "c:minor"

// ---------- song structure ----------
// intro 8 | build 8 | drop 16 | breakdown 8 | drop 16 | outro 8
let sec = (a,b,c,d,e,f) =>
  arrange([8,a],[8,b],[16,c],[8,d],[16,e],[8,f])

let mIntro     = sec("1","0","0","0","0","0")
let mBuild     = sec("0","1","0","0","0","0")
let mDrop      = sec("0","0","1","0","1","0")
let mRhythm    = sec("0","1","1","0","1","1")   // build + drops + outro
let mDropOut   = sec("0","0","1","0","1","1")   // drops + outro
let mMelody    = sec("0","0","1","1","1","0")   // drops + breakdown
let mBreakOut  = sec("0","0","0","1","0","1")   // breakdown + outro

// ---------- patterns ----------
let dstruct = arrange(
  [3, "<x ~ ~ x>*4 <~ ~ x ~>*2"],
  [3, "<x ~ ~ x>*2 <~ ~ x ~>*1"]
)

let melody_1_arr = arrange(
  [2, "<1 2 3 1>*8"],
  [4, "<1 4 <3>*<1 2> -15>*8"]
)

let melody_2_arr = arrange(
  [2, "<4 2 3 1>*8"],
  [4, "<6 4 2 1>*8"]
)

let melody_saw = arrange(
  [4, "<1 ~ ~ ~>*16"],
  [4, "<1 ~ 2 ~>*16"],
  [4, "<1 ~ ~ <2 5 7>>*16"]
)

register('snd',  (patt) => { return patt.s("sine").scale(cscale).room(.2) })
register('snd2', (patt) => { return patt.s("sawtooth").scale(cscale) })

// ---------- drum sounds ----------
let kick   = note("c1").s("sine").penv(36).pdecay(.07).decay(.28).sustain(0).gain(.9)
let hihat  = s("white").lpf(8000).hpf(3000).decay(.03).sustain(0).gain(.5)
let snare  = stack(
  s("sine").freq(200).decay(.05).sustain(0).gain(.5),
  s("white").lpf(5000).hpf(200).decay(.08).sustain(0).gain(.7)
)
let shaker = s("white").bpf(5000).bpq(10).attack(.002).decay(.02).sustain(0).gain(.3)

// ---------- intro / riser ----------
$: n("1").s("white").gain(INTRO_VOL).room(1).tremolo(4)
  .mask(mIntro).color("white")

if(RRISER) {
  $: n("<1 ~ ~>*<8 16 32 64>").s("white").gain(slider(0.0648,0,0.3))
    .delay(1).room(1).tremolo(4)
    .mask(mBuild).color("gray")
}

// ---------- drums ----------
if(DRUMS) {
  // kick sits on orbit 2 = sidechain source
  $: kick.struct("x*4").orbit(2).mask(mRhythm).color("red")

  $: snare.struct("~ x ~ x").mask(mDropOut).color("orange")

  $: hihat.struct("~ x ~ x ~ x ~ x").mask(mRhythm).color("yellow")

  $: shaker.struct("x*16").gain(.25).mask(mDrop).color("#ffd1dc")

  $: hihat.struct(dstruct).hpf(6000).gain(.3).mask(mDrop).color("#ffb347")
}

// ---------- saw bass ----------
if(SSAW) {
  $: n(melody_saw).add(n(-14)).snd2()
    .lpf(sine.range(300,1800).slow(8)).lpq(6)
    .gain(.5).orbit(3)
    .duckorbit(DDUCK ? 2 : 0).duckattack(.15).duckdepth(.85)
    .mask(mRhythm).color("magenta")
}

// ---------- melodies ----------
if(MMEL) {
  $: n(melody_1_arr).snd()
    .gain(.4).delay(.3).delaytime(.1875).delayfeedback(.4)
    .orbit(4).duckorbit(DDUCK ? 2 : 0).duckattack(.2).duckdepth(.6)
    .mask(mMelody).color("cyan")

  $: n(melody_2_arr).add(n(7)).snd2()
    .lpf(1500).gain(.25).room(.4).pan(sine.slow(4))
    .orbit(5).mask(mDrop).color("lime")

  // breakdown pad
  $: n("<[0,2,4] [-2,1,3]>").add(n(7)).snd2()
    .attack(.5).release(1).lpf(900).gain(.3).room(.8)
    .slow(2).mask(mBreakOut).color("#9b8cff")
}

Le ven. 11 déc. 2026 à 09:04, Iheb Rjeb <iheb.rjeb@etudiant-fst.utm.tn> a écrit :
// in the live Coding All Is Permited

setcpm(140/4)

let RRISER = 1
let DRUMS = 0
let SSAW = 0
let MMEL = 0
let DDUCK =0

let INTRO_VOL = slider(0,05)

$: n("1").s("white").gain(slider(0,0,0.3)).room(1).tremolo(4)

if(RRISER) {
  $: n("<1 ~ ~>*<8 16 32 64>").s("white").gain(slider(0,0,0.3)).delay(1).room(1).tremolo(4)
}

let cscale = "c:minor"
let dstruct = arrange(
  [3, "<x ~ ~ x>*4 <~ ~ x ~>*2"],
  [3, "<x ~ ~ x>*2 <~ ~ x ~>*1"]
)

let melody_1_arr = arrange(
  [2, "<1 2 3 1>*8"],
  [4, "<1 4 <3>*<1 2> -15>*8"]
)


let melody_2_arr = arrange(
  [2, "<4 2 3 1>*8"],
  [4, "<6 4 2 1>*8"]
)

let melody_saw = arrange(
  [4, "<1 ~ ~ ~>*16"],
  [4, "<1 ~ 2 ~>*16"],
  [4, "<1 ~ ~ <2 5 7>>*16"]
)

register('snd', (patt) => { return patt.s("sine").scale(cscale).room(.2)})

register('snd2', (patt) => {return patt.s("sawtooth").scale(cscale)})

let kick = s("sine").freq(saw.range(120,35)).decay(.25).sustain(0).gain(.9)

let hihat = s("white").lpf(8000).hpf(3000).decay(.03).gain(.5)

let snare = stack(
  s("sine").freq(200).decay(.05).gain(.5),
  s("white").lpf(5000).hpf(200).decay(.08).gain(.7)
)

let shaker = s("white").bpf(5000).bpq(10).attack(.002).decay(.02).gain(.3)