import { createClient } from "@sanity/client";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";

dotenv.config({ path: ".env.local" });
dotenv.config();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}

if (!token) {
  console.error(
    [
      "Missing SANITY_API_WRITE_TOKEN in .env.local.",
      "Create an Editor/Admin API token in Sanity Manage (https://www.sanity.io/manage)",
      "for project " + projectId + ", add SANITY_API_WRITE_TOKEN=... to .env.local,",
      "and re-run: npm run seed",
    ].join("\n")
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

function makePortableText(paragraphs: string[]) {
  return paragraphs.map((text, index) => ({
    _type: "block",
    _key: `block-${index}-${Math.random().toString(36).slice(2, 8)}`,
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `span-${index}`,
        text,
        marks: [],
      },
    ],
  }));
}

interface SeedMovie {
  id: string;
  title: string;
  slug: string;
  releaseYear: number;
  runtime: number;
  genreIds: string[];
  director: string;
  cast: string[];
  synopsis: string;
  imageFile: string;
  imageAlt: string;
  isEditorsPick?: boolean;
  featuredCard?: boolean;
  publishedAt: string;
}

interface SeedReview {
  id: string;
  movieId: string;
  authorId: string;
  headline: string;
  slug: string;
  storyScore: number;
  performancesScore: number;
  visualsScore: number;
  body: string[];
  spoilers?: string[];
  publishedAt: string;
}

const GENRES = [
  {
    _id: "genre-drama",
    name: "Drama",
    slug: "drama",
    description: "Character-driven stories rooted in quiet emotional weight.",
  },
  {
    _id: "genre-comedy",
    name: "Comedy",
    slug: "comedy",
    description: "Dry humor, gentle absurdities, and warm human detours.",
  },
  {
    _id: "genre-thriller",
    name: "Thriller",
    slug: "thriller",
    description: "Taut atmosphere, slow-burn suspense, and moral tension.",
  },
  {
    _id: "genre-documentary",
    name: "Documentary",
    slug: "documentary",
    description: "Observational nonfiction portraits of craft, memory, and place.",
  },
  {
    _id: "genre-sci-fi",
    name: "Sci-Fi",
    slug: "sci-fi",
    description: "Speculative cinema grounded in intimacy and wonder.",
  },
];

const AUTHORS = [
  {
    _id: "author-clara-bennett",
    name: "Clara Bennett",
    slug: "clara-bennett",
    role: "Chief Film Critic",
    bio: "Covers European and coastal independent cinema with a focus on sound design and quiet melodrama.",
  },
  {
    _id: "author-marcus-vance",
    name: "Marcus Vance",
    slug: "marcus-vance",
    role: "Senior Essays Editor",
    bio: "Writes on deadpan comedy, urban geography in cinema, and contemporary festival debuts.",
  },
  {
    _id: "author-naomi-takahashi",
    name: "Naomi Takahashi",
    slug: "naomi-takahashi",
    role: "Contributing Critic",
    bio: "Specializes in East Asian cinema, archival restoration, and analog cinematography.",
  },
  {
    _id: "author-julian-mercer",
    name: "Julian Mercer",
    slug: "julian-mercer",
    role: "Features Critic",
    bio: "Reviews speculative fiction, nocturnal thrillers, and slow-cinema retrospectives.",
  },
];

