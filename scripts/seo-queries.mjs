// Offline Search Console research. Never render the permutations on the site.
const tiruppur = ["Tiruppur", "Tirupur"];
const groups = [
  ["/", tiruppur, ["wedding photographers", "photo studio", "Avis Studio"]],
  ["/services/wedding-photography", tiruppur, ["candid wedding photography", "wedding videography", "engagement photographer", "muhurtham photography"]],
  ["/pricing", tiruppur, ["wedding photography packages", "wedding photography price", "wedding photo and video packages"]],
  ["/services/portrait-studio-sessions", tiruppur, ["family portraits", "passport photos", "kids photo studio"]],
  ["/services/baby-maternity-shoots", tiruppur, ["newborn photography", "baby photoshoot", "maternity photoshoot", "valaikappu photography"]],
  ["/services/commercial-industrial-photography", tiruppur, ["garment photography", "product photographer", "industrial photography", "textile catalogue photography"]],
  ["/services/photo-editing-restoration", tiruppur, ["wedding album printing", "photo framing", "old photo restoration"]],
  ["/areas/tiruppur", ["Kumar Nagar"], ["passport photo studio", "family photographer"]],
  ["/areas/coimbatore", ["Coimbatore"], ["candid wedding photographer", "reception videography", "corporate event photography"]],
  ["/areas/erode", ["Erode", "Perundurai"], ["wedding photographer", "muhurtham photography"]],
  ["/areas/pollachi-avinashi", ["Avinashi"], ["temple wedding photography"]],
  ["/areas/pollachi-avinashi", ["Pollachi"], ["pre-wedding photoshoot", "outdoor couple photography"]],
];

console.log("query,landing_page");
for (const [path, places, services] of groups) {
  for (const place of places) {
    for (const service of services) {
      for (const query of [`${service} in ${place}`, `${place} ${service}`]) {
        console.log(`${query},https://avisstudio.in${path}`);
      }
    }
  }
}
