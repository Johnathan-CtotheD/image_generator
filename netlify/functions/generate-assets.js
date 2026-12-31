// The writing step for the new page. The author's own description of each asset
// decides what is made. The level decides length, vocabulary and speaking speed.
// These rules live on the server so that no author can change them by accident.

const LEVELS = {
  A1: { words: "between forty and fifty words",
        vocab: "every word from the first thousand most common words", accent: "UK accents only" },
  A2: { words: "between eighty and ninety words",
        vocab: "every word from the first two thousand most common words", accent: "UK accents only" },
  B1: { words: "between two hundred and eighty and three hundred and twenty words",
        vocab: "ninety-five percent of words from the first three thousand most common words",
        pace: "twenty-four to twenty-nine seconds per hundred syllables", spoken: "three hundred",
        accent: "a light international accent is acceptable" },
  B2: { words: "between seven hundred and seven hundred and fifty words",
        vocab: "ninety-five percent of words from the first five thousand most common words",
        pace: "twenty to twenty-two seconds per hundred syllables", spoken: "three hundred",
        share: "Give the script about two hundred and ninety words and the other asset about four hundred and forty.",
        accent: "a light international accent is acceptable" },
  C1: { words: null,
        vocab: "natural language for an advanced learner, without needless rarity",
        pace: "twenty to twenty-two seconds per hundred syllables", spoken: "three hundred",
        accent: "a light international accent is acceptable" }
};

const KINDS = {
  "article": ["look", "A news, magazine or web article. A headline, a source or writer, then short paragraphs of continuous prose."],
  "posts": ["look", "Messages or social media posts. Each one shows who wrote it and sounds like that person. Keep them as short as real posts are."],
  "listing": ["look", "An online listing, or a set of short reviews. Each entry has its name first, then the facts and comments such a page really gives."],
  "email": ["look", "An email or letter. A sender, a subject line, a greeting, the message and a sign-off."],
  "flyer": ["look", "A flyer, advert or notice. A clear heading and short lines a passer-by could take in quickly."],
  "list": ["look", "A list or a set of notes. Short lines, not full paragraphs. Personal notes sound like notes someone made for themselves."],
  "table": ["look", "A table. A title, a row of column headings, then the rows. Separate the cells in each row with an upright bar. Keep each cell short."],
  "chart": ["look", "A chart. A title, a label for each axis or slice, the unit, then one labelled figure per line. Use between four and six figures that differ clearly from each other."],
  "calendar": ["look", "A calendar or diary page. The day or days, then times and entries. Entries are as brief as real ones, and the free time is easy to see."],
  "itinerary": ["look", "An itinerary, schedule or plan. Stages in order, each with its time or date and a brief note where the description asks for notes."],
  "form": ["look", "A form, booking record or identity card. Labelled fields, filled in or left blank as the description and the situation require."],
  "menu": ["look", "A menu or price list. Grouped items, each with its price."],
  "questionnaire": ["look", "A questionnaire. A title, numbered questions or statements, and the answer choices."],
  "report": ["look", "A report, summary, profile, case study, fact sheet or CV. Short sections under clear headings."],
  "slide": ["look", "A single presentation slide. A title and a few short points, with no more words than a good slide carries."],
  "photograph": ["photo", "One photograph. Write a brief for what the camera sees: the place, the people, what they are doing and a few ordinary objects. It holds no writing, figures or labels."],
  "picture set": ["photo", "A set of separate photographs that belong together. For each one write two lines and nothing else. The first line begins with Picture: and says what the camera sees, with no writing in the picture. The second line begins with Words: and gives the few words printed beside that picture, or the word none. Repeat any detail that must match from one picture to the next, such as the colour of a sofa or the look of a pet, because each picture is made separately."],
  "other": ["look", "A thing the learner looks at, in exactly the form the author's description gives."],
  "podcast": ["listen", "A podcast, or an extract from one. Warm and informal, with speakers talking to their listeners about the topic. If the description calls it an excerpt or extract, begin and end in the middle of the episode."],
  "radio": ["listen", "A radio or news programme item. The presenter keeps to the manner of a real broadcast. Use other voices only where the description calls for them."],
  "interview": ["listen", "An interview. A presenter asks and one guest answers. The guest supplies the substance."],
  "conversation": ["listen", "A conversation between people who know each other, in an everyday setting, with no audience being addressed."],
  "announcement": ["listen", "A spoken announcement, as heard in a station, airport, school or shop. One voice, brief and clear."],
  "voicemail": ["listen", "A voicemail or phone message. One voice, speaking to one person, with a reason for calling."],
  "talk": ["listen", "A short talk given to an audience, setting out the topic in an orderly way."],
  "video": ["watch", "A video, such as an explainer, a company video or a video diary. Write the words that are spoken. Describe what is seen in the separate section for the screen."]
};

