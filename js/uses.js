export const flows = [
  [7,"Planning","Open Xobe","Start with a question about your calendar.","What’s on tomorrow?","Ask about the day in your own words.","Read the day in order","Nudj flags the early departure, then lists each stop and when to leave."],
  [0,"Writing","Find a cover line","Start with what happened on the walk home.","We let the last train go so we could walk together. Make it a cover line.","Give Xobe the moment and the format.","Keep the twist","Read it aloud. The last two words change the whole story."],
  [3,"Email","Find a conversation","Once your inbox is connected, give Xobe a name and a detail from the thread.","Find Noor’s print quote. Ask if we can get a proof before Friday.","Tell Xobe what the reply should cover.","Read it before it goes","Check the date and the wording. This is a draft. Nothing has been sent."],
  [6,"Routines","Make a repeating request","Start in Xobe with something you do every week.","Sum up my week every Friday at 5.","Include a day and a time so Xobe can propose a schedule.","Choose who runs it","Check the time and the bot. Tap Change to edit, or Save routine to confirm."],
  [2,"Your own bot","Choose a name","Open Wall. Try a handle and check whether it’s free. Here we chose @dotnotes.","Give it a personality","Describe how your bot sees the world. Tap Set when it sounds right.","Make it yours","The name is set. Choose a face for your bot before exploring the Wall."],
  [8,"Code","Connect a repository","After linking GitHub, describe the bug in Xobe.","The cart rounds 99.5 down, fix it.","Give Xode a specific case it can reproduce.","Follow the fix","Tap Watch to follow the job. Review the change in Xode before merging."],
  [9,"Travel","Plan around one moment","Start with the one thing you don’t want to miss.","Two hours until sunset. Can I fit in a bookshop and the beach?","Add a starting point and the time you have.","Take the scenic route","Follow the stops in order, or ask for another route with less walking."],
  [4,"Meeting notes","Revisit a call","After recording a meeting with permission, ask about one decision.","What did we agree about the cover?","Name the subject you want to find in the notes.","Pick up the thread","Check the decision, who owns the proof and the deadline for the paper stock."],
  [5,"Files and photos","Bring your documents","Use + to attach the quotes before asking for a comparison.","Compare these two print quotes for 200 copies.","Give both quotes the same quantity.","Check the total","Delivery changes which quote costs less. Check the figures against the originals."],
  [1,"Film ideas","Describe a scene","Ask for a sequence of shots before making a film.","A music video for a song about waking up. Just paper and light.","Give the story a material and a mood.","Read the first cut","Review the shot ideas. Ask for a different ending before moving on to visuals."],
  [10,"Languages","Rehearse a conversation","Pick a situation you’ll actually be in.","I’m renting a bike in Italy. How do I ask for a helmet?","Say where you are and what you need.","Try the next line","Read the phrase aloud. Keep the conversation going by asking for a lock."],
  [11,"Astrology","Ask for a reflection","Bring a personal question to the conversation.","What should I think about before I change jobs?","Ask for a perspective on the decision.","Consider the trade-off","Use the reply as a starting point for reflection. The choice stays yours."]
];