const MOVIES: SeedMovie[] = [
  {
    id: "movie-the-quiet-harbor",
    title: "The Quiet Harbor",
    slug: "the-quiet-harbor",
    releaseYear: 2026,
    runtime: 104,
    genreIds: ["genre-drama"],
    director: "Maren Lindholm",
    cast: ["Elinor Vance", "Tomasz Kowalski", "Maeve O'Donnell"],
    synopsis:
      "Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.",
    imageFile: "the-quiet-harbor.png",
    imageAlt:
      "A lighthouse keeper overlooking a quiet coastal harbor at dusk with a glowing lighthouse across the bay",
    isEditorsPick: true,
    featuredCard: true,
    publishedAt: "2026-11-18T10:00:00Z",
  },
  {
    id: "movie-one-stop-away",
    title: "One Stop Away",
    slug: "one-stop-away",
    releaseYear: 2025,
    runtime: 96,
    genreIds: ["genre-comedy"],
    director: "Callum Fraser",
    cast: ["Fiona Reid", "Gareth Blythe", "Nadia Patel"],
    synopsis:
      "Two estranged neighbors miss the last coastal bus and spend an unhurried afternoon debating twenty years of petty grievances.",
    imageFile: "one-stop-away.png",
    imageAlt:
      "Two bundled travelers waiting inside a weathered green seaside bus shelter in overcast daylight",
    publishedAt: "2025-10-12T10:00:00Z",
  },
  {
    id: "movie-lanterns-in-the-rain",
    title: "Lanterns in the Rain",
    slug: "lanterns-in-the-rain",
    releaseYear: 2025,
    runtime: 112,
    genreIds: ["genre-drama"],
    director: "Kenji Morimoto",
    cast: ["Haruka Sato", "Ren Watanabe", "Mei Lin"],
    synopsis:
      "Over three monsoon evenings in a hillside stone quarter, a bookbinder repairs a family ledger that reshapes an old romance.",
    imageFile: "lanterns-in-the-rain.png",
    imageAlt:
      "A rain-slicked stone alleyway illuminated by glowing amber paper lanterns at night",
    publishedAt: "2025-09-04T10:00:00Z",
  },
  {
    id: "movie-the-evening-ferry",
    title: "The Evening Ferry",
    slug: "the-evening-ferry",
    releaseYear: 2024,
    runtime: 98,
    genreIds: ["genre-drama"],
    director: "Sofie Lind",
    cast: ["Henrik Holm", "Astrid Berg", "Jonas Dahl"],
    synopsis:
      "On the final winter crossing before a bridge opens, a ferry deckhand listens to passengers saying goodbye to an island routine.",
    imageFile: "the-evening-ferry.png",
    imageAlt:
      "Silhouetted passengers standing on a wet wooden ferry deck at dusk overlooking the sea",
    publishedAt: "2024-11-22T10:00:00Z",
  },
  {
    id: "movie-table-for-two",
    title: "Table for Two",
    slug: "table-for-two",
    releaseYear: 2023,
    runtime: 92,
    genreIds: ["genre-comedy"],
    director: "Lucia Moretti",
    cast: ["Elena Conti", "Arthur Shaw", "Beatrice Lane"],
    synopsis:
      "A widowed marine biologist and a retired crossword editor accidentally share a harbor cafe booth every Thursday until the town notices.",
    imageFile: "table-for-two.png",
    imageAlt:
      "Two smiling companions talking over coffee in a cozy harbor cafe window booth at twilight",
    publishedAt: "2023-10-08T10:00:00Z",
  },
  {
    id: "movie-signal-over-glass",
    title: "Signal Over Glass",
    slug: "signal-over-glass",
    releaseYear: 2026,
    runtime: 118,
    genreIds: ["genre-sci-fi"],
    director: "Daniela Voss",
    cast: ["Soren Lindqvist", "Amara Osei", "Petra Novak"],
    synopsis:
      "At an Atlantic listening station, an acoustic engineer intercepts a repeating harmonic pulse that mirrors her own childhood recordings.",
    imageFile: "signal-over-glass.jpg",
    imageAlt:
      "A researcher standing inside a glass-walled coastal radio observatory at blue hour",
    publishedAt: "2026-10-29T10:00:00Z",
  },
  {
    id: "movie-the-third-projectionist",
    title: "The Third Projectionist",
    slug: "the-third-projectionist",
    releaseYear: 2025,
    runtime: 89,
    genreIds: ["genre-documentary"],
    director: "Owen Gallagher",
    cast: ["Walter P. Hollis", "Miriam Chen"],
    synopsis:
      "An affectionate portrait of three veteran 35mm projectionists keeping a century-old single-screen cinema alive one reel at a time.",
    imageFile: "the-third-projectionist.jpg",
    imageAlt:
      "An empty vintage cinema auditorium viewed from the projection booth with amber seats and a beam of light",
    publishedAt: "2025-08-19T10:00:00Z",
  },
  {
    id: "movie-night-train-to-lisbon",
    title: "Night Train to Lisbon",
    slug: "night-train-to-lisbon",
    releaseYear: 2024,
    runtime: 114,
    genreIds: ["genre-thriller"],
    director: "Mateo Alvarez",
    cast: ["Ines Duarte", "Victor Laurent", "Rui Mendes"],
    synopsis:
      "A diplomatic courier boards an overnight sleeper carrying a sealed portfolio, only to discover the sender never booked her seat.",
    imageFile: "night-train-to-lisbon.jpg",
    imageAlt:
      "A traveler in a wool coat looking out a misty sleeper train window under warm night station lights",
    publishedAt: "2024-09-14T10:00:00Z",
  },
  {
    id: "movie-orchard-in-october",
    title: "Orchard in October",
    slug: "orchard-in-october",
    releaseYear: 2023,
    runtime: 101,
    genreIds: ["genre-drama"],
    director: "Hannah Byrne",
    cast: ["Cora Maguire", "Declan Walsh", "Ruth Holloway"],
    synopsis:
      "Two sisters reunite to harvest a neglected family orchard before the land is auctioned, unearthing decades of unspoken loyalties.",
    imageFile: "orchard-in-october.jpg",
    imageAlt:
      "Two weathered wooden chairs beside a misty autumn apple orchard at dusk",
    publishedAt: "2023-11-03T10:00:00Z",
  },
  {
    id: "movie-static-on-channel-nine",
    title: "Static on Channel Nine",
    slug: "static-on-channel-nine",
    releaseYear: 2026,
    runtime: 106,
    genreIds: ["genre-thriller"],
    director: "Rory McAllister",
    cast: ["Tessa Albright", "David Cho", "Martin Vance"],
    synopsis:
      "During a winter blackout, a late-night public television producer receives call-ins describing events forty minutes before they occur.",
    imageFile: "static-on-channel-nine.jpg",
    imageAlt:
      "A dimly lit analog broadcast desk with a glowing CRT monitor and vintage studio microphone",
    publishedAt: "2026-09-11T10:00:00Z",
  },
  {
    id: "movie-sunday-matinee",
    title: "Sunday Matinee",
    slug: "sunday-matinee",
    releaseYear: 2022,
    runtime: 94,
    genreIds: ["genre-comedy"],
    director: "Samira Haddad",
    cast: ["Leo Sterling", "Chloe Park", "Bernard Ellis"],
    synopsis:
      "A fiercely territorial film club clashes with a wedding party over who booked the local repertory theater for Sunday afternoon.",
    imageFile: "sunday-matinee.jpg",
    imageAlt:
      "Two friends laughing with popcorn outside a mid-century neighborhood theater marquee in afternoon light",
    publishedAt: "2022-07-24T10:00:00Z",
  },
  {
    id: "movie-salt-and-cellulose",
    title: "Salt & Cellulose",
    slug: "salt-and-cellulose",
    releaseYear: 2025,
    runtime: 84,
    genreIds: ["genre-documentary"],
    director: "Yuki Tanabe",
    cast: ["Dr. Arisawa", "Claire Dupont"],
    synopsis:
      "Following maritime archivists restoring water-damaged home movies discovered inside an abandoned harbor warehouse.",
    imageFile: "salt-and-cellulose.jpg",
    imageAlt:
      "An archivist inspecting strips of 35mm film over a warm glowing light table",
    publishedAt: "2025-06-15T10:00:00Z",
  },
  {
    id: "movie-echoes-of-the-observatory",
    title: "Echoes of the Observatory",
    slug: "echoes-of-the-observatory",
    releaseYear: 2024,
    runtime: 121,
    genreIds: ["genre-sci-fi"],
    director: "Lukas Novak",
    cast: ["Eva Lind", "Karim Mansour", "Theo Grant"],
    synopsis:
      "An astronomer stationed atop a snowbound ridge charts a faint orbital anomaly that forces her to reconsider a fifteen-year silence.",
    imageFile: "echoes-of-the-observatory.jpg",
    imageAlt:
      "A concrete and brass mountain observatory dome opening beneath a twilight sky",
    publishedAt: "2024-05-19T10:00:00Z",
  },
  {
    id: "movie-before-the-curtain-rises",
    title: "Before the Curtain Rises",
    slug: "before-the-curtain-rises",
    releaseYear: 2023,
    runtime: 109,
    genreIds: ["genre-drama"],
    director: "Camille Laurent",
    cast: ["Margaux Delacroix", "Henri Moreau", "Sonia Bell"],
    synopsis:
      "In the ninety minutes before opening night, an understudy confronts the retiring lead whose shadow shaped her entire career.",
    imageFile: "before-the-curtain-rises.jpg",
    imageAlt:
      "A lone actor standing in the wooden wings backstage looking toward warm theater footlights",
    publishedAt: "2023-04-28T10:00:00Z",
  },
  {
    id: "movie-alibi-in-amber",
    title: "Alibi in Amber",
    slug: "alibi-in-amber",
    releaseYear: 2022,
    runtime: 99,
    genreIds: ["genre-thriller"],
    director: "Gideon Brooks",
    cast: ["Nora Fielding", "Julian Cruz", "Alistair Kent"],
    synopsis:
      "An antiquarian bookseller discovers a margin note linking a missing first edition to an unsolved harbor disappearance.",
    imageFile: "alibi-in-amber.jpg",
    imageAlt:
      "Rain-slicked cobblestones outside a warm amber-lit antique bookshop at twilight",
    publishedAt: "2022-11-10T10:00:00Z",
  },
  {
    id: "movie-when-morning-comes",
    title: "When Morning Comes",
    slug: "when-morning-comes",
    releaseYear: 2024,
    runtime: 108,
    genreIds: ["genre-drama"],
    director: "Elena Rostova",
    cast: ["Luka Petrov", "Mina Sorensen"],
    synopsis:
      "Walking through a quiet port town between midnight and first light, a returning pianist searches for the conservatory teacher who vanished.",
    imageFile: "when-morning-comes.png",
    imageAlt:
      "A solitary figure walking down a quiet European cobblestone street toward a misty harbor at dawn",
    publishedAt: "2024-02-14T10:00:00Z",
  },
  {
    id: "movie-the-last-intermission",
    title: "The Last Intermission",
    slug: "the-last-intermission",
    releaseYear: 2026,
    runtime: 91,
    genreIds: ["genre-documentary"],
    director: "Toby Lindner",
    cast: ["Neighborhood Patrons", "Eleanor Shaw"],
    synopsis:
      "Filmed over the final weekend of a family-run movie palace, capturing ushers, regulars, and the quiet ritual of shared darkness.",
    imageFile: "the-last-intermission.jpg",
    imageAlt:
      "A quiet vintage cinema lobby with terrazzo floors, velvet rope, and warm brass wall sconces",
    publishedAt: "2026-12-01T10:00:00Z",
  },
  {
    id: "movie-paper-moon-motel",
    title: "Paper Moon Motel",
    slug: "paper-moon-motel",
    releaseYear: 2025,
    runtime: 97,
    genreIds: ["genre-comedy"],
    director: "Iris Morales",
    cast: ["Benji Ortiz", "Freya Lind", "Walter Cole"],
    synopsis:
      "A wedding photographer stranded at a desert courtyard motel accidentally becomes the confidant of four runaway guests.",
    imageFile: "paper-moon-motel.jpg",
    imageAlt:
      "A pastel roadside motel courtyard at dusk with a vintage station wagon under glowing porch lights",
    publishedAt: "2025-11-28T10:00:00Z",
  },
];

