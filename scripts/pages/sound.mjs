import { art, card, hum, rows, sound, tags, tune } from "./kit.mjs";

export default {
  id: "sound",
  name: "Sound",
  hue: "clay",
  pages: [
    {
      id: "songs",
      sample: "Samples, made for this page",
      name: "Songs",
      line: "Name a mood. Press play.",
      title: "Songs, Lullabies And Music From A Sentence — X0 Bot",
      h: "Name a mood. Press play.",
      p: "A birthday song with her name in it, a lullaby in Hindi, five minutes of rain and piano.",
      say: "A street rap. Tabla, dhol, and a lot of attitude.",
      does: [
        ["Writes the lines", "Or sings the ones you wrote"],
        ["Finds the beat", "Tabla, dhol, and a heavy kick"],
        ["Sings it, and mixes it", "Voice in front, drums behind"],
        ["Plays in a minute or two", "Ask again if the mood is off"],
      ],
      get: [
        tune("cover-street", "street", "Gali Mein", "Street rap"),
        tune("cover-window", "rain", "Window Seat", "Rain on a train"),
        tune("cover-disco", "disco", "Colaba After Dark", "Disco, 1979"),
      ],
      ex: [
        ["A birthday song for Riya. She’s nine.", "A name and a story are enough.", art("cover-riya", "big")],
        ["A lullaby in Hindi, for Aarav.", "Slow, and never the same twice.", art("cover-lullaby", "big")],
        ["Use these lyrics. Make it a wedding song.", "Your words, set to music.", art("cover-wedding", "big")],
      ],
      more: [
        ["Your own recording", "Up to thirty minutes, to clean, cut and mix."],
        ["Any mood", "Rain and piano, or a wedding in full swing."],
        ["For the next birthday", 'Change only the name. See <a href="/products/make-it-again">Make it again</a>.'],
      ],
      know: [
        ["How long can a song be?", "Two minutes if you don’t say. Up to five."],
        ["Like somebody famous?", "No. It works from a sound you describe, not a person."],
        ["Who owns it?", 'See <a href="/terms">the terms</a>. They say it in plain words.'],
      ],
    },
    {
      id: "voices",
      sample: "Samples, made for this page",
      name: "Voices & effects",
      line: "“Welcome to our shop.” Said.",
      title: "Voice-Overs, Sound Effects And Music Under Them — X0 Bot",
      h: "Your words, said out loud.",
      p: "Give a line to a voice, put rain under a scene, or soft piano under both. Exactly where you say.",
      say: "A woman’s voice: “Welcome to our shop.” Rain from five seconds. Piano at the end.",
      does: [
        ["Says your words, as written", "“Welcome to our shop.”"],
        ["Starts the rain at 0:05", "On the second you said"],
        ["Lowers the rain when she speaks", "And brings it back after"],
      ],
      get: [art("lanes", "full")],
      ex: [
        ["Listen to the rain.", "One of the sounds it can make.", sound("rain", "Window Seat", "Rain, and a train")],
        ["A man’s voice instead.", "Same words, same second.", art("pair2", "full")],
        ["Louder at the end.", "Music steps back while somebody speaks, and comes up after.", art("swell", "full")],
      ],
      more: [
        ["A woman’s, or a man’s", "In the words you give it."],
        ["A door, a crowd, a train", "From the second you name."],
        ["Under your video", "Or only the sound, on its own."],
      ],
      know: [
        ["Can it copy my voice?", "No. It doesn’t copy real people’s voices."],
        ["Can I use my own music?", "Yes. Send it along."],
        ["Only sound, no video?", "Yes, that works too."],
      ],
    },
    {
      id: "clean-sound",
      name: "Clean sound",
      line: "The fan goes. Your voice stays.",
      title: "Take The Noise Out And Keep The Voice — X0 Bot",
      h: "The fan goes. Your voice stays.",
      p: "A lecture from the last row, a voice note with traffic in it. Send it, and say what should go.",
      say: "Take out the fan, and cut the cough at the start.",
      does: [
        ["Tells the voice from the fan", "Two sounds, pulled apart"],
        ["Takes out the fan", "All 42 seconds of it"],
        ["Finds the cough, 0:02", "And closes the gap"],
        ["Gives you a clean copy", "Yours stays as it was"],
      ],
      get: [art("clean", "full")],
      ex: [
        [
          "Only the voice.",
          "Or only the music, for karaoke.",
          card("One song, two parts", rows([["The voice"]]), hum("street", 40), rows([["Everything else"]]), hum("disco", 40)),
        ],
        ["Move this bit to the front.", "The sound is drawn in parts. Tap one, move it, drop it.", art("parts", "full")],
        ["Make it sound like a phone.", "Or a radio, a hall, under water.", tags(["Phone", "Radio", "Hall", "Under water"], 0), card("", hum("talk", 40))],
      ],
      more: [
        ["A lecture, a voice note", "Anything with a voice in it."],
        ["A little room", "Add some air round a flat voice."],
        ["From a video, too", 'See <a href="/products/video-editing">Video editing</a>.'],
      ],
      know: [
        ["How long can it be?", "Up to thirty minutes."],
        ["Faster, without squeaking?", "Yes. Voices keep their pitch."],
        ["Is my recording safe?", "Yes. You work on a copy."],
      ],
    },
  ],
};