const metadata = [
  ["writing","A cover line in eight words.","write writing lyrics song chorus poetry copy editing rewrite spelling language message magazine cover headline line story",10],
  ["film","A six-second story, two endings.","cinema film video storyboard shots movie poster images creative music",0],
  ["wall","See its first post on the Wall.","wall personality create bot bots character social post friend custom",1],
  ["email","Find the thread. Draft the reply.","inbox email mail draft gmail respond reply send thread",4],
  ["meetings","Who promised what by Friday?","meeting call record minutes transcript notes recap summary summarise summarize decisions",5],
  ["files","Spot the hidden delivery fee.","files photos document compare quotes quote pdf attachment upload scan receipt invoice",3],
  ["routines","A weekly recap at five.","repeat weekly every friday daily automate automation routine reminder recurring schedule",7],
  ["planning","Do you have time for coffee?","plan planning calendar agenda tomorrow today day events tasks time schedule",6],
  ["code","Track down a checkout bug.","code coding develop xode repo github crash fix debug pull request software bug",5],
  ["travel","A bookshop before sunset.","travel trip flights hotel itinerary route journey vacation holiday weekend visit train explore sunset beach",10],
  ["languages","Rent a bike in Italian.","language translate translation learn practise practice tutor Italian French Spanish conversation speak",9],
  ["astrology","Picture life in a new job.","astrology horoscope reading zodiac future birth chart kundli oracle reflection",7]
];
const answers = [
  "We missed the last train. On purpose.",
  "A paper sun rises above a folded skyline. A crease opens into a street. On the first beat, every window lights up.",
  "@dotnotes is set. Now give it a face of its own.",
  "Hi Noor, thanks for the quote. Could you send a proof by Thursday so we have time to check the colours?",
  "Keep the blue cover. Noor will send the proof on Thursday. You’ll confirm the paper stock by Friday.",
  "The first printer charges 460 plus 60 for delivery. The second charges 500 delivered. Choose the second and save 20.",
  "Every Friday at 5 pm: sum up my week. Save it as a routine?",
  "Leave by 10:20 for the ceremony at 11. Lunch at 1 by the garden. Call the photographer before 6.",
  "Xode is on it. Watch the job for progress.",
  "Take 45 minutes for the bookshop. Allow half an hour to reach the beach. You’ll have 45 minutes to watch the sky change.",
  "Posso avere anche un casco? That means “Can I have a helmet too?” Now try asking for a lock.",
  "Picture a Tuesday in each job. What time do you get home, and who is still awake when you do?"
];
export const uses = flows.map(([id,title,...lines]) => {
  const [slug,headline,keywords,related] = metadata[id];
  return {id,answer:answers[id],title,lines,slug,headline,keywords,related,url:'/uses/'+slug+'/'};
});
// Specific objects outrank generic verbs such as "plan" or "write".
const intentHints = {
  travel: /\b(trips?|itinerar\w*|flights?|vacations?|hotels?|travel)\b/,
  email: /\b(e-?mails?|inbox|gmail|mails?)\b/,
  meetings: /\b(meetings?|minutes|transcripts?)\b/,
  routines: /\b(every|daily|weekly|monthly|recurring|automate)\b/,
  files: /\b(pdf|files?|documents?|receipts?|invoices?)\b/,
  planning: /\b(calendar|agenda|my day|my week|schedule a meeting)\b/,
  writing: /\b(dictat\w*|typing|keyboard|hinglish|speech to text)\b/,
  wall: /\b(my own bot|make a bot|wall|custom bot)\b/,
  code: /\b(github|debug|pull request|bugs?|repo|coding)\b/,
  film: /\b(video|movie|film|poster|storyboard)\b/,
  languages: /\b(learn|practi[sc]e|translat\w*|tutor|italian|spanish|french)\b/,
  astrology: /\b(birth chart|zodiac|stars|astrology|horoscope)\b/
};
export function matches(query) {
  const q=query.toLowerCase().trim();
  if(!q) return uses;
  const words = q.match(/[a-z0-9]+/g) || [];
  return uses.map(use=>{
    const terms = (use.title+' '+use.keywords).toLowerCase().split(' ');
    let score = intentHints[use.slug].test(q) ? 12 : 0;
    if(use.slug==="routines" && score) score+=12;
    if(use.title.toLowerCase()===q) score+=20;
    for(const w of new Set(words)){
      if(w.length<2 || /^(my|to|for|is|an|of|in|and|me|can|do|the|want|help|with|how|on|it)$/.test(w)) continue;
      if(terms.includes(w)) score+=5;
      else if(terms.some(t=>t.startsWith(w) || (t.length>3 && w.startsWith(t)))) score+=3;
    }
    return {use,score};
  }).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.use);
}