const REVIEWS: SeedReview[] = [
  {
    id: "review-the-quiet-harbor-clara",
    movieId: "movie-the-quiet-harbor",
    authorId: "author-clara-bennett",
    headline: "Where the tide keeps secrets",
    slug: "where-the-tide-keeps-secrets",
    storyScore: 4.5,
    performancesScore: 4.0,
    visualsScore: 3.5,
    body: [
      "With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper’s daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.",
    ],
    spoilers: [
      "When Elinor finally opens the last waxed envelope in the storm cellar, she discovers her father had reconciled with the harbor council years before his passing—a revelation that reframes her exile as self-imposed rather than inherited.",
      "The closing long take—holding on the beacon turning across an empty pier while town windows blink awake one by one—earns every quiet minute that precedes it.",
    ],
    publishedAt: "2026-11-20T09:00:00Z",
  },
  {
    id: "review-one-stop-away-marcus",
    movieId: "movie-one-stop-away",
    authorId: "author-marcus-vance",
    headline: "Missed buses and well-timed punchlines",
    slug: "missed-buses-and-well-timed-punchlines",
    storyScore: 3.75,
    performancesScore: 4.0,
    visualsScore: 3.5,
    body: [
      "Callum Fraser turns a single weathered bus shelter into a miniature stage for two decades of coastal stubbornness. Fiona Reid and Gareth Blythe trade dry, rhythmically immaculate barbs that gradually soften into genuine fondness.",
      "Though the third-act detour into the village bakery loosens the film’s taut one-location discipline, the warmth between its leads never wavers.",
    ],
    spoilers: [
      "The reveal that Gareth intentionally let the 4:15 bus pass so Fiona wouldn't spend her birthday evening alone lands with understated charm rather than sentimentality.",
    ],
    publishedAt: "2025-10-15T11:30:00Z",
  },
  {
    id: "review-lanterns-in-the-rain-naomi",
    movieId: "movie-lanterns-in-the-rain",
    authorId: "author-naomi-takahashi",
    headline: "Amber light on wet cobblestone",
    slug: "amber-light-on-wet-cobblestone",
    storyScore: 3.6,
    performancesScore: 3.6,
    visualsScore: 3.6,
    body: [
      "Shot on richly textured 35mm stock, Lanterns in the Rain lingers on tactile pleasures: linen thread, damp stone, and the muffled hum of rain against paper shades. Kenji Morimoto builds an intimate chamber piece about memory preserved in ink.",
      "Its pacing occasionally drifts into pure reverie, yet every frame glows with craftsmanlike care.",
    ],
    spoilers: [
      "The missing ledger page tucked inside the shop’s oldest binding confirms that the protagonist’s grandfather never sold the workshop, allowing Haruka to reclaim the lease in the final scene.",
    ],
    publishedAt: "2025-09-09T14:00:00Z",
  },
  {
    id: "review-the-evening-ferry-julian",
    movieId: "movie-the-evening-ferry",
    authorId: "author-julian-mercer",
    headline: "A slow crossing into winter",
    slug: "a-slow-crossing-into-winter",
    storyScore: 3.2,
    performancesScore: 3.5,
    visualsScore: 3.5,
    body: [
      "Sofie Lind captures the melancholy of vanishing infrastructure with remarkable restraint. As passengers drift along the timber rail, snippets of overheard farewells braid together into an elegy for island time.",
      "A few supporting vignettes feel sketched rather than finished, but the dusk photography and steady hum of marine engines linger long after docking.",
    ],
    spoilers: [
      "Instead of boarding the final return sailing, Henrik hands his deck keys to the apprentice and walks toward the newly lit bridge approach at dawn.",
    ],
    publishedAt: "2024-11-26T10:00:00Z",
  },
  {
    id: "review-table-for-two-clara",
    movieId: "movie-table-for-two",
    authorId: "author-clara-bennett",
    headline: "Warmth over Thursday coffee",
    slug: "warmth-over-thursday-coffee",
    storyScore: 3.1,
    performancesScore: 3.5,
    visualsScore: 3.0,
    body: [
      "Table for Two is modest by design—an unhurried late-life comedy built from crossword clues, rainy windowpanes, and comfortable silences. Elena Conti and Arthur Shaw make every small misunderstanding feel lived-in and affectionate.",
    ],
    spoilers: [
      "Arthur’s final Sunday puzzle spells out the exact harbor address where they first shared a table, prompting Elena to reserve the booth permanently.",
    ],
    publishedAt: "2023-10-14T16:00:00Z",
  },
  {
    id: "review-signal-over-glass-julian",
    movieId: "movie-signal-over-glass",
    authorId: "author-julian-mercer",
    headline: "Listening for ghosts in the frequency",
    slug: "listening-for-ghosts-in-the-frequency",
    storyScore: 3.1,
    performancesScore: 3.0,
    visualsScore: 3.35,
    body: [
      "Daniela Voss strips science fiction down to glass walls, ocean static, and analog dials. Soren Lindqvist anchors the solitude with quiet intensity, even when the script leans slightly too hard on cryptic exposition in its final reel.",
    ],
    spoilers: [
      "The repeating signal turns out to be a bounced archival broadcast from the very station’s 1974 test tower, reframing the mystery as an emotional echo rather than first contact.",
    ],
    publishedAt: "2026-11-02T12:00:00Z",
  },
  {
    id: "review-the-third-projectionist-naomi",
    movieId: "movie-the-third-projectionist",
    authorId: "author-naomi-takahashi",
    headline: "Love letter to sprockets and dust",
    slug: "love-letter-to-sprockets-and-dust",
    storyScore: 3.0,
    performancesScore: 3.1,
    visualsScore: 3.2,
    body: [
      "Owen Gallagher gives cinema’s invisible craftspeople the close-ups they deserve. Watching Walter thread a brittle print by touch alone is more suspenseful than half this year’s thrillers.",
    ],
    publishedAt: "2025-08-23T15:00:00Z",
  },
  {
    id: "review-night-train-to-lisbon-julian",
    movieId: "movie-night-train-to-lisbon",
    authorId: "author-julian-mercer",
    headline: "Corridor shadows and quiet double-crosses",
    slug: "corridor-shadows-and-quiet-double-crosses",
    storyScore: 3.0,
    performancesScore: 3.0,
    visualsScore: 3.0,
    body: [
      "Classic railway suspense dressed in warm wool coats and sodium-lit platforms. Mateo Alvarez builds crisp tension through dining-car conversations, though the closing border checkpoint resolves a touch too neatly.",
    ],
    spoilers: [
      "The portfolio Ines protects is completely blank—the true message was handwritten inside the dining car receipt handed to her in Madrid.",
    ],
    publishedAt: "2024-09-20T18:00:00Z",
  },
  {
    id: "review-orchard-in-october-clara",
    movieId: "movie-orchard-in-october",
    authorId: "author-clara-bennett",
    headline: "Grief harvested in golden dusk",
    slug: "grief-harvested-in-golden-dusk",
    storyScore: 2.9,
    performancesScore: 3.1,
    visualsScore: 2.85,
    body: [
      "Hannah Byrne trusts autumn light and lived-in sibling tension to carry a familiar homecoming premise. Cora Maguire delivers a piercing central turn that elevates even the screenplay’s quieter stretches.",
    ],
    publishedAt: "2023-11-11T10:00:00Z",
  },
  {
    id: "review-static-on-channel-nine-marcus",
    movieId: "movie-static-on-channel-nine",
    authorId: "author-marcus-vance",
    headline: "Eerie dread inside a small studio",
    slug: "eerie-dread-inside-a-small-studio",
    storyScore: 2.9,
    performancesScore: 2.8,
    visualsScore: 3.0,
    body: [
      "Set almost entirely inside an analog control booth, Static on Channel Nine wrings impressive unease from buzzing monitors and dead air. Its premise runs slightly thin before dawn, yet Tessa Albright keeps every phone call gripping.",
    ],
    publishedAt: "2026-09-16T20:00:00Z",
  },
  {
    id: "review-sunday-matinee-marcus",
    movieId: "movie-sunday-matinee",
    authorId: "author-marcus-vance",
    headline: "Repertory turf wars played with affection",
    slug: "repertory-turf-wars-played-with-affection",
    storyScore: 2.8,
    performancesScore: 3.0,
    visualsScore: 2.75,
    body: [
      "Samira Haddad pokes affectionate fun at cinephile gatekeeping without turning cruel. The lobby standoffs crackle with ensemble timing, making Sunday Matinee an easygoing weekend pleasure.",
    ],
    publishedAt: "2022-07-30T13:00:00Z",
  },
  {
    id: "review-salt-and-cellulose-naomi",
    movieId: "movie-salt-and-cellulose",
    authorId: "author-naomi-takahashi",
    headline: "Rescuing seaside memory frame by frame",
    slug: "rescuing-seaside-memory-frame-by-frame",
    storyScore: 2.7,
    performancesScore: 2.8,
    visualsScore: 2.9,
    body: [
      "Patient and tactile, Salt & Cellulose treats chemical film baths as acts of quiet devotion. It occasionally assumes deep archival familiarity, yet the restored coastal reels at the climax are genuinely moving.",
    ],
    publishedAt: "2025-06-21T09:00:00Z",
  },
  {
    id: "review-echoes-of-the-observatory-julian",
    movieId: "movie-echoes-of-the-observatory",
    authorId: "author-julian-mercer",
    headline: "High altitude solitude with uneven orbit",
    slug: "high-altitude-solitude-with-uneven-orbit",
    storyScore: 2.6,
    performancesScore: 2.75,
    visualsScore: 2.9,
    body: [
      "Lukas Novak frames the mountain observatory like a monastic retreat beneath cold stars. While the central mystery unfolds slowly, the cinematography turns every twilight dome opening into quiet spectacle.",
    ],
    publishedAt: "2024-05-24T17:00:00Z",
  },
  {
    id: "review-before-the-curtain-rises-clara",
    movieId: "movie-before-the-curtain-rises",
    authorId: "author-clara-bennett",
    headline: "Backstage nerves in real time",
    slug: "backstage-nerves-in-real-time",
    storyScore: 2.6,
    performancesScore: 3.0,
    visualsScore: 2.5,
    body: [
      "Confined to dressing rooms and timber wings, Camille Laurent’s real-time drama thrives on theatrical sharpness. Margaux Delacroix commands the screen even when the staging feels intentionally stage-bound.",
    ],
    publishedAt: "2023-05-03T11:00:00Z",
  },
  {
    id: "review-alibi-in-amber-marcus",
    movieId: "movie-alibi-in-amber",
    authorId: "author-marcus-vance",
    headline: "Bookish noir with rain-soaked charm",
    slug: "bookish-noir-with-rain-soaked-charm",
    storyScore: 2.5,
    performancesScore: 2.6,
    visualsScore: 2.7,
    body: [
      "Gideon Brooks crafts a cozy, rain-streaked mystery that prioritizes bookshop texture over high-stakes thrills. Nora Fielding’s wry composure makes up for a predictable final twist.",
    ],
    publishedAt: "2022-11-18T19:00:00Z",
  },
];

