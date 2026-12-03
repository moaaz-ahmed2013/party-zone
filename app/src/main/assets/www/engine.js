// Shared Game Engine & Data (Node + Browser compatible)
const TRIVIA_BANK = [
  { cat: "أفلام", q: "في فيلم Inception، ما هي الأداة التي يستخدمها كوب ليعرف هل هو في حلم أم واقع؟", opts: ["نرد أحمر", "بلبل دوّار (Totem)", "ساعة رملية", "عملة ذهبية"], ans: 1 },
  { cat: "أفلام", q: "من هو الممثل الذي جسّد شخصية الجوكر في فيلم The Dark Knight عام 2008؟", opts: ["واكين فينيكس", "هيث ليدجر", "جاريد ليتو", "جاك نيكلسون"], ans: 1 },
  { cat: "أفلام", q: "ما اسم الكوكب الجليدي ذو الأمواج العملاقة في فيلم Interstellar؟", opts: ["كوكب ميلر", "كوكب مان", "كوكب باندورا", "كوكب أراكيس"], ans: 0 },
  { cat: "أفلام", q: "في سلسلة Spider-Man، ما اسم عم بيتر باركر؟", opts: ["العم بن", "العم هاري", "العم توني", "العم نيد"], ans: 0 },
  { cat: "معلومات عامة", q: "ما هو أسرع حيوان بري في العالم؟", opts: ["الأسد", "الفهد (الشيتا)", "الغزال", "النمر"], ans: 1 },
  { cat: "معلومات عامة", q: "كم عدد لاعبي فريق كرة القدم الأساسيين داخل الملعب؟", opts: ["9 لاعبين", "10 لاعبين", "11 لاعباً", "12 لاعباً"], ans: 2 },
  { cat: "معلومات عامة", q: "ما هو الكوكب الأكبر حجماً في المجموعة الشمسية؟", opts: ["زحل", "المريخ", "المشتري", "نبتون"], ans: 2 },
  { cat: "معلومات عامة", q: "في أي دولة تقع أهرامات الجيزة؟", opts: ["السودان", "مصر", "المكسيك", "العراق"], ans: 1 },
  { cat: "ألعاب", q: "في لعبة Minecraft، ما اسم البُعد الذي يعيش فيه تنين الإندر؟", opts: ["The Nether", "The End", "The Aether", "Deep Dark"], ans: 1 },
  { cat: "ألعاب", q: "ما اسم بطل لعبة Red Dead Redemption 2 الأساسي؟", opts: ["جون مارستون", "آرثر مورغان", "داتش فان دير ليند", "تريفور فيليبس"], ans: 1 }
];

const DRAW_WORDS = [
  "صاروخ", "بطيخة", "تنين", "روبوت", "أهرامات", "سفينة فضاء", "بيتزا", "قطة", "قلعة", "سيارة سباق", "شمسية", "ساعة"
];

function generateMaze(size = 9) {
  // Simple guaranteed-solvable grid maze (0=path, 1=wall, 2=key, 3=door/exit)
  const grid = Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => (r === 0 || c === 0 || r === size - 1 || c === size - 1 ? 1 : 0))
  );
  // Inner obstacles with guaranteed corridors
  for (let r = 2; r < size - 2; r += 2) {
    for (let c = 2; c < size - 2; c += 2) {
      grid[r][c] = 1;
      if (c + 1 < size - 2) grid[r][c + 1] = 1;
    }
  }
  grid[1][1] = 0; // P1 start
  grid[1][2] = 0; // P2 start
  grid[size - 2][1] = 2; // Key
  grid[size - 2][size - 2] = 3; // Exit Door
  return grid;
}

if (typeof module !== "undefined") {
  module.exports = { TRIVIA_BANK, DRAW_WORDS, generateMaze };
}
