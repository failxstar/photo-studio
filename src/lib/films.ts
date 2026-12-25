// Only clips already featured on the public site. Durations are rounded to
// seconds from the MP4s. Dates are original studio posts where known; for
// unlinked reels use the first recorded upload of the studio's web copy.
type Format = "portrait" | "wide" | "rotated" | "letterbox";

// First successful production deployment containing each hosted MP4.
// These timestamps are distinct from the original social publication dates.
const uploads = new Map<string, string>();
function released(at: string, assets: string[]) {
  for (const asset of assets) uploads.set(asset, at);
}
released("2026-12-20T14:32:57Z", [ // 2510848
  "reel-baby-smile", "reel-couple-moment", "reel-traditional-bride", "reel-white-gown",
]);
released("2026-12-23T11:26:09Z", [ // ac10a50
  "reel-newborn-15days", "reel-fashion-commercial", "reel-stage-wedding",
]);
released("2026-12-23T13:42:57Z", [ // 3a4ec2d
  "reel-user-C1LpvbwPvqv", "reel-user-Cls-defvUEd", "reel-user-Co9sgU2rz1z", "reel-user-DJ9LYUxvOLP",
]);
released("2026-12-23T13:43:43Z", [ // 9d67b9b
  "reel-user-DLh6_IHvvY_", "reel-user-DMLJZyZvOaz", "reel-user-Db7P9hNPFoK",
]);
released("2026-12-23T13:46:34Z", [ // ae07c2a
  "reel-wed-celebration-clip", "reel-wed-ceremony-highlights", "reel-wed-extra-37s",
  "reel-wed-full-film", "reel-wed-golden-hour", "reel-wed-grand", "reel-wed-groom-moment",
  "reel-wed-new-chapter", "reel-wed-save-date",
]);
released("2026-12-24T17:23:55Z", ["ig-DfsTdzfTT3w", "ig-DeEDW8wvvM-"]); // 457c66e