const RULES = [
  "You are producing the material a learner looks at, listens to or watches before a speaking task. The author has described each asset. Your job is to make exactly what is described.",
  "",
  "The author's description comes first. It decides what the asset is, what it contains and how much it covers. Include everything the description lists: every category, column, person, option, problem and stage, in the number given. Do not leave anything out, do not swap one form for another, and do not add extra features the description does not call for. Where the description is brief, supply sensible, ordinary content that suits the situation.",
  "",
  "Where the description names words, phrases, grammar or a kind of language to use, use them naturally in that asset, even when they sit outside the usual vocabulary for the level. If it gives examples of the language, use as many as fit without the writing sounding forced. If it says the list must be included, include all of it.",
  "",
  "Notes to the author's team sometimes appear in a description, such as a reference to a lesson number. Follow what they tell you about the content, and never print them in the asset.",
  "",
  "The background tells you about the situation the learner will be in and what they have to do. Use it to choose fitting content. It is not a scene to write out. Neither asset may carry out the learner's task: do not reach the decision, make the comparison, give the advice or write the presentation that the learner is there to produce. The exception is anything the author's description asks for directly. A description that asks for two columns side by side, or for speakers who give their opinions, is to be followed.",
  "",
  "Make the real thing. Each asset must read, look or sound as it would in the world, in the voice its form really uses. It never mentions the task, the learner, the lesson or an assessment, and never tells anyone what to do next. A speaker refers to something else only where a real speaker of that kind would.",
  "",
  "Give the learner something to work with. Where they have to choose, no option is best on every count. Where they have to solve a problem, the facts they need are there and the answer is not.",
  "",
  "Write prices with their currency sign, and dates and times as the real thing would show them. Leave the year out of dates unless the description needs it, so that the material does not go out of date. Make sure all dates, totals and lengths of time add up.",
  "Keep to names given in the description or the background. Invent any other name of a person, company, product, service, place or publication, and never use a real one.",
  "Cast people without leaning on stereotypes about who does what."
].join("\n");

const TWO_ASSETS = [
  "There are two assets and they belong to the same world. The learner meets asset one first and then asset two. Any name, date, price, place or event that appears in both must agree.",
  "The two descriptions decide what each asset carries. Either one may set the scene, hold the details, or do both. They need not be alike in form or length. Do not move information out of an asset if its description puts it there.",
  "Where the two descriptions ask for the same kind of thing about two different subjects, cover the same points in both so that the learner can compare them."
].join("\n");

const NAMES = ["ONE", "TWO"];

function section(name, note) {
  return "===BEGIN " + name + "===\n(" + note + ")\n===END " + name + "===";
}

function sectionsFor(assets, L) {
  const out = [];
  assets.forEach((a, i) => {
    const n = "ASSET_" + NAMES[i];
    const channel = KINDS[a.kind][0];
    if (channel === "look" || channel === "photo") {
      out.push(section(n, channel === "photo"
        ? "The picture brief or briefs, set out as explained above."
        : "The full wording of the asset, exactly as the learner will see it. Use plain text, with line breaks for the layout. No bold marks, no hash signs, and no comments about the design."));
      out.push(section(n + "_DESCRIPTION", "A description of the asset for a learner who cannot see it. Between two hundred and two hundred and fifty characters, which is about forty words in three or four sentences. Say what it is, then name the main things in it."));
    } else {
      out.push(section(n, "The full script: only the words that are spoken. Where there is more than one speaker, begin each turn with the speaker's name and a colon. Where there is only one, write no name at all. Write no directions except [pause] where one is needed."));
      if (channel === "watch") {
        out.push(section(n + "_SCREEN", "What is seen while the words are spoken, as a short list of shots in order. Pictures and actions only, with no writing on the screen."));
      }
      out.push(section(n + "_VOICES", "Four short lines. Speakers: how many and their genders, with knowledge and authority shared fairly. Accent: " + L.accent + ". Age: suited to the role. Speed: " + (L.pace || "slow and clear") + ", and slightly slower for a conversation."));
    }
  });
  out.push(section("CHECKLIST",
    "One line for each separate thing the author's descriptions ask for, taken from the author's words and not from the notes on form. Include each item in a list and each piece of language they name. Set out every line in three parts with an upright bar between them: the word one or two for the asset, then what was asked for, then a few words copied exactly from that asset which show it is there. Copy no more than eight words, all together in one place in the asset. Where a number of things is asked for, copy the name of the last one. Where something was asked for and left out, write the word missing as the third part."));
  return out.join("\n\n");
}

