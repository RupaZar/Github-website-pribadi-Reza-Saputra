const HEIRS = [
  { name: "Phainon",   core: "Coreflame of Worldbearing",  title: "The Chosen One", src: "audio01-phainon.mp3",   color: "#ffdc67", sigil: "✦" },
  { name: "Mydei",     core: "Coreflame of Strife",        title: "Phoenix", src: "audio02-mydei.mp3",     color: "#ff6b5e", sigil: "✹" },
  { name: "Aglaea",    core: "Coreflame Romance",        title: "Fame Is a Gun", src: "audio03-aglaea.mp3",    color: "#f2c35b", sigil: "❖" },
  { name: "Tribbie",   core: "Coreflame Passage",        title: "Shatter Me", src: "audio04-tribbie.mp3",   color: "#ff9ad5", sigil: "✧" },
  { name: "Castorice", core: "Coreflame Death",        title: "I Really Want To Stay At your House", src: "audio05-castorice.mp3", color: "#a592ff", sigil: "☾" },
  { name: "Anaxa",     core: "Coreflame Reason",        title: "Ruler Of My Heart", src: "audio06-anaxa.mp3",     color: "#9ee0a5", sigil: "✺" },
  { name: "Hyacine",   core: "Coreflame of Sky",     title: "The Moon Will Sing", src: "audio07-hyacine.mp3",   color: "#8ecae6", sigil: "❋" },
  { name: "Cipher",    core: "Coreflame of Trickery",title: "Dormant Craving", src: "audio08-cipher.mp3",    color: "#c9a0ff", sigil: "✸" },
  { name: "Cerydra",   core: "Coreflame Law",        title: "Villain", src: "audio09-cerydra.mp3",   color: "#efe6c8", sigil: "❈" },
  { name: "Hysilens",  core: "Coreflame Ocean",        title: "The Jester And The Queen", src: "audio10-hysilens.mp3",  color: "#5fd0c8", sigil: "❂" },
  { name: "Evernight", core: "Coreflame of Time",    title: "Run Rabbit", src: "audio11-evernight.mp3", color: "#7f8cff", sigil: "✷" },
  { name: "Dan Heng · Permansor Terrae", core: "Coreflame Earth", title: "The Story of A Warrior", src: "audio12-danheng.mp3", color: "#6ec3a0", sigil: "⚝" }
];

const HEIR_DETAILS = {
  "Phainon":   { epithet: "The hero who engraves the marks of eternity", desc: "Pahlawan dari Aedes Elysiae yang mewarisi Coreflame Strife." },
  "Aglaea":    { epithet: "The Goldweaver", desc: "Pemimpin Okhema yang memandu para Chrysos Heirs." },
  "Hyacine":   { epithet: "Physician of the Sky", desc: "Tabib dengan Coreflame Sky yang diwarisi dari Aquila." },
  "Evernight": { epithet: "The Other Side of March 7th", desc: "Kepribadian lain March 7th yang memperoleh Coreflame Time dari Oronyx." }
};

const HEIR_QUOTES = {
  "Phainon":   { fx: "rise",     q: "Api yang kubawa bukan untuk membakar, melainkan untuk menerangi langkah orang lain." },
  "Mydei":     { fx: "blast",    q: "Luka hanyalah bukti bahwa aku masih berdiri." },
  "Aglaea":    { fx: "spiral",   q: "Benang sekecil apa pun, bila ditenun dengan sabar, bisa menjadi jubah bagi seluruh kota." },
  "Tribbie":   { fx: "confetti", q: "Masa depan itu kejutan. Jemput saja sambil tersenyum!" },
  "Castorice": { fx: "drift",    q: "Perpisahan bukan akhir; ia hanya cara lain untuk mengenang dengan tenang." },
  "Anaxa":     { fx: "scan",     q: "Rasa ingin tahu adalah satu-satunya api yang tak pernah habis." },
  "Hyacine":   { fx: "float",    q: "Langit selalu cukup luas untuk menyembuhkan luka yang kau sembunyikan." },
  "Cipher":    { fx: "glitch",   q: "Tak semua kebenaran perlu diucapkan. Kadang cukup ditunjukkan lewat senyuman." },
  "Cerydra":   { fx: "crown",    q: "Kekuasaan sejati adalah menjaga yang kau pimpin, bukan sekadar memerintahnya." },
  "Hysilens":  { fx: "bubbles",  q: "Dengarkan lagunya. Bahkan laut pun menyimpan rindu." },
  "Evernight": { fx: "meteor",   q: "Malam memang panjang, tetapi ia memberi ruang bagi bintang untuk bersinar." },
  "Dan Heng · Permansor Terrae": { fx: "quake", q: "Bumi tidak berlari. Ia bertahan, dan itu sudah cukup menjadi kekuatan." }
};
