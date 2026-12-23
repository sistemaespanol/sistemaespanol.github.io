// Makes the Spanish page (es/index.html) from index.html, and refreshes the
// FAQ search data in both pages from the FAQ section.
//
// Run it after every change to index.html:
//     node scripts/build-es.mjs
//
// Never edit es/index.html by hand. It is overwritten each time.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://sistemaespanol.github.io/"; // change when a custom domain is bought
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const enPath = join(root, "index.html");
let en = readFileSync(enPath, "utf8");

// ---------- Spanish values for the <head> ----------
const ES = {
  title: "Clases de matemáticas y español en McAllen, TX | Sistema de Español",
  description: "Clases de matemáticas y español en McAllen, TX y en línea. AP Spanish, STAAR, SAT y TSI de matemáticas, crédito por examen de español y CLEP Spanish.",
  ogTitle: "Clases de matemáticas y español en McAllen, TX",
  ogDescription: "Clases de matemáticas y español en McAllen y en línea, para niños, jóvenes y adultos. Enseñando desde 1992.",
  ogImageAlt: "Sistema de Español R. Elizondo: clases de matemáticas y español, McAllen TX",
  ldDescription: "Clases de matemáticas y español en McAllen, TX y en línea, para niños, jóvenes y adultos. También preparación para AP Spanish, crédito por examen de Español 1, 2 y 3 (UT High School, de 3.º a 12.º grado), inglés, STAAR de matemáticas, SAT Math, TSI Math y CLEP Spanish.",
};

// Words in attributes (photo descriptions and labels) that have no Spanish span.
// When you add a photo, add its Spanish description here too, or it stays in English.
const ATTR = {
  "A student reading a Spanish book during an online lesson": "Una estudiante leyendo un libro en español durante una clase en línea",
  "A student writing in Spanish in a notebook during an online lesson with Rosa": "Una estudiante escribiendo en español en su cuaderno durante una clase en línea con Rosa",
  "A student writing in Spanish in a notebook": "Una estudiante escribiendo en español en su cuaderno",
  "A whiteboard with a division problem and a fact family worked out in marker": "Un pizarrón blanco con un problema de división y una familia de operaciones resueltos con marcador",
  "A young student pointing at Spanish vocabulary flashcards": "Un niño señalando tarjetas de vocabulario en español",
  "Rosa I. Elizondo, teacher and director": "Rosa I. Elizondo, maestra y directora",
  "Two young students writing in their Spanish workbooks": "Dos estudiantes pequeños escribiendo en sus cuadernos de español",
  "A young student spelling a Spanish word on a whiteboard": "Una niña escribiendo una palabra en español en el pizarrón",
  "High school students working on Spanish at their desks with a tutor": "Estudiantes de preparatoria trabajando en español en sus escritorios con un tutor",
  "A student spelling el vestido with letter cards": "Una niña formando las palabras el vestido con tarjetas de letras",
  "A student building Spanish syllables with letter tiles": "Una niña formando sílabas en español con fichas de letras",
  "Two students working on math problems": "Dos estudiantes resolviendo problemas de matemáticas",
  "A student writing Spanish sentences on a whiteboard": "Un niño escribiendo oraciones en español en el pizarrón",
  "A student drawing a Spanish vocabulary and verb poster": "Una niña dibujando un cartel de vocabulario y verbos en español",
  "Teen students writing Spanish paragraphs on whiteboards": "Jóvenes escribiendo párrafos en español en pizarrones",
  "A student studying with an AP Spanish Language and Culture prep book": "Un estudiante preparándose con un libro para el examen AP Spanish Language and Culture",
  "A student doing a Spanish verb word search": "Una niña haciendo una sopa de letras de verbos en español",
  "Rosa with two of her students during a class, all smiling": "Rosa con dos de sus estudiantes durante una clase, todos sonriendo",
  "A young student writing with colored markers": "Una niña escribiendo con marcadores de colores",
  "A young student reading an Arthur book in Spanish": "Una niña leyendo un libro de Arturo en español",
  "A student waving next to her tablet and math workbook during a lesson": "Una niña saludando junto a su tableta y su libro de matemáticas durante una clase",
  "Two students in an online Spanish lesson with Rosa on the laptop": "Dos estudiantes en una clase de español en línea con Rosa en la computadora",
  "A student writing next to Spanish picture cards and a storybook": "Una niña escribiendo junto a tarjetas con dibujos y un libro de cuentos en español",
  "Four students reading their Spanish books around a table": "Cuatro estudiantes leyendo sus libros de español alrededor de una mesa",
  "A student with a yellow bow working in her Spanish spelling book": "Una niña con un moño amarillo trabajando en su cuaderno de ortografía",
  "A student matching Spanish syllables to make words in a workbook": "Un niño uniendo sílabas para formar palabras en su cuaderno",
  "A student working on graphs on a tablet with a calculator and notebook": "Un estudiante trabajando con gráficas en una tableta, con calculadora y cuaderno",
  "Main": "Principal",
  "Photos from our classes": "Fotos de nuestras clases",
  "carousel": "carrusel",
};