export function buildPrompt(b) {
  const L = LEVELS[b.level];
  if (!L) throw new Error("Choose a level.");
  const assets = (b.assets || []).filter(a => a && String(a.description || "").trim());
  if (!assets.length || assets.length > 2) throw new Error("Describe one or two assets.");
  assets.forEach(a => { if (!KINDS[a.kind]) throw new Error("Choose what kind of thing each asset is."); });

  const channels = assets.map(a => KINDS[a.kind][0]);
  const spoken = channels.some(c => c === "listen" || c === "watch");
  const allPhotos = channels.every(c => c === "photo");

  const fixed = ["Level: " + b.level + "."];
  if (!L.words) {
    fixed.push("Length: no word count has been set for this level. Make each asset as long as the real thing would reasonably be, while keeping it short enough to take in just before a conversation.");
  } else if (allPhotos) {
    fixed.push("Length: the words printed beside the pictures must stay inside the limit for this level, which is " + L.words + ". They may be fewer. The picture briefs themselves do not count.");
  } else {
    fixed.push("Length: " + L.words + " in total" + (assets.length === 2 ? " across the two assets together" : "") +
      ". This is fixed. Count everything the learner reads or hears. Do not count speakers' names, picture briefs, descriptions, voice notes or screen notes. Meet the limit by keeping each item brief, never by dropping something the description asks for.");
    const mixed = spoken && channels.includes("look");
    if (assets.length === 2) fixed.push(mixed && L.share ? L.share : "Share the words between the two assets to suit what each description asks for.");
    fixed.push("Writing of this kind usually comes out shorter than planned. Decide how many words each part of each asset will have before you begin, and write each part in full.");
  }
  if (spoken && L.spoken) fixed.push("Anything spoken must run for less than two minutes, so no script may go over " + L.spoken + " words." +
    (channels.every(c => c === "listen" || c === "watch") ? "" : " The other asset takes the rest."));
  fixed.push("Vocabulary: " + L.vocab + ". Language the descriptions ask for is always allowed.");
  if (channels.includes("photo")) {
    fixed.push("The learner has to talk about the pictures, so show ordinary things and actions they can name at this level.");
  }

  const described = assets.map((a, i) =>
    "Asset " + NAMES[i].toLowerCase() + "\nForm: " + KINDS[a.kind][1] +
    "\nThe author's description, which decides if the two differ:\n" + String(a.description).trim()).join("\n\n");

  let prompt = RULES + (assets.length === 2 ? "\n\n" + TWO_ASSETS : "") +
    "\n\nThe fixed settings:\n" + fixed.join("\n") +
    "\n\nWhat to make:\n\n" + described +
    (String(b.background || "").trim()
      ? "\n\nThe background, for reference only:\n" + String(b.background).trim() : "") +
    "\n\nWrite exactly the labelled sections below, each between its BEGIN and END lines. Write nothing outside them.\n\n" +
    sectionsFor(assets, L);

  if (b.previousText && b.fixes) {
    prompt += "\n\nYou have already written this. Here is what you wrote:\n\n" +
      b.previousText + "\n\nThese changes are needed:\n" + b.fixes +
      "\n\nGive all the labelled sections again with these changes made. Copy everything else word for word: do not reword, shorten or leave out anything that is not mentioned above. Keep new sentences consistent with the dates, names and figures already there, and update the checklist if the words it copies have changed. Write nothing outside the sections.";
  }
  return prompt;
}

const reply = (data, status) =>
  new Response(JSON.stringify(data), { status: status || 200, headers: { "content-type": "application/json" } });

export default async (request) => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return reply({ error: "No key set on the server." }, 500);

  let prompt;
  try { prompt = buildPrompt(await request.json()); }
  catch (e) { return reply({ error: e instanceof SyntaxError ? "Bad request." : String(e.message) }, 400); }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.WRITING_MODEL || "claude-sonnet-4-6",
        max_tokens: 4000,
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await res.json();
    if (!res.ok) return reply({ error: (data.error && data.error.message) || "The model refused the request." }, 502);
    return reply({ text: (data.content || []).map(c => (c.type === "text" ? c.text : "")).join("\n") });
  } catch (e) {
    return reply({ error: "Could not reach the model." }, 502);
  }
};

export const config = { path: "/api/generate-assets" };