function film(
  slug: string, asset: string, title: string, description: string,
  date: string, seconds: number, format: Format = "portrait",
  poster = asset,
) {
  const uploadDate = uploads.get(asset);
  if (!uploadDate) throw new Error(`Missing web upload timestamp for ${asset}`);
  return {
    slug, title, description, date, uploadDate, seconds, format,
    path: `/films/${slug}` as const,
    src: `/videos/${asset}.mp4`,
    poster: `/images/${poster}-poster.webp`,
    duration: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`,
  };
}

export const films = [
  film("tiruppur-wedding", "reel-stage-wedding", "A Tiruppur Wedding in Three Scenes",
    "From the final preparations to the ceremony and a family blessing, watch a Tiruppur wedding unfold on stage.", "2023-02-14", 67, "letterbox"),
  film("couple-portraits", "reel-couple-moment", "From the Studio to the Hills",
    "A couple moves from a pool of studio light to the misty hills for a quieter set of post-wedding portraits.", "2026-06-30", 31),
  film("muhurtham", "reel-wed-grand", "A Tamil Muhurtham & Flower Shower",
    "A shower of yellow petals falls over the couple as their families gather around them for the muhurtham.", "2026-12-07", 73, "rotated"),
  film("white-gown", "reel-white-gown", "Bridal Portraits in Window Light",
    "A bride in a white gown steps into a shaft of warm light. The film moves between reflections, jewellery and the folds of her dress.", "2026-09-29", 19),
  film("newborn-basket", "reel-newborn-15days", "A Newborn Session at 15 Days",
    "Go behind the scenes of a newborn portrait session, from the woven basket and yellow wrap to the finished photograph.", "2026-12-23", 35),
  film("wedding-crew", "ig-DfsTdzfTT3w", "Behind the Wedding Cameras",
    "Follow the Avis Studio crew through the wedding hall and garden as the photographers set up their shots and film the celebration.", "2026-11-13", 27, "portrait", "reel-wed-bts-crew"),
  film("yellow-collection", "reel-fashion-commercial", "The Yellow Collection",
    "An outdoor garment shoot uses a shaded path and natural movement to show the colour, drape and texture of a yellow dress.", "2026-12-23", 33),
  film("silk-bridal-portrait", "reel-traditional-bride", "Silk, Gold & a Bridal Portrait",
    "Warm light brings out the gold jewellery, green border and orange silk of a traditional South Indian bridal portrait.", "2026-10-01", 13),
  film("baby-shower", "ig-DeEDW8wvvM-", "A Baby Shower on a Floral Stage",
    "Watch the parents pose for their valaikappu portraits against a stage framed by pink flowers and fresh greenery.", "2026-10-04", 11, "portrait", "reel-candid-tease"),
  film("baby-with-parents", "reel-baby-smile", "A Smile in the Sunlight",
    "A baby nestles against mum before dad lifts the little one into the afternoon light for an outdoor family portrait.", "2026-12-20", 9),
  film("mehndi-portraits", "reel-wed-extra-37s", "Mehndi & Lehenga Portraits",
    "A portrait session in the garden pairs close views of the bride’s mehndi with wider shots of her embroidered lehenga.", "2026-12-23", 37, "rotated"),
  film("courtyard", "reel-wed-celebration-clip", "A Courtyard from Above",
    "An overhead camera follows a couple across a tiled courtyard, catching a playful moment between their traditional portraits.", "2026-11-17", 11),
  film("stage-portrait", "reel-user-Db7P9hNPFoK", "A Little Dancer on Stage",
    "A young girl in purple and green silk takes the stage beneath a golden arch in this short celebration film.", "2026-08-11", 32),
  film("hill-country-couple", "reel-wed-full-film", "A Couple in the Hill Country",
    "A longer outdoor film follows a couple through mist, trees and tea gardens, moving between wide mountain views and close portraits.", "2026-08-21", 184, "rotated"),
  film("family-ceremony", "reel-wed-ceremony-highlights", "A Family Celebration in Green & White",
    "See the flower-lined stage, the arrival of relatives and the family portraits that bring this traditional ceremony together.", "2026-08-18", 176, "rotated"),
  film("pollachi-ear-piercing", "reel-user-C1LpvbwPvqv", "An Ear Piercing Ceremony in Pollachi",
    "A family gathers in Pollachi for a child’s ear piercing. The film follows the ceremony, the elders’ blessings and group portraits.", "2023-12-22", 316, "wide"),
  film("temple-wedding", "reel-user-DLh6_IHvvY_", "A Temple Wedding in Close-up",
    "Hands, garlands and small gestures tell the story of a traditional wedding before the couple step outside for temple portraits.", "2025-06-30", 51, "rotated"),
  film("post-wedding-film", "reel-wed-golden-hour", "After the Wedding",
    "Away from the wedding hall, a couple in matching green outfits share a relaxed outdoor portrait session.", "2025-07-04", 53, "rotated"),
  film("ring-promise", "reel-wed-new-chapter", "A Ring in Silhouette",
    "Backlit silhouettes frame the exchange of a ring in this short black-and-white announcement film.", "2026-09-29", 13, "rotated"),
  film("wedding-moments", "reel-user-Cls-defvUEd", "Wedding Moments in Widescreen",
    "This wide-format wedding film moves from bridal mehndi details to candid smiles and outdoor portraits of the couple.", "2022-12-03", 40, "wide"),
  film("reception-lights", "reel-user-DMLJZyZvOaz", "Under the Reception Lights",
    "Strings of lights form a tunnel around the couple as they walk together for their evening reception portraits.", "2025-07-16", 29, "rotated"),
  film("engagement", "reel-user-DJ9LYUxvOLP", "An Engagement in Silk",
    "An engagement portrait film pairs the couple’s traditional dress with the carved stone backdrop of a temple courtyard.", "2025-05-21", 41, "wide"),
  film("getting-ready", "reel-wed-groom-moment", "The Groom Gets Ready",
    "From shoes and accessories to a final look in the mirror, this short film follows the groom before the ceremony.", "2026-09-29", 22),
  film("save-the-date", "reel-wed-save-date", "Save the Date",
    "A pre-wedding announcement brings together the couple’s hands, silhouettes and outdoor portraits in a short widescreen film.", "2026-08-18", 26, "rotated"),
  film("bridal-jewellery", "reel-user-Co9sgU2rz1z", "A Bridal Portrait in Red & Gold",
    "Close shots of the necklace and silk saree lead into a warm, softly lit bridal portrait.", "2023-02-22", 19),
];

export type Film = (typeof films)[number];
