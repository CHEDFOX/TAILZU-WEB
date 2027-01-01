import { card, keys, note, peek, photo, rows, table, tags, todo, x0, you } from "./kit.mjs";

export default {
  id: "out-and-about",
  name: "Out & about",
  hue: "sea",
  pages: [
    {
      id: "trips",
      name: "Trips",
      line: "Flights, stays, packing, all in one place.",
      title: "A Trip Planner You Talk To — X0 Bot",
      h: "Say where. Start packing.",
      p: "Flights and hotels with today’s prices, places to stay side by side, a list for the bag that knows the weather. One page for the whole trip.",
      hero: [
        you("Goa, 12 to 15 January. Two of us."),
        `<div class="card">${peek("sand", "l")}<p class="t">Goa</p>${todo([
          [1, "Dates", "12 to 15 Jan"],
          [1, "Getting there", "6:40 AM flight"],
          [1, "Stay", "Shanti Residency"],
          [0, "Packed", "9 of 14"],
        ])}</div>`,
      ],
      uses: [
        [
          "Flights and hotels, live",
          "No account to connect. Every card opens the seller’s own site.",
          table([
            ["Delhi to Goa", "Stops", "From"],
            ["6:40 AM", "None", "₹5,120"],
            ["9:15 AM", "One", "₹4,310"],
            ["7:50 PM", "None", "₹6,040"],
          ]),
        ],
        [
          "Which one is closer?",
          "Collect stays from anywhere and see them beside each other.",
          card(
            "",
            rows([
              ["Shanti Residency", "4.6"],
              ["Harbour House", "4.4"],
              ["The Old Mill", "4.1"],
            ]),
            note("Closest to the wedding: Harbour House"),
          ),
        ],
        [
          "Places you hadn’t thought of",
          "Say a month or a mood. Each place comes with how to get there and what could stop you.",
          photo("town/table-2", "wide", "A table by the water"),
        ],
      ],
      say: [
        "Flights from Delhi to Goa on Friday.",
        "Hotels for two nights, near the beach.",
        "Start a packing list for me.",
        "Will it rain there?",
        "Where should I go in February?",
        "How much is 200 dollars in rupees?",
      ],
      how: ["Say where, when and with whom.", "Compare. Keep what you like.", "Book on the seller’s site. Share the ticket back, and it joins the trip."],
      know: [
        ["Does X0 book for me?", "No. It finds and compares; you book and pay on the seller’s own site."],
        ["Are the prices real?", "They’re live when you ask. The seller’s page has the last word."],
        ["How far ahead is the weather?", "About nine days. Closer to the trip it fills in by itself."],
        ["Can two of us plan it?", "Yes. Share the trip with your people and you both see the same one."],
      ],
    },
    {
      id: "places",
      name: "Places to go",
      line: "Somewhere worth the journey.",
      title: "Places Worth The Journey, And When To Go — X0 Bot",
      h: "Somewhere worth the journey.",
      p: "Places with a reason to go, the month to go in, and what could stop you. Keep the ones you like, and the next ones get better.",
      hero: [`<div class="lift">${peek("sea", "r")}${photo("town/wide-golden-1400", "film")}</div>`, tags(["Best in October", "Three days", "By train"], 0)],
      uses: [
        ["Keep it, or not", "It learns your taste, and sometimes shows you something that isn’t it.", card("Lofoten, in the blue hour", keys("Keep it", "Not for me"))],
        [
          "Before you fall for it",
          "Season, days, how to get there, and what you need to get in.",
          card(
            "Good to know first",
            rows([
              ["Best months", "Oct, Mar"],
              ["How long", "3 days"],
              ["Papers", "Permit"],
            ]),
          ),
        ],
        [
          "Ask for anywhere",
          "It reads about a place and makes you its page, with sources.",
          you("Hampi. When should I go?"),
          x0("November to February. Three days, and go up the hill for sunrise."),
        ],
      ],
      say: ["Where should I go in February?", "Somewhere quiet, by train.", "Hampi.", "Not for me.", "Make a trip of this one.", "Somewhere I wouldn’t think of."],
      how: ["Open Places, or ask.", "Keep what you like.", "Turn one into a trip."],
      know: [
        ["Are the pictures real?", "The ones we drew say that they’re drawn."],
        ["Does it show prices?", 'Not here. They’re live in <a href="/products/trips">Trips</a>.'],
        ["Does it know where I am?", "Only if you tell it."],
        ["Can I take a place off my list?", "Any time."],
      ],
    },
    {
      id: "your-sites",
      name: "Your sites",
      line: "The shops you use, by asking.",
      title: "Order, Reorder And Return On Your Own Sites By Asking — X0 Bot",
      h: "The shops you use, by asking.",
      p: "Sign in once to the sites you already use. Then just say it: my usual, a charger under 500, send the red cap back. X0 works the site, and the last button is yours.",
      hero: [
        you("Order my usual."),
        `<div class="card">${peek("red", "l")}<p class="t">Your usual, from Friday nights</p>${rows([
          ["Paneer roll", "2"],
          ["Masala chai", "2"],
          ["To", "Home"],
        ])}${keys("Open the cart", "Change it")}</div>`,
      ],
      uses: [
        [
          "The best one, and the catch",
          "It reads what buyers wrote, and tells you the one complaint too.",
          card("Best pick", "<p>“Still charging fast after a year.”</p>", note("The catch: a short cable")),
        ],
        [
          "The tedious part",
          "Cancelling, returning, finding out where it is. You watch it happen.",
          you("Cancel the red cap."),
          card("Cancel this order?", keys("Yes, cancel", "Keep it")),
        ],
        [
          "Almost out",
          "It knows what you order again and again, and roughly when.",
          card(
            "Running low",
            rows([
              ["Detergent", "5 days"],
              ["Coffee", "2 days"],
            ]),
          ),
        ],
      ],
      say: ["Order my usual.", "A phone charger under 500.", "Where’s my order?", "Return the shoes that don’t fit.", "Add this to my wishlist.", "Reorder my detergent."],
      how: ["Add a site, and sign in on its own page.", "Ask, in the chat.", "Check the cart, and press the last button."],
      know: [
        ["Do you get my password?", "No. You type it on the site’s own page. X0 never keeps passwords, codes or card numbers."],
        ["Does it pay?", "Never online. That button is yours."],
        ["Which sites?", "More than a thousand to pick from, or type an address. Some won’t work every time, and some will ask you to sign in again."],
        ["What does signing in open?", "Everything you see there yourself. So choose the sites with care."],
        ["How do I stop it?", "Press Disconnect. The sign-in, and what X0 learned there, is deleted."],
        ["Phone or computer?", "You sign in and watch it work on your phone."],
      ],
    },
  ],
};
