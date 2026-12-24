/* The Nilgiri Notebook — the slow plan, 30 Jan–21 Feb 2027.
   A planning estimate, not a set of confirmed bookings.
   Opening times and fares were checked in December 2026: confirm before you go. */

window.OOTY = {
  meta: {
    name: "The Nilgiri Notebook",
    volume: "Vol. 02",
    subtitle: "Ooty, in field notes",
    dates: "30 January – 21 February 2027",
    start: "2027-01-30",
    end: "2027-02-21",
    days: 23,
    nights: 22,
    guests: "Four of us",
    intro: "Twenty-three days, one car and four people who like a slow morning. Ooty first, then Coonoor, Kotagiri and Masinagudi — with two long road days at either end."
  },

  chapters: [
    {
      id: "I", name: "Up the ghat", color: "#5D7F96",
      lead: "The long climb from the plains, a night in Salem, then Mettupalayam's thirty-six hairpins and into the cold air of Ooty."
    },
    {
      id: "II", name: "The high country", color: "#4E846A",
      lead: "Six full days around Ooty: gardens, the highest peak, a lake morning, Pykara, the Avalanche forest safari, and one deliberately empty day."
    },
    {
      id: "III", name: "The tea side", color: "#7D9B69",
      lead: "Coonoor for six nights. Viewpoints, a tea factory, valley lanes and the little blue train on a Tuesday."
    },
    {
      id: "IV", name: "The quiet ridge", color: "#B05E43",
      lead: "Kotagiri for five nights. Kodanad, a shola forest, Catherine Falls and a lot of undecided afternoons."
    },
    {
      id: "V", name: "The foothills", color: "#A8864A",
      lead: "Down to warm Masinagudi for two nights and a morning at the Mudumalai safari counter."
    },
    {
      id: "VI", name: "The road home", color: "#5E687B",
      lead: "One night in Salem to break the drive, then the last 300 km back to Potheri."
    }
  ],

  bases: {
    salem: {
      name: "Salem", alt: "278 m", range: "20–31°C",
      climate: "Warm, plain air. The evening is for sleeping, not walking.",
      nights: "2 nights, split across the start and the end",
      shortlist: ["Grand Estancia, Salem", "Radisson Salem"],
      stayNote: "A clean room and a pool near the highway. Book direct; ask about parking and a family room."
    },
    ooty: {
      name: "Ooty", alt: "2,240 m", range: "8–20°C",
      climate: "Cold mornings, bright middays, mist after dark. Layers every day.",
      nights: "7 nights",
      shortlist: ["Delightz Inn Resorts", "Mountain Retreat — A Hill Country Resort", "Sterling Ooty Fern Hill"],
      stayNote: "Prioritise a heater, 24-hour hot water, parking and a separate bed for each child. Ask for a valley-facing room."
    },
    coonoor: {
      name: "Coonoor", alt: "1,850 m", range: "10–22°C",
      climate: "A little lower, a little softer. Mornings clear, afternoons misty.",
      nights: "6 nights",
      shortlist: ["Tea Nest by Nature Resorts", "The Xanadu", "Acres Wild"],
      stayNote: "Tea country views and quiet lanes. Addresses are vague — get a pin and directions before you lose signal."
    },
    kotagiri: {
      name: "Kotagiri", alt: "1,800 m", range: "10–22°C",
      climate: "Quiet, spread out, weather changes fast. Bring a layer even for the afternoon.",
      nights: "5 nights",
      shortlist: ["Teanest Nightingale by Nature Resorts", "Hanging Huts Resort", "Kotagiri Inn"],
      stayNote: "Not a town to rush. Ask the host to write down the lane name and a local contact."
    },
    masinagudi: {
      name: "Masinagudi", alt: "900 m", range: "14–28°C",
      climate: "Warmer, golden and close to the forest. Lighter clothes and closed shoes.",
      nights: "2 nights",
      shortlist: ["Jungle Hut, Bokkapuram", "Labdhi Resorts", "Safari Land Resort"],
      stayNote: "At the forest edge. Ask about the current safari gate and slot, and whether dinner is served in-house."
    }
  },

  photos: {
    train: {
      alt: "A blue and cream Nilgiri Mountain Railway train at Ketti station", label: "The little blue train, Ketti", credit: "A.M. Hurrell", license: "CC BY-SA 3.0",
      href: "https://commons.wikimedia.org/wiki/File:NMR_train_at_Ketti_05-02-26_75.jpeg"
    },
    town: {
      alt: "Ooty town spread out below a cloudy sky, seen from a high viewpoint", label: "Ooty from above", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/97682f71a1/"
    },
    needle: {
      alt: "A green ridge and distant hills from Needle Rock viewpoint", label: "Needle Rock", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/5646844a46/"
    },
    pykara: {
      alt: "Pykara waterfall spilling over a brown and green slope", label: "Pykara falls", credit: "Balu B", license: "CC0",
      href: "https://wordpress.org/photos/photo/450658d415/"
    },
    tea: {
      alt: "A field of bright green tea bushes", label: "Tea, Ooty", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/721683fc3f/"
    },
    rhodo: {
      alt: "Misty rhododendron leaves and pale flowers beside a hill road", label: "Rhododendron in the mist", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/362684fc08/"
    },
    lilies: {
      alt: "A close-up of vivid red Asiatic lilies", label: "Asiatic lilies, Botanical Garden", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/98768480c9/"
    },
    lilypads: {
      alt: "A pond densely covered with green lily pads", label: "The lily pond", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/9336849023/"
    },
    wetleaves: {
      alt: "Bright green leaves covered in rain drops", label: "Rain on the leaves", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/575683f607/"
    },
    succulent: {
      alt: "A pale green succulent rosette on a stem", label: "Aeonium, Botanical Garden", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/96268410c3/"
    },
    groundcover: {
      alt: "Low green ground cover with tiny pinkish leaves", label: "Ground cover, Ooty", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/804684bba7/"
    },
    flowers: {
      alt: "Small white flowers with yellow centres in a green garden", label: "Bidens, Love Dale", credit: "Bigul Malayi", license: "CC0",
      href: "https://wordpress.org/photos/photo/507653befa/"
    },
    kotagiri: {
      alt: "Kotagiri town and the hills behind it", label: "Kotagiri", credit: "Sudarshia", license: "CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Kotagiri_Town.jpg"
    },
    waterfall: {
      alt: "A broad waterfall tumbling over dark rocks into a green pool near Kotagiri", label: "A Kotagiri waterfall", credit: "navazp", license: "CC0",
      href: "https://wordpress.org/photos/photo/89365ba6eb/"
    },
    elephant: {
      alt: "A wild tusker standing among trees in Mudumalai", label: "Tusker, Mudumalai", credit: "Vasant944", license: "CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:A_majestic_young_tusker_-_Mudumalai.jpg"
    },
    family1: {
      alt: "The four of us outside a yellow-walled café on a previous trip", label: "The four of us", credit: "Family photograph", license: "Personal",
      href: ""
    },
    family2: {
      alt: "The four of us standing on a beach on a previous trip", label: "The four of us", credit: "Family photograph", license: "Personal",
      href: ""
    }
  },

  days: [
    {
      n: 1, date: "2027-01-30", ch: 0, title: "The long way up", km: 300, drive: "5–6 h",
      base: "salem", photo: "family1",
      sub: "An unhurried start before the hills. Three hundred kilometres of highway, one good breakfast, and an early night in Salem.",
      timeline: [
        { time: "06:00", name: "Leave Potheri", text: "Coffee and breakfast packed. Take the first stretch while the roads are quiet; the day is long enough.", q: "Potheri to Salem", tag: "Drive", tip: "About 5–6 hours door to door with two children. Add a twenty-minute break and mean it." },
        { time: "08:30", name: "Breakfast after Vellore", text: "A proper sit-down stop, not just biscuits in the car. Stretch, refill water, and check who needs the loo.", q: "Vellore, Tamil Nadu", tag: "Break", tip: "Keep it easy: a highway hotel or a familiar tiffin place. The next leg is the long one." },
        { time: "13:30", name: "Salem, slowly", text: "Check in, lunch, and a real nap. There is nothing else on the list today.", q: "Grand Estancia, Salem", tag: "Rest", tip: "Save the address and the parking instructions offline before you leave Potheri." },
        { time: "17:00", name: "A stretch of the legs", text: "An early-evening walk or a few laps of the pool, then an early dinner. Tomorrow starts at 7:30.", q: "Salem", tag: "Out", tip: "Keep the evening short and the lights out early — the ghat road is a morning job." }
      ],
      notes: [
        "Day one is the warmest day of the trip — about 20–31°C. Keep water and a spare shirt in the cabin.",
        "Fuel up in or near Salem this evening. Tomorrow’s climb starts straight after breakfast.",
        "No sightseeing today. The road is the plan."
      ],
      rain: "Skip the evening walk. Call ahead for an early dinner and make it a hotel night.",
      prompt: "What was the first sign that the hills were ahead?"
    },
    {
      n: 2, date: "2027-01-31", ch: 0, title: "Into the blue hills", km: 200, drive: "4–5 h",
      base: "ooty", photo: "town",
      sub: "Salem to Mettupalayam, then thirty-six hairpins up into the cold air. Today is for arriving, not for doing.",
      timeline: [
        { time: "07:30", name: "Leave Salem", text: "Breakfast at the hotel, car packed before seven. Mettupalayam is the gateway to the ghat road.", q: "Salem to Ooty", tag: "Drive", tip: "The road climbs 36 hairpins after Mettupalayam. Start before the fog and the traffic." },
        { time: "09:30", name: "Fuel and a pit stop", text: "Last reliable fuel before the climb — fill the tank at Mettupalayam. Bathroom break for everyone.", q: "Mettupalayam, Tamil Nadu", tag: "Stop", tip: "Don’t rely on the ghat’s small petrol pumps. Fill at the bottom." },
        { time: "12:00", name: "Up the ghat road", text: "Slow and steady. Pull into a bay only if you need a break; never turn around on a hairpin. Let the children watch the valley appear.", q: "Mettupalayam to Ooty", tag: "Drive", tip: "Fog can drop in seconds. Headlights on, horns ready, and let the Coonoor side come later." },
        { time: "14:00", name: "Ooty: check in", text: "Drop the bags, find the heater, put on a jumper and do nothing for an hour. The altitude will tell you how you feel.", q: "Ooty", tag: "Rest", tip: "At 2,240 m, let the kids take it easy today. Warm water, a snack and a nap do a lot." },
        { time: "17:30", name: "A first look", text: "If the afternoon has cleared, a short walk near the stay for the first view of the hills. If not, tea indoors.", q: "Ooty", tag: "Out", tip: "No long sightseeing. Save the gardens for tomorrow morning." }
      ],
      notes: [
        "Ooty sits at 2,240 m. Expect about 8–20°C in this season — and a cold evening.",
        "The road from Mettupalayam has 36 hairpins. Avoid driving it in the dark and avoid the last evening drive.",
        "Fill fuel at Mettupalayam. Card machines in ghat villages can be unreliable."
      ],
      rain: "Mist and drizzle are the weather here. Drive slowly, skip the first walk, and make it a chai afternoon.",
      prompt: "What was the first thing you saw above the mist?"
    },
    {
      n: 3, date: "2027-02-01", ch: 1, title: "First look at the gardens", km: 6, drive: "",
      base: "ooty", photo: "lilies",
      sub: "The Botanical Garden and the Rose Garden, split by a long lunch. No big drive, no rush — the first proper day in Ooty.",
      timeline: [
        { time: "09:00", name: "Government Botanical Garden", text: "Work slowly: the fern house, the glasshouse, then the tall trees and the lawns. Two hours is plenty for little legs.", q: "Government Botanical Garden, Ooty", tag: "Garden", tip: "Entry was around ₹30–50 for adults and ₹15 for children when checked in Dec 2026. Opens early; morning is calm." },
        { time: "12:00", name: "Rose Garden", text: "A short drive up and a hilly walk among the roses. Nobody minds if you only do half.", q: "Rose Garden, Ooty", tag: "Garden", tip: "Roughly 8:30–6:30. Card and camera charges may apply." },
        { time: "14:30", name: "Late lunch in Ooty", text: "The restaurants are busy at peak lunch hour. A late table is easier and the kids will have had a good wander.", q: "Ooty", tag: "Eat", tip: "Keep it near your stay; the afternoon will be lazy." },
        { time: "17:00", name: "Tea and the journal", text: "Back to the stay. This is the first ordinary evening of the trip. Open the notebook.", q: "Ooty", tag: "Rest", tip: "Write one line while it is still fresh." }
      ],
      notes: [
        "In January and February the garden is quiet and green, not the May flower-show carpet. That is the point.",
        "Weekend crowds arrive around noon. A weekday morning is calmer.",
        "The sun is strong even when the air is cold. Hats and sunscreen."
      ],
      rain: "The glasshouse and fern house are still a fine rainy morning. Otherwise swap in a café afternoon.",
      prompt: "Which tree did the kids want to climb?"
    },
    {
      n: 4, date: "2027-02-02", ch: 1, title: "Above the clouds", km: 35, drive: "",
      base: "ooty", photo: "rhodo",
      sub: "Doddabetta early, while the view is still ours. Then tea and a factory, an afternoon that belongs to nobody.",
      timeline: [
        { time: "07:30", name: "Doddabetta Peak", text: "The highest point of the Nilgiris, and usually clearest before ten. The last road is narrow — go early and go slowly.", q: "Doddabetta Peak, Ooty", tag: "View", tip: "Entry was ₹6 per adult when checked in Dec 2026; some boards show more. Under-fives are free." },
        { time: "10:30", name: "Tea Museum", text: "See the long machines work, learn how a leaf gets to your cup, then taste one. A gentle hour or two.", q: "Tea Museum, Ooty", tag: "Tea", tip: "Confirm the weekday tour timings at the counter; they can change." },
        { time: "13:00", name: "Lunch and a slow hour", text: "Nothing after lunch on purpose. Let everyone thaw out and rest.", q: "Ooty", tag: "Rest", tip: "" },
        { time: "17:00", name: "Charing Cross wander", text: "A little evening walk for a bookstore, warm socks or a second cup of chai.", q: "Charing Cross, Ooty", tag: "Out", tip: "Keep a layer in the car. The temperature drops as soon as the sun goes." }
      ],
      notes: [
        "Doddabetta is 2,637 m above the sea. Two layers and a windproof shell make it comfortable.",
        "If clouds swallow the view, try again on Day 8. Don’t force it.",
        "On the drive up, watch for cows, walkers and parked cars on tight bends."
      ],
      rain: "The peak will be in cloud. Swap: Tea Museum in the morning, try Doddabetta another clear morning.",
      prompt: "What could you see from the very top?"
    },
    {
      n: 5, date: "2027-02-03", ch: 1, title: "A lake morning", km: 5, drive: "",
      base: "ooty", photo: "lilypads",
      sub: "Boats while the lake is still calm, the odd little Thread Garden, and a quiet afternoon with nowhere to be.",
      timeline: [
        { time: "09:00", name: "Ooty Lake Boat House", text: "The lake is easiest in the morning. Put the kids in life jackets before boarding; the boat is extra on top of the park entry.", q: "Ooty Lake Boat House, Ooty", tag: "Lake", tip: "Boating ran about 9:00–5:30 when checked. Confirm the rate and whether boats are running at the counter. Weekends are busy." },
        { time: "11:00", name: "Thread Garden", text: "Small, quirky and indoors: flowers stitched entirely from thread. Half an hour is all it needs.", q: "Thread Garden, Ooty", tag: "Indoors", tip: "Near the lake. Good if the wind picks up." },
        { time: "12:30", name: "Lunch", text: "Somewhere near the lake or your stay. Don’t fight for a table at the boat house.", q: "Ooty", tag: "Eat", tip: "Carry drinking water; the lake side gets sunny by noon." },
        { time: "15:30", name: "Deer Park", text: "A gentle walk in the afternoon; an easy way to spend an hour with the children.", q: "Deer Park, Ooty", tag: "Out", tip: "Confirm gate time at your stay. Do not feed the animals." }
      ],
      notes: [
        "Boats and the lake go quiet by noon. An early start is the whole trick.",
        "If boats are stopped for weather, keep the lakeside walk and go straight to Thread Garden.",
        "Ooty Lake closes its boat counter before dusk — do not make it an evening plan."
      ],
      rain: "Skip the boats. Thread Garden and a long lunch make a fine rainy morning.",
      prompt: "What did the water sound like?"
    },
    {
      n: 6, date: "2027-02-04", ch: 1, title: "The Pykara day", km: 70, drive: "1½ h each way",
      base: "ooty", photo: "pykara",
      sub: "Waterfall, lake, pines. A small loop north of Ooty that earns a whole day by taking it slowly.",
      timeline: [
        { time: "07:30", name: "Leave for Pykara", text: "About 22 km from Ooty. Go straight through; the road climbs and twists, so start before the tour buses.", q: "Ooty to Pykara", tag: "Drive", tip: "Narrow roads — drive in daylight and keep an eye on the bends." },
        { time: "08:30", name: "Pykara Falls", text: "A short walk to the viewing point. The water can be strong in these months; stay behind the rail.", q: "Pykara Falls", tag: "Fall", tip: "Check the viewpoint is open. Wear shoes with grip, not flip-flops." },
        { time: "10:00", name: "Pykara Lake", text: "The lake now opens at 10:00 and closes at 16:00 (November 2026 court change). Petrol boats are gone; only a handful of electric boats remain. Treat boating as a bonus.", q: "Pykara Lake", tag: "Lake", tip: "Confirm boating on the day. If it is off, the lake shore is still worth the drive." },
        { time: "12:30", name: "Lunch by the lake", text: "Carry a packed lunch or rely on simple roadside snacks. There are not many proper restaurants out here.", q: "Pykara", tag: "Eat", tip: "Pack sandwiches, fruit and a thermos from Ooty before leaving." },
        { time: "14:30", name: "Pine forest and 9th Mile", text: "On the way back: a stop in the pines, and the old 9th Mile shooting point if the day is still bright.", q: "Pine Forest, Ooty", tag: "Forest", tip: "Do not pluck flowers or wander far from the trail. Roads are small." },
        { time: "16:30", name: "Back in Ooty", text: "Chai, warmth and a game of cards. You earned the slow evening.", q: "Ooty", tag: "Rest", tip: "" }
      ],
      notes: [
        "Pykara is a half-day loop. Leave before 8 and you will be home for a late tea.",
        "Carry food and water. Limited restaurants, and the good tables fill fast.",
        "The lake now closes an hour earlier and has very few boats. Check at the gate; don’t promise a boat to the kids."
      ],
      rain: "Mist and rain make the falls dramatic, but the lake may not run boats. Still worth it for the drive.",
      prompt: "Where did the mist go?"
    },
    {
      n: 7, date: "2027-02-05", ch: 1, title: "Avalanche, by forest bus", km: 60, drive: "1 h each way",
      base: "ooty", photo: "wetleaves",
      sub: "A forest morning that starts at the checkpost. Private cars stop there; the Forest Department takes you the rest of the way.",
      timeline: [
        { time: "06:30", name: "Leave for Avalanche", text: "About 28 km to the checkpost. Arrive early; the safari queue builds quickly.", q: "Ooty to Avalanche", tag: "Drive", tip: "Take the car seat and IDs. The road is narrow in places." },
        { time: "08:00", name: "Forest safari", text: "Park at the checkpost and buy the safari ticket at the counter. A forest jeep or minibus takes you around for about two hours via the shola, the temple and the lake edge.", q: "Avalanche Lake, Ooty", tag: "Safari", tip: "Private vehicles are not allowed beyond the checkpost. Tickets are first-come and same-day. Carry original photo ID for all four." },
        { time: "11:30", name: "Back at the checkpost", text: "Dust off, stretch and go back to Ooty slowly.", q: "Avalanche", tag: "Drive", tip: "" },
        { time: "12:30", name: "Late lunch and long rest", text: "The afternoon is intentionally empty. The air here is even colder; keep a jumper handy.", q: "Ooty", tag: "Rest", tip: "" }
      ],
      notes: [
        "Avalanche is a safari, not a do-it-yourself drive. All four original IDs are needed.",
        "The forest department can stop the safari for weather or for forest work. Have a plan B ready.",
        "No feeding animals, no stepping off the jeep except where the guide says."
      ],
      rain: "Forest trips usually pause in heavy rain. Swap for an Ooty town morning; try again only if it clears.",
      prompt: "What did the forest smell like?"
    },
    {
      n: 8, date: "2027-02-06", ch: 1, title: "A day with no plan", km: 25, drive: "",
      base: "ooty", photo: "succulent",
      sub: "Market, laundry, cards and a second chance at the view. The unplanned day is what makes the next six possible.",
      timeline: [
        { time: "08:30", name: "A slow breakfast", text: "No alarm. Tea, toast and a look out of the window to see what the weather is doing.", q: "Ooty", tag: "Rest", tip: "" },
        { time: "10:30", name: "Ooty market and town", text: "Fruit, eucalyptus oil, the tiny shops around Charing Cross. No mission; follow the children.", q: "Ooty Municipal Market", tag: "Out", tip: "Cash helps in the small shops. A cloth bag is useful." },
        { time: "13:00", name: "Wherever looks friendly", text: "Lunch in town. Let the kids choose.", q: "Ooty", tag: "Eat", tip: "" },
        { time: "15:30", name: "Laundry and rest", text: "Wash clothes, nap, play cards. The hill air is slow to dry things, so start early.", q: "Ooty", tag: "Rest", tip: "" },
        { time: "17:30", name: "If the peak was cloudy", text: "Take the second chance at Doddabetta if Day 4 was blanketed. Late afternoon can clear just as fast as morning.", q: "Doddabetta Peak, Ooty", tag: "View", tip: "Optional. If the cloud is sitting on the peak, skip it." }
      ],
      notes: [
        "Reset day — it protects the rest of the trip.",
        "Reconfirm tomorrow’s drive and the Coonoor stay. Fill up tonight if it is convenient.",
        "This is when the washing gets done. Ask the stay for a drying rack."
      ],
      rain: "A perfect day for laundry, a café and a long game of cards.",
      prompt: "What was the best thing you ate in Ooty?"
    },
    {
      n: 9, date: "2027-02-07", ch: 2, title: "Down the road to Coonoor", km: 20, drive: "45 min",
      base: "coonoor", photo: "tea",
      sub: "Only twenty kilometres, but a whole different weather. Drop your bags, find a bakery, and let Coonoor do the rest.",
      timeline: [
        { time: "08:30", name: "Slow Ooty breakfast", text: "Do not pack the car before breakfast. The next place is close.", q: "Ooty", tag: "Rest", tip: "" },
        { time: "10:30", name: "Ooty to Coonoor", text: "About 20 km and 36 hairpins. Short, but not fast. Leave before the midday mist thickens.", q: "Ooty to Coonoor", tag: "Drive", tip: "Stop for a view only in a designated bay. Watch for buses on the bends." },
        { time: "12:00", name: "Check in at Coonoor", text: "Coonoor is a little lower and softer. Lunch near the stay and let the kids explore the garden.", q: "Coonoor", tag: "Rest", tip: "Coonoor is at about 1,850 m — still cool. You have six nights, so no rush." },
        { time: "15:30", name: "Coonoor town walk", text: "Find the bakery, the fruit stall and a tea shop. This is the afternoon’s whole assignment.", q: "Coonoor", tag: "Out", tip: "Buy a bag of local tea and a box of something warm from the bakery." }
      ],
      notes: [
        "The Ooty–Coonoor road has 36 hairpins. It is a short drive; give it time.",
        "Six nights here. Don’t rush a single sight today.",
        "Ask your host about the tea factories and for an honest driver contact."
      ],
      rain: "Sit by the window, unpack and enjoy the mist. The views can wait.",
      prompt: "What changed as we came down a little?"
    },
    {
      n: 10, date: "2027-02-08", ch: 2, title: "The edge of the plateau", km: 45, drive: "local",
      base: "coonoor", photo: "town",
      sub: "Three viewpoints and a park. Go early; by afternoon the clouds will have eaten the hills.",
      timeline: [
        { time: "07:30", name: "Dolphin’s Nose", text: "A cliff edge and a huge view over the plains. Catch it before the cloud builds — this is not a midday stop.", q: "Dolphin's Nose, Coonoor", tag: "View", tip: "Last lane is narrow. Park where told; the short walk is uneven." },
        { time: "10:30", name: "Lamb’s Rock", text: "A short drive for another wide view and a cup of tea from the small stalls.", q: "Lamb's Rock, Coonoor", tag: "View", tip: "Roads are tight. If parking looks impossible, ask your stay for a local driver." },
        { time: "13:00", name: "Lunch in Coonoor", text: "Back into town for lunch; you will have earned it.", q: "Coonoor", tag: "Eat", tip: "Try the local bakeries — ask what is fresh." },
        { time: "15:30", name: "Sim’s Park", text: "A hilly old park with a glasshouse and trees from everywhere. An hour’s slow wander.", q: "Sim's Park, Coonoor", tag: "Garden", tip: "Check the gate fee and closing time at the entrance." }
      ],
      notes: [
        "Do the viewpoints first. Cloud wipes them out by noon.",
        "These lanes are narrow; a local driver can be the cheaper and calmer option.",
        "The temperature drops quickly when the sun goes. Back before dark."
      ],
      rain: "Skip the viewpoints. Sim’s Park in a drizzle is lovely; or find an early tea shop.",
      prompt: "What was visible when the cloud cleared?"
    },
    {
      n: 11, date: "2027-02-09", ch: 2, title: "The little blue train", km: 0, drive: "On rails",
      base: "coonoor", photo: "train",
      sub: "Two train tickets, one train ride, no driving. Coonoor to Ooty and back through the little stations and the blue-green valley.",
      timeline: [
        { time: "09:50", name: "Walk to Coonoor station", text: "Be on the platform twenty minutes early. Today is the 10:40 train 56136 — Coonoor to Ooty.", q: "Coonoor Railway Station", tag: "Train", tip: "Book four seats in advance on IRCTC. One of the two sides has the valley — window seats are worth the fuss." },
        { time: "10:40", name: "Up to Ooty", text: "A 75-minute climb through Ketti and Lovedale. Watch for the tea slopes, the stone bridges and the people at every little stop.", q: "Nilgiri Mountain Railway, Coonoor", tag: "Train", tip: "Keep the tickets. The railway is a UNESCO World Heritage site. Trains can lag; don’t plan a tight lunch." },
        { time: "12:15", name: "Lunch near Ooty station", text: "A one-hour window — stay close to the station. Sandwiches or a quick lunch work best.", q: "Ooty Railway Station", tag: "Eat", tip: "Save the restaurant list for another day." },
        { time: "14:00", name: "Ooty to Coonoor — 56137", text: "The same line backward, another 75 minutes. Cross your fingers for window seats again.", q: "Ooty Railway Station", tag: "Train", tip: "Departs 14:00. If this train is cancelled, a taxi will get you back in 45 minutes." },
        { time: "15:30", name: "Tea at the stay", text: "Back in Coonoor with the rest of the day your own.", q: "Coonoor", tag: "Rest", tip: "" }
      ],
      notes: [
        "Book IRCTC early: Coonoor→Ooty 56136 (10:40–11:55) and Ooty→Coonoor 56137 (14:00–15:05) on Tuesday 9 February.",
        "The full Mettupalayam→Ooty climb leaves at 07:10 and takes nearly five hours. It is another day, not this one.",
        "The winter specials run on Friday/Sunday and Saturday/Monday — not our Tuesday. Regular services run daily.",
        "The line reopened in November 2026 after a landslide; check IRCTC on the morning too."
      ],
      rain: "The train runs through rain too — take a light jacket for the open windows. If cancelled, take a taxi.",
      prompt: "Which part of the journey did the kids love most?"
    },
    {
      n: 12, date: "2027-02-10", ch: 2, title: "In the tea", km: 35, drive: "",
      base: "coonoor", photo: "groundcover",
      sub: "A factory visit, a lane through the tea, and an afternoon looking at the valley.",
      timeline: [
        { time: "09:30", name: "Highfield Tea Factory", text: "A short factory visit and a tasting. Look at the machines, then the leaves, then the cup.", q: "Highfield Tea Factory, Coonoor", tag: "Tea", tip: "Confirm slots at the gate or with your host the day before. Tours can stop on holidays." },
        { time: "11:30", name: "A tea estate lane", text: "Take the lane beside the estate, slowly. Ask before walking into a plantation — it is somebody’s farm.", q: "Coonoor", tag: "Walk", tip: "Bright green tea is lovely; the grey stone paths can be slippery." },
        { time: "13:00", name: "Lunch", text: "A slow lunch; then about an hour of nothing.", q: "Coonoor", tag: "Eat", tip: "" },
        { time: "15:00", name: "Ketti Valley viewpoint", text: "A wide view over Coonoor and the valley. Morning is better for light, but it is still quietly grand.", q: "Ketti Valley View Point", tag: "View", tip: "A short drive; combine it with a tea stop." }
      ],
      notes: [
        "Factory tours may be off on holidays; ask the day before.",
        "Buy only what you will drink. One nice tea beats three souvenir tins.",
        "Tea leaves: get the broken-leaf CTC for chai and a small whole-leaf for the evenings."
      ],
      rain: "Tea tasting and a café are perfect rain plans. Skip the viewpoint.",
      prompt: "What does Coonoor smell like?"
    },
    {
      n: 13, date: "2027-02-11", ch: 2, title: "A Ketti kind of afternoon", km: 30, drive: "",
      base: "coonoor", photo: "flowers",
      sub: "No big sights. Ketti station, the valley road, and a slow lane in Wellington.",
      timeline: [
        { time: "09:00", name: "Ketti station & valley", text: "The 10:40 from Coonoor comes through mid-morning. Catch it if you are early, or just stand on the little platform and watch the valley.", q: "Ketti Railway Station, Coonoor", tag: "View", tip: "Do not walk on the tracks. The curves and the station give the view for free." },
        { time: "12:00", name: "Lunch", text: "Back in town or a café near the stay.", q: "Coonoor", tag: "Eat", tip: "" },
        { time: "14:30", name: "A lane in Wellington", text: "A slow wander through the cantonment lanes. Wellington has old buildings and quiet trees, not a checklist of sights.", q: "Wellington, Coonoor", tag: "Walk", tip: "This is a working cantonment — do not expect to enter the college grounds." },
        { time: "16:30", name: "Rest and pack a little", text: "Put things out for Kotagiri now. It is only an hour away, but nobody wants to pack in a hurry.", q: "Coonoor", tag: "Rest", tip: "" }
      ],
      notes: [
        "No big sights today: the valley is the sight.",
        "Wellington’s roads are narrow — park where it is legal or leave the car behind.",
        "Ask your host for a good tea seller if the factory shop was expensive."
      ],
      rain: "Stay in with a book, or take the train just for the fun of it. No pressure.",
      prompt: "What did you hear when we stopped the car?"
    },
    {
      n: 14, date: "2027-02-12", ch: 2, title: "Nothing, by design", km: 10, drive: "",
      base: "coonoor", photo: "lilypads",
      sub: "Market, a long lunch, the laundry. The last Coonoor day is deliberately almost empty.",
      timeline: [
        { time: "08:30", name: "Long breakfast", text: "Take your time. The mist will be gone by nine.", q: "Coonoor", tag: "Rest", tip: "" },
        { time: "10:30", name: "Coonoor market", text: "Fruit, vegetables, spices and a bakery for the road. A good place to buy tea for the folks back home.", q: "Coonoor Market", tag: "Out", tip: "Bring small change and a cloth bag." },
        { time: "12:30", name: "Last Coonoor lunch", text: "Pick the place you have liked most. Order the thing you kept meaning to try.", q: "Coonoor", tag: "Eat", tip: "" },
        { time: "15:00", name: "Laundry, pack, and tea", text: "Fold the clothes, line up the chargers, and put the ticket printout at the top of the bag.", q: "Coonoor", tag: "Rest", tip: "" }
      ],
      notes: [
        "Tomorrow is a short drive. Leave an easy day for everyone.",
        "Reconfirm the Kotagiri stay and get written directions. Some addresses vanish in the mist.",
        "Call the tea factory or your next stay so the children have a hello waiting."
      ],
      rain: "A perfect day to stay put, by design.",
      prompt: "What will you miss about Coonoor?"
    },
    {
      n: 15, date: "2027-02-13", ch: 3, title: "The quiet ridge", km: 27, drive: "1 h",
      base: "kotagiri", photo: "kotagiri",
      sub: "Coonoor to Kotagiri, a short drive across the ridge. The hills get quieter, the roads narrower, the days slower.",
      timeline: [
        { time: "09:30", name: "Leave for Kotagiri", text: "About 27 km. Stop at a designated viewpoint if the morning is clear.", q: "Coonoor to Kotagiri", tag: "Drive", tip: "Check the route at your stay; do not trust a short cut that looks like a driveway." },
        { time: "11:00", name: "Check in at Kotagiri", text: "Settle in, lunch, breathe. You have five nights, so the ridge can wait.", q: "Kotagiri", tag: "Rest", tip: "Ask for the lane name in writing and a phone number until you know the roads." },
        { time: "15:00", name: "Kotagiri market", text: "Small, friendly, real. Tea, vegetables, bread — and a shopkeeper who knows exactly which road goes where.", q: "Kotagiri Market", tag: "Out", tip: "Most shops see you before you ask. Take your time." }
      ],
      notes: [
        "Kotagiri addresses are lanes, not numbers. Save directions and a pin offline.",
        "It is quieter and cooler than Coonoor. An extra layer lives in the car now.",
        "There is no need to fill every afternoon. Five nights is a lot of afternoon."
      ],
      rain: "Mist is part of the deal. Stay in, unpack and watch it roll past the window.",
      prompt: "What does the quiet sound like?"
    },
    {
      n: 16, date: "2027-02-14", ch: 3, title: "At the edge of the Mysore road", km: 40, drive: "1 h round trip",
      base: "kotagiri", photo: "tea",
      sub: "Kodanad before breakfast, then whatever the day wants. There is a reason for five nights here.",
      timeline: [
        { time: "07:30", name: "Kodanad Viewpoint", text: "Sixteen kilometres from Kotagiri, looking across the Moyar gorge. Free, open roughly 7–6, and clearest early.", q: "Kodanad Viewpoint, Kotagiri", tag: "View", tip: "The last stretch is narrow. Park at the viewpoint and walk the last bit." },
        { time: "11:00", name: "Back for lunch", text: "The light will be harder now, and the crowds will have found the viewpoint. Come back to the ridge.", q: "Kotagiri", tag: "Eat", tip: "" },
        { time: "13:30", name: "A slow afternoon", text: "Nap, read, let the children run around the garden. No plans until tea.", q: "Kotagiri", tag: "Rest", tip: "" },
        { time: "16:30", name: "Tea, in view", text: "A cup of something hot on the ridge. The weather will change twice before dinner.", q: "Kotagiri", tag: "Rest", tip: "" }
      ],
      notes: [
        "Kodanad is best before ten. The viewpoint is free; the lane is narrow.",
        "Weekends are busier. A weekday morning is easy.",
        "Wear sturdy shoes for the short rocks at the viewpoint."
      ],
      rain: "If the view is socked in, come back before breakfast another morning. That is what five nights are for.",
      prompt: "What was the best view today?"
    },
    {
      n: 17, date: "2027-02-15", ch: 3, title: "Under the shola", km: 30, drive: "1 h round trip",
      base: "kotagiri", photo: "wetleaves",
      sub: "Longwood Shola in the morning: montane evergreen forest, a guide, and birds you hear before you see.",
      timeline: [
        { time: "07:30", name: "Longwood Shola", text: "A guided walk in a 116-hectare evergreen forest. The forest department allows visitors 7–4; a guide and permit were ₹150–300 when checked.", q: "Longwood Shola, Kotagiri", tag: "Forest", tip: "Ask your stay or the forest office a day ahead. Visitor numbers can be limited. Wear closed shoes." },
        { time: "12:30", name: "Lunch", text: "You will be ready for it. A long one.", q: "Kotagiri", tag: "Eat", tip: "" },
        { time: "14:30", name: "Elk Falls", text: "A small fall about 8 km from town, open 7–5. If everyone is tired, this is the one to skip.", q: "Elk Falls, Kotagiri", tag: "Fall", tip: "Check the state of the path at the gate. A view from the top is enough." }
      ],
      notes: [
        "Longwood Shola is a forest, not a park: no plastic, no noise, no wandering off the trail.",
        "Ask a day ahead about the guide, permit and whether the walk is running.",
        "The forest is damp even when the town is dry. Carry a light rain shell."
      ],
      rain: "Shola walks may be off after heavy rain. Swap for a book and a fire.",
      prompt: "How many birds did you hear but not see?"
    },
    {
      n: 18, date: "2027-02-16", ch: 3, title: "Chasing Catherine", km: 30, drive: "30 min each way",
      base: "kotagiri", photo: "waterfall",
      sub: "Catherine Falls from the top, a tea lane on the way back, and a long late lunch. The viewpoint is the point.",
      timeline: [
        { time: "08:30", name: "Catherine Falls viewpoint", text: "An early short drive. The double cascade is roughly 250 ft tall. Use the top viewpoint; do not take small children down the steep, unmarked path to the base.", q: "Catherine Falls, Kotagiri", tag: "Fall", tip: "Access and entry vary — some places mention ₹15. The lower trail can be slippery. Ask at the entrance." },
        { time: "11:30", name: "A tea estate lane", text: "Ask locally before walking on a plantation. A public lane with tea on either side is enough.", q: "Kotagiri", tag: "Walk", tip: "Do not enter private land or tea without permission." },
        { time: "13:30", name: "Lunch", text: "A long lunch. Let the children choose dessert.", q: "Kotagiri", tag: "Eat", tip: "" },
        { time: "15:30", name: "Rest and pack tea", text: "Start thinking about the move to Masinagudi tomorrow. Keep the bags light.", q: "Kotagiri", tag: "Rest", tip: "" }
      ],
      notes: [
        "The base path is steep and unmarked. With young children, the top viewpoint is plenty.",
        "Water flow depends on the season. Ask beforehand, and enjoy whatever is there.",
        "Take binoculars. The drive is half the treat."
      ],
      rain: "Skip the viewpoint. Try tomorrow morning or just enjoy the clouds.",
      prompt: "What did the waterfall sound like?"
    },
    {
      n: 19, date: "2027-02-17", ch: 3, title: "A last quiet morning", km: 10, drive: "",
      base: "kotagiri", photo: "flowers",
      sub: "Market, laundry, a bench with a view. The last day on the ridge is for saying goodbye to it.",
      timeline: [
        { time: "09:30", name: "Kotagiri market, slowly", text: "Fruit for the drive, tea for home, and the last of the small errands.", q: "Kotagiri Market", tag: "Out", tip: "Bring the shopping bag. You will end up with more tea than you planned." },
        { time: "11:30", name: "Lunch", text: "Whatever you have liked best. Order the soup.", q: "Kotagiri", tag: "Eat", tip: "" },
        { time: "15:30", name: "A lane, a bench, a sunset", text: "Nowhere special. Say goodbye to the ridge.", q: "Kotagiri", tag: "View", tip: "Keep an eye on the time; nobody wants the last drive in the dark." }
      ],
      notes: [
        "Top up fuel before tomorrow. Kotagiri to Masinagudi is about 2–2.5 hours with bends.",
        "Reconfirm the safari gate and start time with your stay tonight.",
        "The next base is warmer — keep the layers accessible, not buried."
      ],
      rain: "A slow indoor day. The hills do not mind.",
      prompt: "What did you learn about the Nilgiris this week?"
    },
    {
      n: 20, date: "2027-02-18", ch: 4, title: "The road down to the plains", km: 68, drive: "2–2.5 h",
      base: "masinagudi", photo: "needle",
      sub: "Over Ooty and down through Gudalur. The air gets warmer, the birds get louder, and the forest is suddenly not a day trip.",
      timeline: [
        { time: "08:00", name: "Kotagiri to Masinagudi", text: "About 68 km, 2–2.5 hours via Ooty and Gudalur. Leave early; the road climbs before it drops.", q: "Kotagiri to Masinagudi", tag: "Drive", tip: "Eat breakfast before leaving. Carry water in the car." },
        { time: "09:30", name: "Needle Rock viewpoint", text: "A fifteen-minute stop if the clouds allow. It puts the whole range in one view.", q: "Needle Rock View Point, Gudalur", tag: "View", tip: "Entry and parking may be small. If cloud sits on it, don’t wait." },
        { time: "12:30", name: "Check in at Masinagudi", text: "You are about 900 m above the sea now — warm air, different birds, same people. Lunch and rest.", q: "Masinagudi", tag: "Rest", tip: "Change into lighter clothes. The nights are still pleasant." },
        { time: "16:30", name: "Meet the forest edge", text: "A short walk around the stay with your eyes open. Deer, langurs and peacocks are the usual neighbours.", q: "Masinagudi", tag: "Out", tip: "Do not feed animals. Keep the children close after dusk." }
      ],
      notes: [
        "Masinagudi is warmer and lower. Swap the winter layers for a light jacket after dark.",
        "Do not drive after sunset on the forest road — animals use it too. Stay in and eat early.",
        "Ask your stay about the exact safari gate, current timings and whether bookings are counter-only."
      ],
      rain: "Leave earlier. Ghat rain can turn two hours into three. Eat lunch at the stay.",
      prompt: "What did the air feel like when we came down?"
    },
    {
      n: 21, date: "2027-02-19", ch: 4, title: "A forest morning", km: 20, drive: "",
      base: "masinagudi", photo: "elephant",
      sub: "The Mudumalai safari counter early, a bus or jeep into the forest, then a large breakfast and nothing at all.",
      timeline: [
        { time: "06:00", name: "Mudumalai safari counter", text: "Arrive 30–60 minutes before the first safari. Tickets are bought at the counter; there is no reliable official online portal. Carry original photo IDs for all four.", q: "Mudumalai Tiger Reserve Safari", tag: "Safari", tip: "Do not buy from a random website. Ask your stay which gate and slot are running today." },
        { time: "07:00", name: "Into the forest", text: "A forest department bus or jeep for about an hour and a half. Early light is best. No guarantees, but that is part of it.", q: "Mudumalai Tiger Reserve", tag: "Safari", tip: "No feeding animals, no getting off the vehicle, no asking for off-road detours." },
        { time: "10:00", name: "Back for a big breakfast", text: "You will be hungry. Eat slowly, then sleep for ten minutes or an hour.", q: "Masinagudi", tag: "Eat", tip: "" },
        { time: "15:00", name: "Rest, pool, a drop of the forest", text: "Stay near the stay. The afternoon is for slow things.", q: "Masinagudi", tag: "Rest", tip: "" }
      ],
      notes: [
        "Safari timings and gates vary. Check at the counter or with your stay the evening before.",
        "The forest department can suspend safaris in rain. Ask for an alternative, not a promise.",
        "Original ID for every guest; a photocopy may not be accepted."
      ],
      rain: "Safaris usually pause in heavy rain. Use the rest day; if there is time, try the next morning.",
      prompt: "What animal did you hope to see? Did you?"
    },
    {
      n: 22, date: "2027-02-20", ch: 5, title: "The winding-down road", km: 255, drive: "5–6 h",
      base: "salem", photo: "family2",
      sub: "The long drive back out of the hills, with a last chai and an early night in Salem.",
      timeline: [
        { time: "08:00", name: "Leave Masinagudi", text: "About 255 km back to Salem, climbing over the hills first and then the plain. Leave early and break for lunch.", q: "Masinagudi to Salem", tag: "Drive", tip: "Fill fuel at Gudalur or Ooty before the long stretch. Avoid night driving on the ghat." },
        { time: "11:30", name: "One last chai", text: "Stop at your favourite tea stall if parking allows. This is the goodbye cup.", q: "Ooty", tag: "Break", tip: "Keep it short; the second half is the longer one." },
        { time: "14:30", name: "Salem", text: "Check in, wash the road off, simple dinner. There is nothing else to do.", q: "Grand Estancia, Salem", tag: "Rest", tip: "Dry wet clothes if there are any. Pack tomorrow’s snacks tonight." }
      ],
      notes: [
        "No sightseeing. The agenda is home, eventually.",
        "The first hour out of Masinagudi is slow; do not set a tight lunch reservation.",
        "A calm hotel night makes the last day easy."
      ],
      rain: "Leave extra margin for the ghat in rain. Fog on the top stretch lasts.",
      prompt: "What will you remember first?"
    },
    {
      n: 23, date: "2027-02-21", ch: 5, title: "Home, with tea in our bags", km: 300, drive: "5–6 h",
      base: "salem", photo: "family1",
      sub: "Salem to Potheri. Breakfast on the road, home by lunch. The trip is not over until the engine is off.",
      timeline: [
        { time: "07:30", name: "Leave Salem", text: "About 300 km. The highway will do most of the work; your job is to not hurry.", q: "Salem to Potheri", tag: "Drive", tip: "Pack tomorrow’s lunch? No: stop for a proper breakfast." },
        { time: "11:30", name: "Breakfast near Krishnagiri", text: "A real sit-down breakfast with coffee and a stretch. The last break before the city.", q: "Krishnagiri, Tamil Nadu", tag: "Break", tip: "Fill fuel if you are below a quarter tank. Keep water in the car." },
        { time: "13:30", name: "Home", text: "Unpack. Put the tea in the kitchen. Leave the suitcases on the floor until tomorrow.", q: "Potheri", tag: "Home", tip: "Take the kids’ shoes off at the door. Hug everybody." }
      ],
      notes: [
        "Drive carefully; the trip is not over until the engine is off.",
        "Finish this page. Then turn back to Day 1 and read it again.",
        "Transfer the diary to the family field books. This is Volume 02."
      ],
      rain: "Take it slow. There is no reason to hurry home.",
      prompt: "Write the last line of this volume."
    }
  ],

  money: {
    total: 224400,
    items: [
      { name: "Stays", sub: "22 nights · an allowance, not a quote", amount: 136500, color: "#B05E43" },
      { name: "Fuel", sub: "about 1,650 km with local running", amount: 15000, color: "#5D7F96" },
      { name: "Tolls & parking", sub: "the unglamorous essentials", amount: 3500, color: "#7D9B69" },
      { name: "Food", sub: "23 days × ₹1,800 for four", amount: 41400, color: "#A8864A" },
      { name: "Entries, boats & train", sub: "NMR, safaris, garden gates", amount: 16000, color: "#4E846A" },
      { name: "Buffer", sub: "the unplanned bits", amount: 12000, color: "#5E687B" }
    ],
    stays: [
      { name: "Salem", when: "30 Jan", nights: 1, amount: 4500 },
      { name: "Ooty", when: "31 Jan–7 Feb", nights: 7, amount: 45500 },
      { name: "Coonoor", when: "7–13 Feb", nights: 6, amount: 42000 },
      { name: "Kotagiri", when: "13–18 Feb", nights: 5, amount: 27500 },
      { name: "Masinagudi", when: "18–20 Feb", nights: 2, amount: 13000 },
      { name: "Salem", when: "20 Feb", nights: 1, amount: 4000 }
    ],
    note: "Rough numbers to plan by, in rupees for the whole family. Stays are a nightly allowance of roughly ₹4,000–7,000; rooms and season rates will move it. Nothing is booked yet. The buffer is part of the plan, not a failure."
  },

  lists: [
    {
      id: "book", name: "Book the beds", lead: "Before everything else. Ask direct and get the written rate.",
      items: [
        { id: "b1", t: "Salem, 30 Jan", d: "1 night — Grand Estancia or Radisson Salem" },
        { id: "b2", t: "Ooty, 31 Jan–7 Feb", d: "7 nights — Delightz Inn, Mountain Retreat or Sterling Fern Hill" },
        { id: "b3", t: "Coonoor, 7–13 Feb", d: "6 nights — Tea Nest, The Xanadu or Acres Wild" },
        { id: "b4", t: "Kotagiri, 13–18 Feb", d: "5 nights — Teanest Nightingale, Hanging Huts or Kotagiri Inn" },
        { id: "b5", t: "Masinagudi, 18–20 Feb", d: "2 nights — Jungle Hut, Labdhi Resorts or Safari Land" },
        { id: "b6", t: "Salem, 20 Feb", d: "1 night — same shortlist" },
        { id: "b7", t: "Ask for: heater, 24-hour hot water, parking, family room", d: "Every hill stay. Confirm and keep the message." }
      ]
    },
    {
      id: "travel", name: "Book the travel", lead: "The two things that cannot wait until you arrive.",
      items: [
        { id: "t1", t: "NMR: 4 seats, Tue 9 Feb", d: "Coonoor→Ooty 56136 (10:40) and Ooty→Coonoor 56137 (14:00). Book on IRCTC." },
        { id: "t2", t: "Mudumalai safari: ask the gate rule", d: "Counter-only, first-come. Your stay can tell you the current gate and slot." },
        { id: "t3", t: "Original photo IDs for all four", d: "Needed for Avalanche forest safari and Mudumalai." },
        { id: "t4", t: "Recheck opening days", d: "Tea factory, boat house and botanical garden — a day before each." }
      ]
    },
    {
      id: "car", name: "For the car", lead: "One service, one tank, zero drama on the hairpins.",
      items: [
        { id: "c1", t: "Service and fluids before 29 Jan", d: "Brakes, coolant, oil and a proper look underneath." },
        { id: "c2", t: "Tyres, spare, jack and pressure", d: "The ghat has few places to stop. The spare must be real." },
        { id: "c3", t: "Wipers, battery, lights", d: "Mist, rain and an early drive home." },
        { id: "c4", t: "Full tank before Mettupalayam", d: "And top up at Mettupalayam before the climb on Day 2." },
        { id: "c5", t: "Child seats, motion-sickness kit, snacks", d: "Pack these where an adult can reach them without stopping." }
      ]
    },
    {
      id: "pack", name: "Pack the layers", lead: "The Nilgiris in February is not a beach. It is also not a blizzard.",
      items: [
        { id: "p1", t: "Fleece, jumper, windproof shell for everyone", d: "Layers you can shed by 11am and need again by 5pm." },
        { id: "p2", t: "Rain jackets and an umbrella", d: "One good shell beats a wet blanket." },
        { id: "p3", t: "Warm pyjamas and cosy socks", d: "Ooty nights are cold; heating is not guaranteed." },
        { id: "p4", t: "Shoes that can get wet and grip", d: "Not flip-flops for the falls, viewpoints and forest." },
        { id: "p5", t: "Sunscreen, lip balm, moisturiser", d: "High sun, dry air." },
        { id: "p6", t: "First-aid kit and regular medicines", d: "Plus ORS and a thermometer." },
        { id: "p7", t: "IDs and booking screenshots offline", d: "One folder; one screen; no searching for signal." },
        { id: "p8", t: "Thermos, water, dry snacks", d: "The Pykara day has few restaurants." },
        { id: "p9", t: "Binoculars, power bank, camera, notebook", d: "The diary is the point." },
        { id: "p10", t: "A big laundry bag", d: "Hill air takes its time to dry things." }
      ]
    }
  ]
};
