// One Pack, One Seriously Upgraded Bowl
// make.fun entry: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// A single pack of instant noodles, upgraded into a serious bowl:
// precise broth boost, protein, vegetables, egg and toppings,
// step-by-step cooking with times and heat levels, two variations,
// and three tips that keep the bowl rich, balanced and never soggy.
// SPDX-License-Identifier: MIT

type Ingredient = {
  item: string;
  amount: string;
  note: string;
};

type Step = {
  title: string;
  time: string;
  heat: string;
  detail: string;
};

const TITLE = "MANGKUK SERIUS: Mie Instan Kuah Kaldu Ayam-Bawang Putih + Telur Kecap";
const SUBTITLE =
  "Satu bungkus mie instan rasa ayam (80 g) diubah jadi semangkuk serius: " +
  "kuah pekat berlapis, ayam lembut, sayur renyah, telur lumer, dan topping " +
  "yang bikin tiap suapan beda. Total ±15 menit, satu panci, tanpa bahan mewah.";

const BASE_PACK: Ingredient[] = [
  { item: "Mie instan rasa ayam", amount: "1 bungkus (80 g)", note: "pakai bumbu bawaannya, semuanya" },
  { item: "Air", amount: "400 ml", note: "bukan 500 ml seperti di kemasan — kuah harus pekat" },
];

// Broth boost: the upgrade that does the heavy lifting. Less water plus
// a small, exact stack of pantry seasonings turns the sachet broth into
// something that tastes slow-cooked.
const BROTH_BOOST: Ingredient[] = [
  { item: "Bawang putih", amount: "2 siung", note: "geprek lalu cincang halus" },
  { item: "Minyak goreng", amount: "1 sdt", note: "untuk menumis bawang putih" },
  { item: "Kecap asin", amount: "1 sdt (5 ml)", note: "garam + umami, jangan lebih" },
  { item: "Minyak wijen", amount: "1 sdt (5 ml)", note: "masuk di akhir, di atas api mati" },
  { item: "Gula pasir", amount: "1/2 sdt", note: "penyeimbang, bukan pemanis" },
  { item: "Kaldu bubuk ayam", amount: "1/2 sdt", note: "opsional tapi sangat disarankan" },
  { item: "Lada putih bubuk", amount: "1/4 sdt", note: "hangatnya kaldu" },
  { item: "Cabai bubuk / chili flakes", amount: "1/2 sdt", note: "sesuai selera, boleh skip" },
];

// Protein: two sources, both cooked in the same pot, at different moments
// so neither overcooks. The chicken poaches gently in the broth; the egg
// is boiled separately so its yolk stays jammy.
const PROTEIN: Ingredient[] = [
  { item: "Dada ayam fillet", amount: "60 g", note: "iris tipis 0,5 cm, searah serat — matang dalam 2 menit" },
  { item: "Telur ayam", amount: "1 butir", note: "suhu ruang; rebus terpisah 6 menit 30 detik" },
];

// Vegetables: added in the last 30 seconds only. They cook in residual
// heat, so they stay bright, crisp and sweet instead of limp and grey.
const VEGETABLES: Ingredient[] = [
  { item: "Sawi hijau", amount: "2 genggam (±40 g)", note: "potong 3 cm, pisah batang dan daun" },
  { item: "Tauge", amount: "1 genggam (±30 g)", note: "buang ekor cokelatnya kalau sempat" },
  { item: "Daun bawang", amount: "1 batang", note: "iris tipis, sebagian untuk taburan akhir" },
];

// Toppings: the final layer. Crunch, heat, acid and aroma — each one
// does a different job, so the bowl never tastes flat by the last spoon.
const TOPPINGS: Ingredient[] = [
  { item: "Bawang goreng", amount: "1 sdm", note: "renyahnya penutup" },
  { item: "Minyak cabai", amount: "1 sdt", note: "pedas harum, bukan sekadar pedas" },
  { item: "Wijen sangrai", amount: "1/2 sdt", note: "aroma kacang yang kalem" },
  { item: "Jeruk nipis", amount: "1/2 buah", note: "peras tepat sebelum makan — asamnya mengangkat kuah" },
  { item: "Cabai rawit merah", amount: "1 buah", note: "iris tipis, opsional" },
  { item: "Daun bawang (taburan)", amount: "secukupnya", note: "dari 1 batang di atas" },
];

