import { box, card, hum, keys, note, peek, rows, sound, tags, todo, x0, you } from "./kit.mjs";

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
      title: "Songs From A Sentence, With Your Words Or Without — X0 Bot",
      h: "Name a mood. Press play.",
      p: "A birthday song with her name in it, a lullaby in Hindi, five minutes of rain and piano. Say it, and a minute or two later it plays.",
      hero: [
        `<div class="lift">${peek("plum", "a")}${sound("street", "Gali Meri", "“An Indian street-style rap.”")}</div>`,
        sound("rain", "Window Seat", "“Rain on a train window. No words.”"),
        sound("disco", "Colaba After Dark", "“A Bombay dance floor, 1979.”"),
      ],
      uses: [
        ["With your words", "Write the lyrics, or a name and a story.", card("For Riya", "<p>Another year, another cake, another thing you swear you’ll bake.</p>")],
        ["For one person", "A name and a story are enough.", you("She’s seven, and she bites. In a nice way."), x0("Got it. Two minutes.")],
        ["Any recording, cleaned", "Trim it, slow it, take out the noise, add a little room.", hum("disco", 40), tags(["Trim", "Slower", "Less noise", "Echo"], 2)],
      ],
      say: [
        "A birthday song for Riya.",
        "A lullaby in Hindi, for Aarav.",
        "One minute of soft piano, for studying.",
        "Use these lyrics. Make it a wedding song.",
        "A karaoke version, please.",
        "Fade out at the end.",
      ],
      how: ["Say who or what it’s for, and the mood.", "Wait a minute or two.", "Play it, change it, keep it."],
      know: [
        ["How long can a song be?", "Two minutes if you don’t say. Up to five."],
        ["Can it sing like somebody famous?", "No. It works from a description of a sound, not a person."],
        ["Who owns my song?", 'See <a href="/terms">the terms</a>. They say it in plain words.'],
        ["Can I send my own recording?", "Yes, to clean, cut and mix. Up to thirty minutes."],
      ],
    },
    {
      id: "voices",
      name: "Voices & effects",
      line: "“Welcome to our shop.” Said.",
      title: "Add A Voice, Music Or A Sound Effect By Asking — X0 Bot",
      h: "Your words, said out loud.",
      p: "Give a line to a voice, put rain under a scene, or soft piano under both. In your own video or recording, exactly where you say.",
      hero: [
        you("A woman saying “Welcome to our shop,” then soft piano."),
        `<div class="card">${peek("moss", "l")}<p class="t">Shop film, 0:20</p>${rows([
          ["0:02", "“Welcome to our shop.”"],
          ["0:04", "Soft piano"],
          ["0:15", "A door, a small bell"],
        ])}</div>`,
      ],
      uses: [
        ["Exactly these words", "A woman’s voice or a man’s, in the words you give it.", box("Open till nine, every day.", "Say this")],
        ["The sound of it", "Rain, a door, a crowd, from the second you name.", hum("rain", 40), note("Rain, from 0:05")],
        ["Music that steps back", "It goes quieter when somebody speaks.", hum("disco", 40), note("Softer under the voice")],
      ],
      say: ["Add a woman saying “Welcome to our shop.”", "Rain from five seconds.", "Soft piano under it.", "Take the music out.", "Louder at the end.", "A man’s voice instead."],
      how: ["Send a video or a recording.", "Say what should be heard, and when.", "Listen, change it, save."],
      know: [
        ["Can it copy my voice?", "No. It doesn’t copy real people’s voices."],
        ["Can it sound like somebody famous?", "No."],
        ["Can I use my own music?", "Yes. Send it along."],
        ["Only sound, no video?", "Yes, that works too."],
      ],
    },
    {
      id: "clean-sound",
      name: "Clean sound",
      line: "The fan goes. Your voice stays.",
      title: "Clean Up, Cut And Mix A Recording By Asking — X0 Bot",
      h: "The fan goes. Your voice stays.",
      p: "A lecture from the last row, a voice note with traffic in it, a song you want to sing over. Send it, and say what should go.",
      look: "black",
      hero: [
        you("Take the street out."),
        `<div class="card">${peek("sea", "a")}<p class="t">Interview, 18 minutes</p><div class="hush">${hum("street", 56)}</div>${hum("talk", 56)}${keys("Save", "Undo")}</div>`,
      ],
      uses: [
        [
          "Karaoke, or only the voice",
          "Take a song apart in one tap.",
          card(
            "Window Seat",
            todo([
              [1, "Piano"],
              [1, "Bass"],
              [0, "Voice"],
            ]),
          ),
        ],
        ["Cut it by looking", "The sound is drawn in parts. Tap one, move it, drop it.", hum("disco", 40), tags(["Trim", "Move", "Repeat", "Fade out"], 0)],
        ["Somewhere else", "Make it a phone, a radio, a hall, or under water.", tags(["Phone", "Radio", "Hall", "Under water"], 1)],
      ],
      say: ["Remove the background noise.", "Cut the first three seconds.", "A bit slower.", "Only the voice.", "Put it in a big hall.", "Join these two."],
      how: ["Send a recording or a song.", "Say what to change, or tap a part of it.", "Save. You can undo every step."],
      know: [
        ["How long can it be?", "Up to thirty minutes."],
        ["Do voices get squeaky when I speed up?", "No. They keep their pitch, unless you ask to change it."],
        ["Is my recording safe?", "Yes. You work on a copy."],
        ["Can it change the words of a song?", 'Not reliably yet. Ask for a new one in <a href="/products/songs">Songs</a>.'],
      ],
    },
  ],
};
