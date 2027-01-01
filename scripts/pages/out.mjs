import { art, card, fan, keys, rows, swap, table } from "./kit.mjs";

export default {
  id: "out-and-about",
  name: "Out & about",
  hue: "sea",
  pages: [
    {
      id: "trips",
      name: "Trips",
      line: "Flights, stays, packing, all in one place.",
      title: "Plan A Trip: Flights, Hotels, Packing, One Page — X0 Bot",
      h: "Say where. Start packing.",
      p: "Today’s prices, stays side by side, and a bag that knows the weather. One page for the whole trip.",
      say: "Goa, 12 to 15 January. Two of us, near the beach.",
      does: [
        ["Reads live flight prices", "Three that fit, from ₹4,310"],
        ["Puts the stays side by side", "Price, distance, and the catch"],
        ["Checks the sky for those days", "Dry, and warm enough to swim"],
        ["Starts the packing list", "Nine things. Sunscreen is one"],
      ],
      get: [
        card(
          "Goa, 3 nights",
          table([
            ["Delhi to Goa", "Stops", "From"],
            ["6:40 AM", "None", "₹5,120"],
            ["9:15 AM", "One", "₹4,310"],
            ["7:50 PM", "None", "₹6,040"],
          ]),
          keys("Open 6:40 AM", "More"),
        ),
      ],
      ex: [
        ["Which stay is closer?", "Collect them from anywhere. Compare them here.", art("stays", "full")],
        ["Start a packing list.", "It reads the weather first.", art("packing", "full")],
        ["Here’s my ticket.", "Booked it yourself? Share it, and it joins the trip.", art("pass", "full")],
      ],
      more: [
        ["No account to connect", "Every card opens the seller’s own site."],
        ["The weather, closer in", "About nine days ahead. Then it fills in by itself."],
        ["Nowhere in mind?", 'Say a month or a mood. See <a href="/products/places">Places to go</a>.'],
      ],
      know: [
        ["Does X0 book for me?", "No. You book and pay on the seller’s own site. Share the ticket back, and it joins the trip."],
        ["Are the prices real?", "Live when you ask. The seller’s page has the last word."],
        ["Can two of us plan it?", "Yes. You both see the same trip."],
      ],
    },
    {
      id: "places",
      sample: "Drawn for this page",
      name: "Places to go",
      line: "Somewhere worth the journey.",
      title: "Places Worth The Journey, And When To Go — X0 Bot",
      h: "Somewhere worth the journey.",
      p: "Each place comes with a reason to go, the month to go in, and what could stop you.",
      say: "Somewhere quiet. I have five days.",
      does: [
        ["Starts from what you liked before", "Hills, old stones, few people"],
        ["Reads about the season", "When to go, and what could stop you"],
        ["Checks how you’d get there", "The train, the road, the days it takes"],
        ["Brings you three", "Spiti, Hampi, Alleppey"],
      ],
      get: [fan("place-spiti", "place-hampi", "place-alleppey")],
      ex: [
        ["When should I go to Hampi?", "The month, the way there, and what could stop you.", art("hampi", "full")],
        ["Not for me.", "It learns your taste, and sometimes tests it.", swap("Beach towns", "Noted. Hills and old stones, then.")],
        [
          "Make a trip of this one.",
          "One press, and it’s in Trips.",
          card(
            "Hampi, 6 to 8 February",
            rows([
              ["Night train", "Thu, 10 PM"],
              ["Two nights", "To choose"],
            ]),
            keys("Open the trip"),
          ),
        ],
      ],
      more: [
        ["Before you fall for it", "The season, the days, and what you need to get in."],
        ["Ask for anywhere", "It reads about a place and makes you its page, with sources."],
        ["Changed your mind?", "Take a place off your list, any time."],
      ],
      know: [
        ["Are the pictures real?", "The ones we drew say that they’re drawn."],
        ["Does it show prices?", 'Not here. They’re live in <a href="/products/trips">Trips</a>.'],
        ["Does it know where I am?", "Only if you tell it."],
      ],
    },
    {
      id: "your-sites",
      name: "Your sites",
      line: "The shops you use, by asking.",
      title: "Order, Return And Reorder On Sites You Use — X0 Bot",
      h: "The shops you use, by asking.",
      p: "Sign in once to the sites you already use. X0 works the site, and the last button is yours.",
      say: "A phone charger under 500, here by Friday.",
      does: [
        ["Opens the shop you signed in to", "Your account, your address"],
        ["Reads the reviews, bad ones too", "Stays cool. The cable is short"],
        ["Puts the best one in the cart", "30 W, ₹449, here on Thursday"],
        ["Stops at the last button", "Paying is yours"],
      ],
      get: [
        card(
          "30 W charger, ₹449",
          rows([
            ["Arrives", "Thursday"],
            ["Buyers like", "Stays cool"],
            ["The complaint", "Short cable"],
          ]),
          keys("See the cart", "Show me others"),
        ),
      ],
      ex: [
        ["Return the shoes that don’t fit.", "You watch it happen, and confirm.", art("shoebox", "full")],
        ["Where’s my order?", "Without the six emails.", art("parcel", "full")],
        [
          "My usual.",
          "It knows what you order again and again.",
          card(
            "About to run out",
            rows([
              ["Detergent", "4 days left"],
              ["Coffee, dark", "This week"],
            ]),
            keys("Reorder both"),
          ),
        ],
      ],
      more: [
        ["More than a thousand sites", "Pick one, or type its address."],
        ["The tedious part", "Cancelling, returning, finding out where it is."],
        ["Done with a site?", "Press Disconnect, and the sign-in is deleted."],
      ],
      know: [
        ["Do you get my password?", "No. You type it on the site’s own page, and X0 never keeps it."],
        ["Does it pay?", "Never online. That button is yours."],
        ["Does every site work?", "Most. Some won’t every time, and some ask you to sign in again."],
      ],
    },
  ],
};