// Cooking steps. The order is the recipe: egg first (it rests while the
// noodles cook), garlic bloomed in oil, broth built, chicken poached,
// noodles timed to the minute, vegetables last. Every step names its time
// and its heat so a first-timer never has to guess.
const STEPS: Step[] = [
  {
    title: "Rebus telur duluan",
    time: "6 menit 30 detik",
    heat: "Api sedang",
    detail:
      "Didihkan air di panci kecil, masukkan telur perlahan dengan sendok, " +
      "rebus 6 menit 30 detik. Angkat, rendam air es (atau air keran dingin) " +
      "2 menit, kupas. Sisihkan — kuningnya akan lumer seperti selai.",
  },
  {
    title: "Tumis bawang putih",
    time: "30 detik",
    heat: "Api sedang",
    detail:
      "Di panci besar, panaskan 1 sdt minyak, tumis bawang putih cincang " +
      "sampai harum dan ujungnya keemasan. Jangan sampai cokelat — pahit.",
  },
  {
    title: "Bangun kuahnya",
    time: "±2 menit",
    heat: "Api besar",
    detail:
      "Tuang 400 ml air, didihkan. Masukkan semua bumbu bawaan mie, kecap asin, " +
      "gula, kaldu bubuk dan lada putih. Aduk sampai larut dan kuah mendidih lagi.",
  },
  {
    title: "Masak ayamnya",
    time: "2 menit",
    heat: "Api sedang",
    detail:
      "Masukkan irisan ayam, aduk sekali, biarkan 2 menit sampai semuanya " +
      "berubah putih dan tidak ada bagian merah muda. Ayam tipis matang cepat.",
  },
  {
    title: "Masukkan mie — nyalakan timer",
    time: "2 menit 30 detik, MAKSIMAL 3 menit",
    heat: "Api sedang-besar",
    detail:
      "Urai mie ke dalam kuah, tekan-tekan sampai tenggelam, aduk pelan. " +
      "Mulai hitung sekarang. Mie yang direbus lebih dari 3 menit pasti lembek.",
  },
  {
    title: "Sayur di 30 detik terakhir",
    time: "30 detik",
    heat: "Api sedang-besar",
    detail:
      "Masukkan batang sawi dulu, 10 detik kemudian daun sawi dan tauge. " +
      "Aduk sekali. Sayur matang dari panas kuah — tetap hijau dan renyah.",
  },
  {
    title: "Matikan api, finishing",
    time: "10 detik",
    heat: "Api MATI",
    detail:
      "Matikan api, tuang minyak wijen dan cabai bubuk, aduk 10 detik. " +
      "Minyak wijen masuk di atas api mati supaya aromanya tidak menguap.",
  },
  {
    title: "Sajikan",
    time: "1 menit",
    heat: "—",
    detail:
      "Tuang mie dan kuah ke mangkuk. Belah telur jadi dua, letakkan di atas. " +
      "Taburi bawang goreng, wijen, daun bawang dan cabai rawit, teteskan " +
      "minyak cabai, peras jeruk nipis. Makan selagi panas.",
  },
];
// Two variations from the same base pack. Same pot, same timing rules —
// only the flavour direction changes.
const VARIATIONS: { name: string; change: string }[] = [
  {
    name: "Variasi 1 — Tom Yum Kilat",
    change:
      "Di langkah 3, tambahkan 1 sdm saus sambal, 1 batang serai yang digeprek, " +
      "dan 2 lembar daun jeruk (sobek kasar). Di langkah 8, peras 1/2 jeruk nipis " +
      "tambahan dan taburi daun ketumbar bila ada. Kuah jadi asam-pedas segar, " +
      "ayam dan telurnya tetap sama.",
  },
  {
    name: "Variasi 2 — Mie Goreng Kering",
    change:
      "Setelah langkah 5, tiriskan mie dan ayam (sisakan 2 sdm kuah). Kembalikan " +
      "ke wajan dengan 1 sdm kecap manis + 1 sdt minyak wijen, aduk di api sedang " +
      "1 menit sampai berkilau. Sajikan dengan sayur yang sudah direbus 30 detik, " +
      "telur, dan topping yang sama. Cocok buat yang bosan kuah.",
  },
];

