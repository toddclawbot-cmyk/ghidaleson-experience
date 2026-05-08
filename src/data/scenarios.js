export const scenarios = [
  {
    id: 1,
    emoji: "📧",
    title: "The 7 AM Email Crisis",
    situation: "You're on the train into NYC when your phone buzzes. An exec at a major prospect just replied to your 11 PM email with a single line: 'This doesn't work for us.' Your deal is on the line. You're wearing a coffee-stained shirt because Miles spilled cereal on the other one.",
    choiceA: { text: "Draft a thoughtful 5-point response explaining why they misunderstood your solution", points: 2 },
    choiceB: { text: "Reply 'Got it — can we hop on a call this week?'", points: 8 },
    resultA: "You spend the next 45 minutes crafting the perfect response. It's articulate, thorough, and is never read because the exec caught a flight to Austin. Deal: stalled. But hey, it was a really good email.",
    resultB: "Brevity wins. They reply within 10 minutes with 'Actually, 2 PM works.' You just won back 45 minutes and a shot at the deal. You even have time to find a bathroom to dab at the coffee stain.",
    tag: "work"
  },
  {
    id: 2,
    emoji: "🧒",
    title: "Morning Meltdown",
    situation: "It's 7:45 AM. You have a critical stakeholder call in 15 minutes. Keira is having a full existential crisis because her 'favorite Elsa dress is in the washing machine and she CAN'T wear the backup.' Miles is standing in his cereal, crying about something he can't articulate.",
    choiceA: { text: "Power through the call on mute while handling the crisis", points: 5 },
    choiceB: { text: "Send Slack: 'Running 10 late, family emergency.' Actually parent.", points: 10 },
    resultA: "You mute successfully but unmute at the wrong moment, saying 'Keira, I swear to God' to your team of 50. Your VP sends you a concerned emoji. The call goes... memorably.",
    resultB: "Your VP replies: 'Family comes first. Take 20.' You fix the crisis (Keira wears the backup, Miles is redirected to a cookie), join the call calm, and crush the presentation. Sometimes losing 10 minutes gains you an hour.",
    tag: "dad-life"
  },
  {
    id: 3,
    emoji: "🍕",
    title: "The Lunch That Ate Your Afternoon",
    situation: "You scheduled a working lunch with a prospect at a restaurant you've never been to. You arrive 5 minutes late. The waiter says your party isn't here yet. Your phone buzzes — they went to the wrong location. It's 45 minutes away.",
    choiceA: { text: "Rush to the other location", points: 4 },
    choiceB: { text: "Call them, suggest rescheduling to next week", points: 8 },
    resultA: "You arrive 90 minutes after the scheduled time, sweating through your shirt, only to find they've ordered without you and are halfway through appetizers. The meal is awkward. The deal discussion is rushed. You get home at 8 PM exhausted.",
    resultB: "They appreciate the honesty. You offer to take them to your tried-and-true spot next week. You get home for dinner with the kids, and the relationship actually strengthens from the adult communication.",
    tag: "work"
  },
  {
    id: 4,
    emoji: "🛏️",
    title: "Cassie's Question",
    situation: "Cassie asks from bed: 'Did you sign Miles up for that summer camp we talked about? The one with the early bird discount. It ends today.' You have absolutely no memory of this conversation, but you nod confidently.",
    choiceA: { text: "Confess you have no idea what she's talking about", points: 6 },
    choiceB: { text: "Mumble something about 'handling it tomorrow' and quickly open your phone to Google it at 11 PM", points: 3 },
    resultA: "Cassie sighs the sigh of someone who has been married long enough to expect this. But she's also impressed you didn't dig a deeper hole. You sign up together that night. She picks the camp. You pick up the late fee. Everyone wins.",
    resultB: "You spend 45 minutes at midnight trying to figure out which camp she meant. There are 847 camps in the area. You pick one at random. Two weeks later Cassie mentions the OTHER one was 'the good one with the pony.' The damage is done.",
    tag: "marriage"
  },
  {
    id: 5,
    emoji: "🚗",
    title: "The School Pickup Dash",
    situation: "You're in back-to-back meetings. Your watch buzzes: '2:45 PM — Keira gets out at 3:00.' You're on the opposite side of Manhattan from the school. Your phone is dying.",
    choiceA: { text: "Text Cassie in a panic asking if she can do it", points: 5 },
    choiceB: { text: "Bold-faced lie to your meeting: 'Family emergency, need to jump.' Actually leave.", points: 9 },
    resultA: "Cassie was 20 minutes away at her yoga class. She makes it with 2 minutes to spare but you're now in her debt and she has that 'I always handle everything' look. Your next meeting runs over anyway.",
    resultB: "Your boss gives you a look but waves you off. You make it to Keira's school with 3 minutes to spare. She runs to you, backpack flying. 'Daddy!' In that moment you remember why you work so hard. Also your phone died so you missed the next meeting anyway.",
    tag: "dad-life"
  },
  {
    id: 6,
    emoji: "📊",
    title: "The QBR Nightmare",
    situation: "It's QBR week. You're supposed to have all your deals updated in Salesforce. Reality: you have 23 open opportunities and you've updated 4 of them in the last 2 months. Your manager just Slacked: 'Can you have your numbers ready for tomorrow?'",
    choiceA: { text: "Pull an all-nighter to get it done properly", points: 7 },
    choiceB: { text: "Update the 4 big ones, 'estimate' the rest with creative rounding", points: 2 },
    resultA: "2 AM. You're on your 7th cup of coffee. Your family thinks you're working late (technically true). You get it done. Your manager sees the diligence. But you're useless at your daughter's ballet recital the next day.",
    resultB: "Your manager asks about the spike in deal velocity in Q3. You freeze. He sees it. The awkward silence costs you more than the all-nighter would have. You're now in a 'performance improvement conversation.'",
    tag: "work"
  },
  {
    id: 7,
    emoji: "🥪",
    title: "Lunchables vs. The Kindergarten Lunch",
    situation: "Keira announces at 7 AM that she needs 'the special lunch' for today's class party. The 'special lunch' appears to be a elaborate bento box you saw on Instagram that a mom in your neighborhood somehow assembles before 8 AM. You have 20 minutes.",
    choiceA: { text: "Attempt the bento box with whatever you can find", points: 4 },
    choiceB: { text: "Take her to the store and let her pick out something she'll actually eat", points: 9 },
    resultA: "You spend 40 minutes creating what can only be described as a 'food crime against humanity.' The other kindergarteners will be traumatized. Keira is embarrassed. You are embarrassed. The teacher sends a polite email that evening.",
    resultB: "You walk into the store at 7:15. You walk out at 7:22 with a solid backup lunch. Keira picks it. She loves it. You get to work on time. Sometimes the answer is you don't have to be the pinterest dad.",
    tag: "dad-life"
  },
  {
    id: 8,
    emoji: "🛒",
    title: "The Grocery Store Aftermath",
    situation: "You sent Cassie to ShopRite with a list. She sent you three texts: 'They don't have the good pasta.' 'The kids want ice cream for dinner, thoughts?' and 'They're selling a hamster. Should we?'",
    choiceA: { text: "Reply 'Yes to the hamster' and deal with the consequences later", points: 8 },
    choiceB: { text: "Don't reply and hope it resolves itself", points: 2 },
    resultA: "You now have a hamster named 'Professor Fluffington.' Miles has named all his toys after Salesforce products. Professor Fluffington is surprisingly chill. The hamster is not covered by your home insurance.",
    resultB: "Cassie bought the hamster anyway because 'the kids looked at it with such hope.' She also bought the ice cream and the wrong pasta. When you get home she says 'I asked you three times.' She's right.",
    tag: "marriage"
  },
  {
    id: 9,
    emoji: "💼",
    title: "The 'Quick Favor' From Your VP",
    situation: "5:01 PM on a Friday. Your VP DMs: 'Hey - quick favor. Can you jump on a call with a strategic account that's struggling? They're frustrated. Just 30 minutes.' The call is with a prospect you lost 3 months ago who was furious.",
    choiceA: { text: "'Happy to!' — because VP equity is real and you're building a career here", points: 6 },
    choiceB: { text: "'I'm heads down with the family — can it wait until Monday?'", points: 10 },
    resultA: "The call is 90 minutes. The prospect cries. You are their therapist now. You miss the kids' bedtime. Cassie texts 'Everything okay?' You lie. You get home at 8 PM to find the kids asleep. The VP sends you a Slack emoji. No actual equity.",
    resultB: "VP says 'No problem!' The call gets moved to Monday. You put Miles to bed. You and Cassie watch an entire episode of something that isn't Bluey. You are a human being on a Friday night. Revolutionary.",
    tag: "work"
  },
  {
    id: 10,
    emoji: "🦷",
    title: "The Tooth Fairy Paradox",
    situation: "It's 11 PM. Keira realizes her tooth fell out at school and she never put it under the pillow. She's crying. You don't have a tooth fairy dollar. The only cash in the house is a 1950s buffalo nickel your dad gave you 'for luck.'",
    choiceA: { text: "Use the buffalo nickel", points: 8 },
    choiceB: { text: "Tell Keira the tooth fairy is 'running late' and handle it tomorrow", points: 5 },
    resultA: "You swap the buffalo nickel under the pillow. Keira finds it at 7 AM, confused but thrilled. 'Daddy, the tooth fairy gave me a REALLY old coin!' You're now $400 poorer in sentimental value but your daughter believes in magic for another year.",
    resultB: "Keira accepts this explanation but mentions it to her teacher. The teacher mentions it to other parents. Someone screenshots the story for the school WhatsApp group. You're now known as 'that dad who has a lazy tooth fairy.'",
    tag: "dad-life"
  },
  {
    id: 11,
    emoji: "🏠",
    title: "The Thermostat War",
    situation: "Cassie thinks the house is too cold. You think it's fine. She's from Arizona. You're from New Jersey. This is a battle of philosophies. She's already put on a sweater and is giving you 'the look.'",
    choiceA: { text: "Just turn the heat up. Pick your battles.", points: 7 },
    choiceB: { text: "Suggest a compromise: 68 degrees and you put on a sweater", points: 9 },
    resultA: "You turn it up. The heating bill is $400 this month. Cassie says 'We could've just worn sweaters.' She is technically right. You are technically wrong. You split the difference next time.",
    resultB: "Cassie respects the diplomacy. You respect that she doesn't immediately blast the heat to 76. You reach 68 and equilibrium. The planet is slightly better off. Your marriage is slightly better off. Win-win.",
    tag: "marriage"
  },
  {
    id: 12,
    emoji: "🎂",
    title: "The Birthday Party Invite Window",
    situation: "Keira's classmate Emma is having a party at 'The Little Artists Studio' next Saturday. You have a Salesforce kickoff offsite. Cassie has a wedding. The RSVP is due tonight.",
    choiceA: { text: "Text the other parents asking if anyone can take Keira", points: 6 },
    choiceB: { text: "Skip the offsite. Kickoffs happen every quarter. Emma's birthday happens once.", points: 10 },
    resultA: "Sarah's mom says she can take Keira! Great. Except Sarah's mom is also 'cool about snacks' mom who lets them have cake for breakfast. Keira comes home sugar-crashing and you spend Sunday dealing with the aftermath.",
    resultB: "You tell your manager you have a family commitment. He sighs. You miss the team dinner but make it to the party. Keira paints a bowl. You eat pasta out of it at dinner. It's the best day.",
    tag: "dad-life"
  },
  {
    id: 13,
    emoji: "🧹",
    title: "The 'I'll Do It Tomorrow' Trap",
    situation: "The house is a disaster. Toys everywhere. Dishes in the sink. Cassie's been dropping hints for 3 days. You're aware. You're also aware of the dishes from last Tuesday. She says 'We should really clean up this weekend.' This is a test.",
    choiceA: { text: "Mumble agreement and hope it blows over", points: 2 },
    choiceB: { text: "Get up right now, in this moment, and start loading the dishwasher", points: 10 },
    resultA: "The weekend comes. Nothing happens. Cassie does it herself while you're in a meeting. She doesn't say anything. That's worse than saying something. You spend the next week in a house that feels like quiet resentment.",
    resultB: "You stand up and start cleaning. Cassie is visibly confused — this isn't the usual script. She helps. You talk about your days. The house is clean by 9 PM. The kids come in Monday morning and don't immediately destroy everything. Miracles happen.",
    tag: "marriage"
  },
  {
    id: 14,
    emoji: "📱",
    title: "The LinkedIn DM From a Recruiter",
    situation: "A recruiter from a company you've never heard of DMs you on LinkedIn: 'Exciting opportunity for a VP of Sales Engineering at a Series B startup! Are you open to a conversation?' You currently make $285K. The job posting says '$180-220K + equity.'",
    choiceA: { text: "Reply: 'Thanks but I'm not looking.' Move on.", points: 9 },
    choiceB: { text: "Take the call anyway — always good to know your market value", points: 5 },
    resultA: "You saved 90 minutes of your life that you'll never get back. Also, responding to LinkedIn recruiters is how you end up on 14 other recruiters' radar and your current employer finds out. Play it safe. Keep the peace.",
    resultB: "You take the call. It's 90 minutes. They're 'very excited about your background.' They offer $195K. You're now 90K under market and they know it. You've also signaled you're potentially looking. Your current company sends a counter-offer email 3 days later. Awkward.",
    tag: "work"
  },
  {
    id: 15,
    emoji: "🌙",
    title: "The Bedtime Stalling Tactic",
    situation: "It's 8:15 PM. You've done the routine: teeth, story, water, bathroom trip. Miles is in bed. Miles is NOT asleep. Every 90 seconds: 'Daddy I need to tell you something.' 'I forgot to tell you something.' 'I have a question about something.'",
    choiceA: { text: "Stay in the room until he's asleep. It's 9 PM already. Who cares.", points: 4 },
    choiceB: { text: "'One more thing and I'm coming back in 5 minutes to check.' Leave. Follow through.", points: 10 },
    resultA: "You're still in there at 9:30 PM. You're his pillow at this point. Cassie's asleep. You have 3 unread work emails. You finally escape and stare at the ceiling until 11 PM replaying your entire life. The next day is brutal.",
    resultB: "You leave. He calls once. Twice. You wait exactly 5 minutes. You come back. He's asleep in 2 minutes flat. Turns out he just needed to know you were still out there. This is a technique that works. You've just learned it.",
    tag: "dad-life"
  },
  {
    id: 16,
    emoji: "🍿",
    title: "Movie Night Dilemma",
    situation: "It's Friday. Movie night. Keira wants 'that princess movie.' Miles wants 'the one with the trains.' Cassie wants to watch something on her own laptop. You have the remote.",
    choiceA: { text: "Let Keira pick. She's older. She wins.", points: 5 },
    choiceB: { text: "Suggest a vote. Democracy in action.", points: 8 },
    resultA: "Miles cries 20 minutes in. Cassie falls asleep 30 minutes in. You watch the entire movie in silence. It's actually pretty good. Keira loved it. But nobody will admit it.",
    resultB: "You run the vote. Keira picks princess, Miles throws a vote to trains, Cassie abstains. You do the trains first (it's shorter). Miles is thrilled. Keira gets her movie after. Cassie stays awake for both because she's impressed by the system. This is what leadership looks like.",
    tag: "dad-life"
  },
  {
    id: 17,
    emoji: "🚨",
    title: "The Middle-of-the-Night Fever",
    situation: "2:47 AM. Keira's crying. She feels hot. Thermometer says 101.4. Cassie is already up for work tomorrow at 5 AM. You have a 7 AM standup that's actually important today.",
    choiceA: { text: "Take the 2 AM shift. Let Cassie sleep for her 5 AM.", points: 9 },
    choiceB: { text: "Split it: you take first half, wake her for second half", points: 7 },
    resultA: "You hold a Lukewarm daughter for 3 hours. You learn every word to 'Let It Go.' You give her medicine at 4. By 6 AM she's fine. You join your standup on zero sleep. You say 'All good on the pipeline' and pray nobody asks you a follow-up.",
    resultB: "Cassie takes second shift. You get 3 more hours. You actually function today. But Cassie is dead at work and quietly resents you for not just handling it. You can see it in her Slack messages. Damned if you do.",
    tag: "dad-life"
  },
  {
    id: 18,
    emoji: "💻",
    title: "The 'Accidental' Reply-All",
    situation: "You're firing off a quick reply to your colleague Raj. It's not a compliment. 'This deck is garbage. I can't believe they approved this budget.' You hit reply all instead of reply. To the entire executive leadership team. Including the CMO who has a $5M budget.",
    choiceA: { text: "Immediately follow up: 'Wrong recipient, disregard.'", points: 5 },
    choiceB: { text: "Dig deep. Double down. 'I stand by my feedback and would say it to their faces.'", points: 3 },
    resultA: "Everyone sees your apology. The CMO replies 'Happens to the best of us.' The VP of Sales sends you a private: 'Savage.' You survive but you've been marked as 'the guy who sends reply-alls.' Your name is spoken in hushed tones.",
    resultB: "The CMO replies: 'Love the candor. Let's discuss.' You're now in a meeting where you have to defend your opinion to the face of the person whose deck you called garbage. You survive. Barely. But you earn respect. It's a bold move.",
    tag: "work"
  },
  {
    id: 19,
    emoji: "🎁",
    title: "The Anniversary Gift Crisis",
    situation: "Your anniversary is tomorrow. You remembered it approximately 18 hours ago. Cassie 'doesn't need anything' but also 'wouldn't say no to that thing she mentioned once in February.' Which you have no memory of.",
    choiceA: { text: "Run to the mall tonight. 10 PM. It's fine.", points: 6 },
    choiceB: { text: "Order something on Amazon with same-day delivery. 11:59 PM deadline.", points: 8 },
    resultA: "You find something at 10:45 PM at a store that smells like your grandmother's house. It's fine. Cassie will like it. Probably. She opens it and says 'Oh! This is... nice.' You will never know if she actually likes it or is being polite.",
    resultB: "You spend $94 on a necklace that arrives at 6 PM the next day. It's the right one — you remembered 'that thing from February' was mentioned in a text she sent you which you screenshotted and forgot about. A small miracle. You look like you had a plan.",
    tag: "marriage"
  },
  {
    id: 20,
    emoji: "🏃",
    title: "The 'Quick Run' That Becomes a Saga",
    situation: "You tell Cassie you're going for a '30 minute run.' You have your AirPods, your watch, your running shorts. You're going to be free. You're going to listen to that podcast everyone's been talking about. You're going to feel like a person again.",
    choiceA: { text: "Run your route. Come back in exactly 30 minutes. Keep your word.", points: 9 },
    choiceB: { text: "Get lost in the podcast. Come back in 55 minutes. Claim 'the podcast was really good.'", points: 4 },
    resultA: "You run exactly 30 minutes. You keep your promise. Cassie doesn't have to watch the kids wondering where you are. You actually enjoy the run because you're not anxious about being gone too long. Your marriage has a small +1 in the trust column.",
    resultB: "You come back to Cassie holding a crying Miles and a frustrated Keira. 'Great run?' she says. The sarcasm could cut glass. You missed bath time. You missed the bedtime story. The podcast wasn't even that good.",
    tag: "marriage"
  },
  {
    id: 21,
    emoji: "📅",
    title: "The Double-Booked Friday",
    situation: "Friday at 4 PM. You just realized you accepted two things: a client lunch at 12:30 PM AND a dentist appointment for Miles at 12:00 PM. The dentist is 40 minutes away from the restaurant. Math is not on your side.",
    choiceA: { text: "Cancel on the client. Dentist takes priority. Family.", points: 10 },
    choiceB: { text: "Push the dentist appointment. 'Can we do 2 PM?'", points: 5 },
    resultA: "The client is disappointed. You send a thoughtful apology gift. The dentist goes fine. Miles gets a sticker. Cassie texts you from the parking lot: 'You're a good dad.' You are. You're also behind on a $2M renewal now.",
    resultB: "The dentist says no, that's the only slot available. You scramble to find a different office. There isn't one. You tell the client you're 'running late' and arrive 35 minutes after the scheduled time looking like you sprinted there. Which you did.",
    tag: "dad-life"
  },
  {
    id: 22,
    emoji: "🤝",
    title: "The Handshake That Didn't Happen",
    situation: "You're closing a deal that's been in the works for 8 months. Final meeting. The contact extends their hand. They're about to sign. Your phone buzzes. It's the school. You know that ringtone. It's the 'pick up NOW' ringtone.",
    choiceA: { text: "Ignore the call. This is 8 months of work. Finish it.", points: 3 },
    choiceB: { text: "Apologize, check the phone quickly. It could be anything.", points: 8 },
    resultA: "You shake the hand. The deal closes. You look at your phone after they leave. Cassie called. Miles threw up at school. She had to leave work. She's furious you didn't pick up. The deal closed. The marriage is in a trough.",
    resultB: "You glance. Cassie's text: 'Miles fell. Probably fine. Can you call?' You say 'Give me one second to close this and I'm all yours.' You close the deal. You call the school. It's a scraped knee. You get home and Cassie says 'Thanks for being available.' The deal AND the family: intact.",
    tag: "work"
  },
  {
    id: 23,
    emoji: "🍳",
    title: "The Saturday Morning Kitchen Disaster",
    situation: "You're making pancakes. This is your thing. Every Saturday. You've been perfecting your recipe for 3 years. Today, Keira wants chocolate chip. Miles wants 'the blue ones.' Cassie wants protein pancakes because she starts a new fitness kick at 8 AM every Saturday.",
    choiceA: { text: "Make three different batches. You are not a hobby cook, you are a father.", points: 8 },
    choiceB: { text: "Make regular pancakes. 'This is what we're having.' Set expectations.", points: 5 },
    resultA: "You have batter on your shirt. There is flour on the floor. Keira is complaining about the ratio of chocolate chips. Miles dumped half his blue batter on the cat. But everyone ate. You ate 2 pancakes standing up. This is fatherhood.",
    resultB: "Keira ate 2 bites and said 'I wanted chocolate chips.' Miles threw his on the floor. Cassie had a RX bar instead and made a comment about 'not having options.' You made 12 pancakes nobody ate. Classic.",
    tag: "dad-life"
  },
  {
    id: 24,
    emoji: "📧",
    title: "The Out-of-Office Reply Debate",
    situation: "You're taking a real vacation. Actual PTO. You've been told to 'truly disconnect.' But your OOO reply is being reviewed by HR. They're asking you to include 'for urgent matters, contact [colleague].' Your actual OOO said 'If it's truly urgent, you have my number.'",
    choiceA: { text: "Compromise: 'For urgent matters, contact [colleague].' It's just an OOO.", points: 6 },
    choiceB: { text: "Stand firm: 'If it can't wait until I'm back, it can wait.' You actually mean it.", points: 9 },
    resultA: "Your colleague texts you on day 3 of vacation: 'Hey, sorry to bother you, but [client] is asking about the proposal and I can't find it.' You spend 45 minutes remote-controlling your laptop to find the file. You are technically on vacation. You are also technically working.",
    resultB: "You put your phone in a drawer. You actually do this. Day 4, you come back to 147 emails. But you also came back tan. You laughed. You did nothing work-related. You remember what your kids looked like when they weren't tired. Priceless.",
    tag: "work"
  },
  {
    id: 25,
    emoji: "👔",
    title: "The 'Casual Friday' That Wasn't",
    situation: "You packed business casual for Friday because you forgot what day it was. The email said 'Casual Friday — jeans and sneakers welcome!' What it didn't say: the CEO is visiting your office and is wearing an actual suit. He's always wearing a suit.",
    choiceA: { text: "Own the jeans. Confidence is a choice. You made it.", points: 7 },
    choiceB: { text: "Rush to the nearest store. Buy pants. Real ones.", points: 5 },
    resultA: "The CEO notices your jeans. He notices them hard. 'Love the casual vibe!' he says, in a tone that means 'this will be discussed in the next leadership meeting.' You survive but your manager gets a gentle nudge. You become 'the jeans guy.'",
    resultB: "You spend $127 on pants you'll wear once. You look great. The CEO compliments your 'sharp look.' Your wallet cries. Your reputation doesn't. You have nice pants now. This is what adulthood looks like.",
    tag: "work"
  }
];

export const getRandomScenarios = (count = 10) => {
  const shuffled = [...scenarios].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
