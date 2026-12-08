// fjpolo
// 
// https://www.youtube.com/watch?v=9F9rgVAfxaE
// https://www.youtube.com/watch?v=U-HIsLURynU


//
// Samples
//
samples('github:fjpolo/fjpolo-Strudel')
samples('github:algorave-dave/samples')
samples('github:tidalcycles/dirt-samples')
samples('github:switchangel/breaks')
samples('github:switchangel/pad')

//
// Degrade (~Enable)
//
const kick01_en = slider(0, 0, 1, 1)
const kick02_en = slider(0, 0, 1, 1)
const kickFat_en = slider(0, 0, 1, 1)
const rumble_en = slider(0, 0, 1, 1)
const synth01_en = slider(0,0,1,1)

//
// Sliders
//

// DRUM MACHINE
const DRUM_MACHINE_IX = slider(5,0,9,1)
// KICK-BASS BEAT
const KICK_BASS_BEAT_IX = slider(4, 0, 5, 1)
// SYNTH01 MELODY
const SYNTH01_MELODY_IX = slider(2, 0, 5, 1)


// 
// KICK-BASS structures
//
const drum_machine_structure = [
 "rolandtr909",
 "emusp12",
 "simmonssds5",
 "linndrum",
 "rolandtr808",
 "sequentialcircuitstom",
 "oberheimdmx",
 "alesissr16",
 "rolandtr606",
 "xdrumlm8953"
]
const kick_structures = [
  "[x ~ ~ ~]",
  "<[[x!2] [~ x] x x] [[x!2] [~ x] x ~]>",
  "[x!4]",
  "<[x!4] [x!3 [x!2]]>",
  "<[x!4] [x!3 [x [x!2]]]>",
  "[x!2]!4"
]

//
// Set tempo
//
setCps(170/60/4)

//
// Set key
//
let bg_key = "e:phrygian"


/*************************************************************************/


//
// Kicks
//
KICK01:
s("bd")
  .bank(pick(drum_machine_structure, DRUM_MACHINE_IX))
  .struct(pick(kick_structures, KICK_BASS_BEAT_IX))
  .decay(0.1)      // Short, punchy tail
  .shape(.9)       // Trash Stage 1: Waveshaping
  .distort(3.5)    // Trash Stage 2: Saturation/Clipping
  .hpf(200)        // Clean up sub-muddiness
  .lpf(500)        // Muffle it like a barrel
  .gain(1)
.degradeBy(kick01_en)

KICK02:
s("bd")
  .bank(pick(drum_machine_structure, DRUM_MACHINE_IX))
  .struct(pick(kick_structures, KICK_BASS_BEAT_IX))
  .decay(0.15)      // Slightly longer than KICK01 for "thump"
  .shape(.6)        // Trash Stage 1: Subtle saturation
  .distort(1.8)     // Trash Stage 2: Crunch without losing the low-mid note
  .hpf(150)         // Keep it above the sub rumble
  .lpf(300)         // Cut the highs so it doesn't fight KICK01
  .gain(1.1)        // Push the volume to glue the layers
.degradeBy(kick02_en)

KICKFAT:
s("bd")
  .struct(pick(kick_structures, KICK_BASS_BEAT_IX))
  .decay(0.12)
  .hpf(80)  // Let the Rumble handle the stuff below 80
  .lpf(150) // Sit right above the rumble
  .gain(2.0)
.degradeBy(kickFat_en)

//
//Rumble
//
RUMBLE:
s("bd")
  .bank(pick(drum_machine_structure, DRUM_MACHINE_IX))
  .struct(pick(kick_structures, KICK_BASS_BEAT_IX))
  .distort(".5:0.8:3")
  .gain(0.4)
  .delay(2)
  .room(5)
  .hpf(150)
  .lpf(200)
.degradeBy(rumble_en)

/*************************************************************************/

//
// SYNTH STRUCTURES
// 0 = E, 1 = F (The Tension Note), 4 = B (The 5th), 5 = C
//
const synth01_structures = [
  "[[1 2] ~ 2@2 [~ 1]]",         // 0: Your Original (The Gallop)
  "[1 1 2 2]",                   // 1: Your Original (The March)
  "[1 0 [~ 1] [0 1]]",           // 2: The "Dark Crawler" (Focuses on E-F clash)
  "[1@3 [4 5] 1@2 [~ 1]]",       // 3: The "Power Stab" (Hits the 5th for energy)
  "[~ 1] [~ 1] [~ 1] [~ [4 1]]", // 4: The "Off-beat Industrial" (Sits in the gaps)
  "[1 [0 1] 4 [5 4]]"            // 5: The "Arp-like" (More movement)
]

//
// SYNTHS
// 
MELODY_SYNTH01:
stack(
  n(pick(synth01_structures, SYNTH01_MELODY_IX))
  .slow(1)
  .octave("<-1 0 1 0>")
  .scale(bg_key)
  .s("triangle")
  .shape(0.8)
  .distort(1.5)
  .hpf(1200) // Keep it high-passed so the Rumble has the floor
  .lpq(0.3)
  .room("2:0.8:0.5")
)
.degradeBy(synth01_en)
.gain(.6)
._punchcard()


/*************************************************************************/

// sound("<white pink brown>/2")

/*************************************************************************/
  
// Theme
.theme("bluescreen")