async function uploadImageIfNeeded(fileName: string): Promise<string> {
  const fullPath = path.join(process.cwd(), "public", "images", "films", fileName);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Image file not found: ${fullPath}`);
  }

  const existingAsset = await client.fetch<{ _id: string } | null>(
    `*[_type == "sanity.imageAsset" && originalFilename == $fileName][0]{ _id }`,
    { fileName }
  );

  if (existingAsset?._id) {
    return existingAsset._id;
  }

  const buffer = fs.readFileSync(fullPath);
  const contentType = fileName.endsWith(".png") ? "image/png" : "image/jpeg";
  const uploaded = await client.assets.upload("image", buffer, {
    filename: fileName,
    contentType,
  });
  return uploaded._id;
}

async function seed() {
  console.log(`Seeding Sanity project "${projectId}" (dataset "${dataset}")...`);

  // 1. Seed Genres
  for (const genre of GENRES) {
    await client.createOrReplace({
      _id: genre._id,
      _type: "genre",
      name: genre.name,
      slug: { _type: "slug", current: genre.slug },
      description: genre.description,
    });
  }
  console.log(`✓ Seeded ${GENRES.length} genres`);

  // 2. Seed Authors / Critics
  for (const author of AUTHORS) {
    await client.createOrReplace({
      _id: author._id,
      _type: "author",
      name: author.name,
      slug: { _type: "slug", current: author.slug },
      role: author.role,
      bio: author.bio,
    });
  }
  console.log(`✓ Seeded ${AUTHORS.length} critics/authors`);

  // 3. Upload Stills & Seed 18 Movies
  let heroImageAssetId = "";
  for (const movie of MOVIES) {
    const assetId = await uploadImageIfNeeded(movie.imageFile);
    if (movie.id === "movie-the-quiet-harbor") {
      heroImageAssetId = assetId;
    }
    await client.createOrReplace({
      _id: movie.id,
      _type: "movie",
      title: movie.title,
      slug: { _type: "slug", current: movie.slug },
      releaseYear: movie.releaseYear,
      runtime: movie.runtime,
      genres: movie.genreIds.map((id, idx) => ({
        _type: "reference",
        _key: `genre-${idx}`,
        _ref: id,
      })),
      director: movie.director,
      cast: movie.cast,
      synopsis: movie.synopsis,
      stillImage: {
        _type: "image",
        alt: movie.imageAlt,
        asset: {
          _type: "reference",
          _ref: assetId,
        },
      },
      isEditorsPick: Boolean(movie.isEditorsPick),
      featuredCard: Boolean(movie.featuredCard),
      publishedAt: movie.publishedAt,
    });
  }
  console.log(`✓ Seeded ${MOVIES.length} films with Sanity image assets`);

  // 4. Seed Reviews
  for (const review of REVIEWS) {
    await client.createOrReplace({
      _id: review.id,
      _type: "review",
      headline: review.headline,
      slug: { _type: "slug", current: review.slug },
      movie: { _type: "reference", _ref: review.movieId },
      author: { _type: "reference", _ref: review.authorId },
      storyScore: review.storyScore,
      performancesScore: review.performancesScore,
      visualsScore: review.visualsScore,
      body: makePortableText(review.body),
      ...(review.spoilers
        ? { spoilers: makePortableText(review.spoilers) }
        : {}),
      publishedAt: review.publishedAt,
    });
  }
  console.log(`✓ Seeded ${REVIEWS.length} scored reviews`);

  // 5. Seed Site Settings Singleton
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "Second Take",
    tagline:
      "Considered film reviews, criterion-based ratings, and curated cinema notes.",
    navLinks: [{ _key: "nav-films", label: "Films", href: "/films" }],
  });
  console.log("✓ Seeded siteSettings");

  // 6. Seed CMS Pages (Home & Films) using Reusable Content Blocks
  await client.createOrReplace({
    _id: "page-home",
    _type: "page",
    title: "Home",
    slug: { _type: "slug", current: "home" },
    seo: {
      metaTitle: "Second Take — Editorial Film Reviews",
      metaDescription:
        "Discover curated cinema reviews, criterion star scores, and editorial picks on Second Take.",
      ...(heroImageAssetId
        ? {
            ogImage: {
              _type: "image",
              asset: { _type: "reference", _ref: heroImageAssetId },
            },
          }
        : {}),
    },
    sections: [
      {
        _key: "home-featured-pick",
        _type: "featuredEditorialBlock",
        kicker: "EDITOR’S PICK",
        movie: { _type: "reference", _ref: "movie-the-quiet-harbor" },
        ctaLabel: "Read reviews",
        showRating: true,
      },
      {
        _key: "home-discover-grid",
        _type: "filmDirectoryBlock",
        heading: "Discover films",
        displayMode: "grid",
        itemsPerPage: 6,
        defaultSort: "highest_rated",
        showFilters: true,
        highlightFeaturedCard: true,
        syncWithUrl: true,
      },
    ],
  });

  await client.createOrReplace({
    _id: "page-films",
    _type: "page",
    title: "Films",
    slug: { _type: "slug", current: "films" },
    seo: {
      metaTitle: "Films — Second Take",
      metaDescription:
        "Explore the full Second Take film catalogue via our auto-looping reel and editorial directory.",
    },
    sections: [
      {
        _key: "films-slider-reel",
        _type: "filmDirectoryBlock",
        heading: "Discover films",
        displayMode: "slider",
        sliderSubtitleDesktop: "Auto-looping reel · Hover to pause",
        sliderSubtitleMobile: "Auto-looping reel · Use arrows to step",
        defaultSort: "highest_rated",
        showFilters: false,
        highlightFeaturedCard: true,
        enableAutoplay: true,
        autoplayIntervalMs: 4500,
        syncWithUrl: false,
      },
      {
        _key: "films-editorial-list",
        _type: "filmDirectoryBlock",
        heading: "All films",
        displayMode: "list",
        defaultSort: "highest_rated",
        showFilters: true,
        syncWithUrl: true,
      },
    ],
  });

  console.log("✓ Seeded CMS pages (home, films) with reusable content blocks");
  console.log("Done! All Second Take content is live in Sanity.");
}

seed().catch((error) => {
  console.error("Failed to seed Sanity:", error);
  process.exit(1);
});