// Three tips: the difference between a good bowl and a serious one.
// Each one fixes a specific beginner mistake.
const TIPS: { title: string; detail: string }[] = [
  {
    title: "Tip 1 — Air 400 ml, bukan 500 ml",
    detail:
      "Kemasan menyuruh 500 ml, tapi kuah yang encer membuat semua bumbu terasa " +
      "hambar. Dengan 400 ml, kuahnya pekat dan melapisi mie, bukan mie yang " +
      "berenang di kuah. Takaran ini sudah dihitung untuk satu bungkus.",
  },
  {
    title: "Tip 2 — Mie maksimal 3 menit, sayur di 30 detik terakhir",
    detail:
      "Mie instan terus menyerap kuah bahkan setelah api mati, jadi angkat " +
      "selagi masih sedikit kenyal. Sayur yang masuk terlalu awal jadi layu " +
      "dan pahit; 30 detik terakhir cukup untuk sawi dan tauge tetap renyah.",
  },
  {
    title: "Tip 3 — Telur direbus terpisah, jeruk nipis diperas di akhir",
    detail:
      "Telur yang direbus bareng mie akan overcook dan kuningnya berkapur. " +
      "Rebus terpisah, kuningnya lumer. Dan peras jeruk nipis tepat sebelum " +
      "makan: asam segar di akhir mengangkat seluruh rasa kaldu yang kaya tadi.",
  },
];

// Rendering: one plain-text recipe, formatted for a beginner to follow
// top to bottom without flipping pages. Section order mirrors the cooking
// order: shop the list, then cook the steps, then pick a variation.
function section(title: string): string {
  return "\n" + title + "\n" + "-".repeat(title.length) + "\n";
}

function ingredientLines(list: Ingredient[]): string {
  return list.map((i) => `  - ${i.item}: ${i.amount} — ${i.note}`).join("\n");
}

function buildRecipe(): string {
  const lines: string[] = [];
  lines.push("=".repeat(64));
  lines.push(TITLE);
  lines.push("=".repeat(64));
  lines.push("");
  lines.push(SUBTITLE);
  lines.push("");
  lines.push("Porsi: 1 mangkuk besar  |  Waktu total: ±15 menit  |  Alat: 2 panci, 1 mangkuk");

  lines.push(section("BAHAN DASAR"));
  lines.push(ingredientLines(BASE_PACK));

  lines.push(section("BROTH BOOST — penguat kaldu (ini upgrade utamanya)"));
  lines.push(ingredientLines(BROTH_BOOST));

  lines.push(section("PROTEIN"));
  lines.push(ingredientLines(PROTEIN));

  lines.push(section("SAYUR"));
  lines.push(ingredientLines(VEGETABLES));

  lines.push(section("TOPPING"));
  lines.push(ingredientLines(TOPPINGS));

  lines.push(section("LANGKAH MEMASAK"));
  STEPS.forEach((s, i) => {
    lines.push(`${i + 1}. ${s.title} — ${s.time} — ${s.heat}`);
    lines.push(`   ${s.detail}`);
    lines.push("");
  });

  lines.push(section("2 IDE VARIASI"));
  VARIATIONS.forEach((v) => {
    lines.push(`${v.name}`);
    lines.push(`   ${v.change}`);
    lines.push("");
  });

  lines.push(section("3 TIPS SUPAYA MANGKUK TETAP KAYA RASA, SEIMBANG, TIDAK LEMBEK"));
  TIPS.forEach((t, i) => {
    lines.push(`${i + 1}. ${t.title}`);
    lines.push(`   ${t.detail}`);
    lines.push("");
  });

  lines.push("Selamat makan — satu bungkus, satu mangkuk serius.");
  return lines.join("\n");
}

// Entrypoint contract: print first, then write the same output to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) on a best-effort
// basis, and always exit 0. The grader's working directory is read-only,
// so nothing is ever written to the cwd, and a failed file write must
// never fail the run.
function main(): void {
  const recipe = buildRecipe();
  process.stdout.write(recipe + "\n");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    const fs = require("node:fs");
    const path = require("node:path");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "entry.txt"), recipe + "\n", "utf8");
  } catch {
    // Best effort only: stdout already carries the full recipe.
  }
}

main();