// ---------- helpers ----------
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// The text inside <span data-lang="xx">…</span>, allowing spans inside it
function langPart(html, lang) {
  const open = `<span data-lang="${lang}">`;
  const at = html.indexOf(open);
  if (at < 0) return strip(html);
  const end = matchSpan(html, at);
  return strip(html.slice(at + open.length, end - "</span>".length));
}

// Index just past the </span> that closes the <span ...> starting at `at`
function matchSpan(html, at) {
  let depth = 0;
  const re = /<span\b|<\/span>/g;
  re.lastIndex = at;
  let m;
  while ((m = re.exec(html))) {
    depth += m[0] === "</span>" ? -1 : 1;
    if (depth === 0) return re.lastIndex;
  }
  throw new Error("Unclosed <span> near: " + html.slice(at, at + 80));
}

function removeLang(html, lang) {
  const open = `<span data-lang="${lang}">`;
  let at;
  while ((at = html.indexOf(open)) >= 0) {
    html = html.slice(0, at) + html.slice(matchSpan(html, at));
  }
  return html;
}

// ---------- FAQ search data (built from the <details class="qa"> items) ----------
function faqLd(lang) {
  const items = [...en.matchAll(/<details class="qa">([\s\S]*?)<\/details>/g)].map((m) => {
    const q = m[1].match(/<summary>([\s\S]*?)<\/summary>/)[1];
    const paras = [...m[1].matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((p) => langPart(p[1], lang)); // small print included
    return { "@type": "Question", name: langPart(q, lang), acceptedAnswer: { "@type": "Answer", text: paras.join(" ") } };
  });
  return JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: items }, null, 2);
}
const setFaq = (html, lang) =>
  html.replace(/<script type="application\/ld\+json" id="ld-faq">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="ld-faq">\n${faqLd(lang)}\n</script>`);

en = setFaq(en, "en");
writeFileSync(enPath, en);

// ---------- Spanish page ----------
const cut = en.indexOf('<script src="https://cdn.jsdelivr.net/npm/lenis');
if (cut < 0) throw new Error("Could not find the Lenis <script> tag that ends the page markup.");
let page = en.slice(0, cut);
const scripts = en.slice(cut);

page = page.replace('<html lang="en" data-page-lang="en">', '<html lang="es" data-page-lang="es">');
page = removeLang(page, "en");

// head values
const set = (re, val) => { if (!re.test(page)) throw new Error("Not found in <head>: " + re); page = page.replace(re, val); };
set(/<title>[^<]*<\/title>/, `<title>${ES.title}</title>`);
set(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${ES.description}">`);
set(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}es/">`);
set(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${ES.ogTitle}">`);
set(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${ES.ogDescription}">`);
set(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${SITE}es/">`);
set(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${SITE}img/share-es.jpg">`);
set(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${ES.ogImageAlt}">`);
set(/<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="es_MX">/,
  '<meta property="og:locale" content="es_MX">\n<meta property="og:locale:alternate" content="en_US">');
page = page.replace(/("description": )"[^"]*"/, `$1${JSON.stringify(ES.ldDescription)}`);
page = setFaq(page, "es");
page = page.replace(/<!-- GOOGLE SEARCH CONSOLE:[^>]*-->\n/, "");

// the switch: Spanish is the current page now
page = page.replace(/(<a [^>]*data-setlang="en"[^>]*) href="\.\/"([^>]*?) aria-current="page"/g, '$1 href="../"$2')
           .replace(/(<a [^>]*data-setlang="es"[^>]*) href="es\/"([^>]*?)>/g, '$1 href="./"$2 aria-current="page">');

// relative paths move up one folder
page = page.replace(/\b(src|href)="(?!https?:|mailto:|tel:|sms:|#|\.\.?\/|data:|\/)([^"]+)"/g, '$1="../$2"');

// attributes without a Spanish span
const missing = new Set();
page = page.replace(/\b(alt|aria-label|aria-roledescription)="([^"]+)"/g, (all, a, v) => {
  if (ATTR[v]) return `${a}="${ATTR[v]}"`;
  if (/[a-z]/.test(v) && a === "alt" && !/Elizondo/.test(v)) missing.add(v);
  return all;
});

const note = "<!-- MADE BY scripts/build-es.mjs FROM index.html. Do not edit this file: edit index.html, then run  node scripts/build-es.mjs -->\n";
mkdirSync(join(root, "es"), { recursive: true });
writeFileSync(join(root, "es", "index.html"), page.replace("<!DOCTYPE html>\n", "<!DOCTYPE html>\n" + note) + scripts);

console.log("Wrote es/index.html and refreshed the FAQ search data.");
if (missing.size) {
  console.log("\nThese photo descriptions have no Spanish yet (add them to ATTR in scripts/build-es.mjs):");
  for (const v of missing) console.log("  - " + v);
}
