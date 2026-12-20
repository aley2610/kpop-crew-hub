const store = (k, fb) => JSON.parse(localStorage.getItem(k)) || fb;
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let currentUser = store("hub_user", null);
let groups = store("hub_groups", {});
let activeCode = localStorage.getItem("hub_active_code") || null;
let unsubscribeGroup = null;

// Toast Bildirim
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2600);
}

const dailyQuestions = [
  "Bugün seni en çok ne güldürdü? 😄",
  "Şu an canın hangi yemek/tatlıyı çekiyor? 🍜",
  "Bugünkü modunu bir K-Pop şarkısıyla anlat! 🎧",
  "En son hangi K-Drama'yı veya MV'yi izledin? 🎬",
  "Bugün kendine nasıl iyi baktın? ✨"
];

const rarities = ["COMMON", "COMMON", "COMMON", "RARE", "RARE", "HOLO"];

const gachaPool = [
  { name: ",", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/,.jpeg" },
  { name: "11f79d01-d7e9-42e1-abe0-7a7d2e5fcdff", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/11f79d01-d7e9-42e1-abe0-7a7d2e5fcdff.jpeg" },
  { name: "180268da-abb6-4967-b26f-ceab8820b95f", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/180268da-abb6-4967-b26f-ceab8820b95f.jpg" },
  { name: "20230323-History-of-Kingdom-PartVI-Mujin-Concept-Photos-documents-17", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/20230323-History-of-Kingdom-PartVI-Mujin-Concept-Photos-documents-17.jpeg" },
  { name: "20230323-History-of-Kingdom-PartVI-Mujin-Concept-Photos-documents-22", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/20230323-History-of-Kingdom-PartVI-Mujin-Concept-Photos-documents-22.jpeg" },
  { name: "230927-KINGDOM-7TH-MINI-ALBUM-History-Of-Kingdom-PartVII-Jahan-Concept-Photos-documents-5", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/230927-KINGDOM-7TH-MINI-ALBUM-History-Of-Kingdom-PartVII-Jahan-Concept-Photos-documents-5.jpeg" },
  { name: "2d2bc273-5de4-46b1-9b75-adc7d90c6b8d", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/2d2bc273-5de4-46b1-9b75-adc7d90c6b8d.jpeg" },
  { name: "535ef6a4-03a7-4f23-b2eb-d8cd2e3cc504", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/535ef6a4-03a7-4f23-b2eb-d8cd2e3cc504.jpeg" },
  { name: "704bbfe8-20f4-45ac-a13b-93051bb69c14", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/704bbfe8-20f4-45ac-a13b-93051bb69c14.jpeg" },
  { name: "7b42b0cd-8a93-4ea4-b587-4e89cbb0770f", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/7b42b0cd-8a93-4ea4-b587-4e89cbb0770f.jpeg" },
  { name: "9' space on Twitter", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/9' space on Twitter.jfif" },
  { name: "9703c8a7gy1g7wyvi0ysrj21ab1xgx6q", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/9703c8a7gy1g7wyvi0ysrj21ab1xgx6q.jpeg" },
  { name: "choi san", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/choi san.jpeg" },
  { name: "DINO-Mixtape-Wait-Concept-Photos-documents-3", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/DINO-Mixtape-Wait-Concept-Photos-documents-3.jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-10(2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-10(2).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-12(2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-12(2).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-2(4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-2(4).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-25", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-25.jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-5(2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-5(2).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-5(4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-5(4).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-6", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-6.jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-7(15)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-7(15).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-7(2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-7(2).jpeg" },
  { name: "ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-9(2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ENHYPEN-ORANGE-BLOOD-The-5th-Mini-Album-Concept-Photos-documents-9(2).jpeg" },
  { name: "Felix", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Felix.jpeg" },
  { name: "Felixkoo", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Felixkoo.jpeg" },
  { name: "Frl3goracAEamkT", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Frl3goracAEamkT.jpeg" },
  { name: "giselle (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/giselle (2).jpg" },
  { name: "giselle (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/giselle (3).jpg" },
  { name: "Giselle-1", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Giselle-1.jfif" },
  { name: "giselle", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/giselle.jfif" },
  { name: "giselle", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/giselle.jpg" },
  { name: "GNoQHpPWIAAX1XZ", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/GNoQHpPWIAAX1XZ.jpg" },
  { name: "HEESEUNG", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/HEESEUNG.jpeg" },
  { name: "Hongjong", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Hongjong.jpg" },
  { name: "Hongjoong (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Hongjoong (1).jpg" },
  { name: "Hongjoong", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Hongjoong.jpg" },
  { name: "indir (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/indir (1).jpeg" },
  { name: "Jongho", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Jongho.jpg" },
  { name: "Jung Wooyoung", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Jung Wooyoung.jpg" },
  { name: "KANGDANIEL", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/KANGDANIEL.jpeg" },
  { name: "karina (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina (2).jfif" },
  { name: "karina (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina (2).jpeg" },
  { name: "karina (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina (3).jfif" },
  { name: "karina (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina (3).jpeg" },
  { name: "karina (4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina (4).jpeg" },
  { name: "karina (5)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina (5).jpeg" },
  { name: "karina", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina.jfif" },
  { name: "Karina", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Karina.jpeg" },
  { name: "karina", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/karina.jpg" },
  { name: "Kim Hongjoong", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Kim Hongjoong.jpg" },
  { name: "Mingi (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Mingi (1).jpg" },
  { name: "MINGI (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/MINGI (2).jpg" },
  { name: "Mingi (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Mingi (3).jpg" },
  { name: "Mingi (4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Mingi (4).jpg" },
  { name: "mingi (5)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/mingi (5).jpg" },
  { name: "mingi (6)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/mingi (6).jpg" },
  { name: "mingi (7)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/mingi (7).jpg" },
  { name: "Mingi Ateez (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Mingi Ateez (1).jpg" },
  { name: "Mingi Ateez", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Mingi Ateez.jpg" },
  { name: "Mingi", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Mingi.jpg" },
  { name: "Minju-for-Clarins-x-Cosmopolitan-Korea-2022-documents-1(1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Minju-for-Clarins-x-Cosmopolitan-Korea-2022-documents-1(1).jpeg" },
  { name: "NCT-Wish-WISH-concept-photos-documents-1", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/NCT-Wish-WISH-concept-photos-documents-1.jpeg" },
  { name: "ningning (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ningning (2).jfif" },
  { name: "ningning (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ningning (3).jfif" },
  { name: "ningning", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ningning.jfif" },
  { name: "ningning", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/ningning.jpg" },
  { name: "SAN & SEONGHWA", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/SAN & SEONGHWA.jpg" },
  { name: "san (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/san (1).jpg" },
  { name: "San (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/San (2).jpg" },
  { name: "San (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/San (3).jpg" },
  { name: "San (4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/San (4).jpg" },
  { name: "san (5)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/san (5).jpg" },
  { name: "San", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/San.jpg" },
  { name: "sannie (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/sannie (2).jpg" },
  { name: "sannie", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/sannie.jpg" },
  { name: "SEO SOOJIN “AGASSI” SOLO DEBUT", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/SEO SOOJIN “AGASSI” SOLO DEBUT.jpeg" },
  { name: "SEONGHWA (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/SEONGHWA (2).jpg" },
  { name: "seonghwa (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/seonghwa (3).jpg" },
  { name: "seonghwa (4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/seonghwa (4).jpg" },
  { name: "Seonghwa (5)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Seonghwa (5).jpg" },
  { name: "Seonghwa (6)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Seonghwa (6).jpg" },
  { name: "Seonghwa", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Seonghwa.jpg" },
  { name: "Seongwha (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Seongwha (2).jpg" },
  { name: "SEONGWHA", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/SEONGWHA.jpg" },
  { name: "SOOJIN MONA LISA MV TEASER 🍒👸🏻 (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/SOOJIN MONA LISA MV TEASER 🍒👸🏻 (1).jpg" },
  { name: "Taeyeon-To-X-Image-Teasers-documents-2(1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Taeyeon-To-X-Image-Teasers-documents-2(1).jpeg" },
  { name: "Taeyeon-Weekend-Concept-Teaser-Images-documents-1(1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Taeyeon-Weekend-Concept-Teaser-Images-documents-1(1).jpeg" },
  { name: "Taeyeon-Weekend-Concept-Teaser-Images-documents-15", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Taeyeon-Weekend-Concept-Teaser-Images-documents-15.jpeg" },
  { name: "Taeyeon-Weekend-Concept-Teaser-Images-documents-19", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Taeyeon-Weekend-Concept-Teaser-Images-documents-19.jpeg" },
  { name: "Update_ IZ_ONE Captivates With Glimpse Of “Secret Story Of The Swan” Choreo And More In New MV Teaser", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Update_ IZ_ONE Captivates With Glimpse Of “Secret Story Of The Swan” Choreo And More In New MV Teaser.jpeg" },
  { name: "WayV-2nd-album-On-My-Youth-concept-photos-documents-13(2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/WayV-2nd-album-On-My-Youth-concept-photos-documents-13(2).jpeg" },
  { name: "WayV-Poppin-Love-concept-photos-documents-10", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/WayV-Poppin-Love-concept-photos-documents-10.jpeg" },
  { name: "WayV-Poppin-Love-concept-photos-documents-17", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/WayV-Poppin-Love-concept-photos-documents-17.jpeg" },
  { name: "WayV-Poppin-Love-concept-photos-documents-7", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/WayV-Poppin-Love-concept-photos-documents-7.jpeg" },
  { name: "winter (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/winter (2).jfif" },
  { name: "winter (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/winter (3).jfif" },
  { name: "winter", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/winter.jfif" },
  { name: "winter", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/winter.jpg" },
  { name: "Wonbin🎸", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Wonbin🎸.jpeg" },
  { name: "Wooyoung (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Wooyoung (2).jpg" },
  { name: "wooyoung (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/wooyoung (3).jpg" },
  { name: "Wooyoung Ateez", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Wooyoung Ateez.jpg" },
  { name: "Wooyoung", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Wooyoung.jpg" },
  { name: "YUNHO (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/YUNHO (1).jpg" },
  { name: "YUNHO (2)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/YUNHO (2).jpg" },
  { name: "Yunho (3)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Yunho (3).jpg" },
  { name: "yunho (4)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/yunho (4).jpg" },
  { name: "yunho (5)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/yunho (5).jpg" },
  { name: "Yunho Ateez", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/Yunho Ateez.jpg" },
  { name: "YUNHO", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/YUNHO.jpg" },
  { name: "^_−☆", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/^_−☆.jpeg" },
  { name: "© 𝐦𝐨𝐜𝐡𝐢𝐟𝐥𝐰𝐫", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/© 𝐦𝐨𝐜𝐡𝐢𝐟𝐥𝐰𝐫.jpeg" },
  { name: "· ͟͟͞͞➳❥  Mingi ATEEZ", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/· ͟͟͞͞➳❥  Mingi ATEEZ.jpg" },
  { name: "· ͟͟͞͞➳❥  San ATEEZ", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/· ͟͟͞͞➳❥  San ATEEZ.jpg" },
  { name: "· ͟͟͞͞➳❥  Yeosang ATEEZ", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/· ͟͟͞͞➳❥  Yeosang ATEEZ.jpg" },
  { name: "★ winter IG update", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/★ winter IG update.jpg" },
  { name: "☆", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/☆.jpeg" },
  { name: "♡ (1)", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/♡ (1).jpeg" },
  { name: "♡⸝⸝", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/♡⸝⸝.jpeg" },
  { name: "✩ Hongjoong", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/✩ Hongjoong.jpg" },
  { name: "✿", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/✿.jpeg" },
  { name: "𝐂𝐡𝐨𝐢 𝒀𝒆𝒐𝒏𝒋𝒖𝒏♡︎", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/𝐂𝐡𝐨𝐢 𝒀𝒆𝒐𝒏𝒋𝒖𝒏♡︎.jpeg" },
  { name: "𝐉𝐞𝐨𝐧𝐠𝐡𝐚𝐧 ː 𝐒𝐞𝐯𝐞𝐧𝐭𝐞𝐞𝐧_@𝗇𝗃𝗋𝖻", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/𝐉𝐞𝐨𝐧𝐠𝐡𝐚𝐧 ː 𝐒𝐞𝐯𝐞𝐧𝐭𝐞𝐞𝐧_@𝗇𝗃𝗋𝖻.jpeg" },
  { name: "𝐚𝐮𝐝𝐫𝐞𝐲", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/𝐚𝐮𝐝𝐫𝐞𝐲.jpeg" },
  { name: "𝓣𝓪𝓮𝔂𝓮𝓸𝓷 🍭", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/𝓣𝓪𝓮𝔂𝓮𝓸𝓷 🍭.jpeg" },
  { name: "𝘓𝘦𝘦 𝘍𝘦𝘭𝘪𝘹 🧸", rarity: rarities[Math.floor(Math.random() * rarities.length)], img: "images/𝘓𝘦𝘦 𝘍𝘦𝘭𝘪𝘹 🧸.jpeg" }
];

const bubbleMessages = [
  "Bias'ından: Bugün çok çalıştın, biraz dinlenmeyi hak ediyorsun 💜",
  "San (ATEEZ): Kendine güven, harika işler başaracaksın 🎀",
  "Mingi (ATEEZ): Unutma, ne yaparsan yap seninle gurur duyuyoruz! ✨",
  "Hongjoong (ATEEZ): Kendi ışığına inan, hep parlayacaksın 🌟",
  "Seonghwa (ATEEZ): Su içmeyi unutma ve bu gece erken uyu! 🌙",
  "Wooyoung (ATEEZ): Gülüşün herkesin gününü güzelleştiriyor 💖",
  "Felix (Stray Kids): Seni kocaman sarıyorum, her şey yoluna girecek! ☀️",
  "Hyunjin (Stray Kids): Bugün kendine bir güzellik yap, hak ettin 🎨",
  "Wonyoung (IVE): Lucky Vicky enerjini hiç kaybetme! 🍀",
  "Karina (aespa): Harika görünüyorsun, özgüvenini yüksek tut! ⚡",
  "Jungkook (BTS): Bugün de çok tatlı ve güçlüsün! 🐰",
  "Taehyung (BTS): Güzel müzikler dinleyip biraz nefes al 🎷",
  "Soobin (TXT): Yarın bugünden çok daha güzel olacak 🫶",
  "Heeseung (ENHYPEN): Çalışmalarının karşılığını kesinlikle alacaksın 🔥"
];

const fortunes = [
  "Bugün harika bir haber alacaksın! Şanslı şarkın: IVE - I AM ✨",
  "Kahve molası ver, güzel dedikodular yolda ☕",
  "Yeni bir bias bulma ihtimalin çok yüksek 👀",
  "Gülüşün bugün birinin gününü aydınlatacak 💜"
];

const blindIdols = [
  "San (ATEEZ)", "Mingi (ATEEZ)", "Hongjoong (ATEEZ)", "Seonghwa (ATEEZ)",
  "Wooyoung (ATEEZ)", "Yunho (ATEEZ)", "Yeosang (ATEEZ)", "Jongho (ATEEZ)",
  "Felix (Stray Kids)", "Hyunjin (Stray Kids)", "Bang Chan (Stray Kids)", "Lee Know (Stray Kids)",
  "Wonyoung (IVE)", "Yujin (IVE)", "Karina (aespa)", "Winter (aespa)",
  "Hanni (NewJeans)", "Minji (NewJeans)", "Jungkook (BTS)", "V (BTS)", "Jimin (BTS)",
  "Soobin (TXT)", "Yeonjun (TXT)", "Heeseung (ENHYPEN)", "Sunghoon (ENHYPEN)",
  "Nayeon (TWICE)", "Lisa (BLACKPINK)", "Jennie (BLACKPINK)"
];

const idolBirthdays = [
  { name: "Felix (Stray Kids)", date: "09-15" },
  { name: "Jungkook (BTS)", date: "09-01" },
  { name: "Wonyoung (IVE)", date: "08-31" },
  { name: "San (ATEEZ)", date: "07-10" },
  { name: "Mingi (ATEEZ)", date: "08-09" },
  { name: "Hongjoong (ATEEZ)", date: "11-07" },
  { name: "Seonghwa (ATEEZ)", date: "04-03" },
  { name: "Karina (aespa)", date: "04-11" },
  { name: "Soobin (TXT)", date: "12-05" }
];

const wcSongsPool = [
  "ATEEZ - BOUNCY", "ATEEZ - Halazia", "ATEEZ - Answer", "ATEEZ - Crazy Form",
  "Stray Kids - God's Menu", "Stray Kids - LALALALA", "Stray Kids - S-Class",
  "IVE - I AM", "IVE - LOVE DIVE", "aespa - Supernova", "aespa - Drama",
  "NewJeans - Super Shy", "NewJeans - Hype Boy", "BTS - Spring Day", "BTS - Blood Sweat & Tears",
  "TXT - Sugar Rush Ride", "ENHYPEN - Bite Me", "ENHYPEN - Drunk-Dazed",
  "LE SSERAFIM - ANTIFRAGILE", "SEVENTEEN - Super"
];

const authScreen = document.getElementById("authScreen");
const lobbyScreen = document.getElementById("lobbyScreen");
const appScreen = document.getElementById("appScreen");

function showScreen(s) {
  [authScreen, lobbyScreen, appScreen].forEach(x => x.classList.add("hidden"));
  s.classList.remove("hidden");
}

function getGroup() {
  const g = groups[activeCode];
  if (!g) return null;
  g.dailyAnswers = g.dailyAnswers || []; g.quiz = g.quiz || []; g.events = g.events || [];
  g.watch = g.watch || []; g.expenses = g.expenses || []; g.capsules = g.capsules || [];
  g.moodHistory = g.moodHistory || []; g.studyTodos = g.studyTodos || []; g.trades = g.trades || [];
  g.postcards = g.postcards || []; g.activities = g.activities || []; g.gacha = g.gacha || [];
  g.customGachaPool = g.customGachaPool || []; g.playlist = g.playlist || []; g.gallery = g.gallery || [];
  g.memories = g.memories || []; g.chats = g.chats || []; g.bucket = g.bucket || [];
  g.dreams = g.dreams || []; g.exams = g.exams || [];
  g.flashcards = g.flashcards || [
    { q: "Hello Korece nasıl denir?", a: "Annyeonghaseyo (안녕하세요)" },
    { q: "Teşekkür ederim Korece nasıl denir?", a: "Gamsahabnida (감사합니다)" },
    { q: "Seni seviyorum Korece nasıl denir?", a: "Saranghae (사랑해)" },
    { q: "İngilizce 'Ambiguous' ne demek?", a: "Belirsiz, iki anlama gelebilen" },
    { q: "ATEEZ fandom adı nedir?", a: "ATINY" },
    { q: "Stray Kids fandom adı nedir?", a: "STAY" },
    { q: "IVE fandom adı nedir?", a: "DIVE" },
    { q: "ENHYPEN fandom adı nedir?", a: "ENGENE" }
  ];
  g.mvGuesses = g.mvGuesses || [
    { emoji: "🏴‍☠️🌶️", ans: "ATEEZ - BOUNCY" },
    { emoji: "👨‍🍳🔪🔥", ans: "Stray Kids - God's Menu" },
    { emoji: "✈️🌌✨", ans: "IVE - I AM" },
    { emoji: "💥🤖🌌", ans: "aespa - Supernova" },
    { emoji: "🐰⏳💖", ans: "NewJeans - Super Shy" },
    { emoji: "🌸🚂❄️", ans: "BTS - Spring Day" },
    { emoji: "🧛‍♂️🩸🔥", ans: "ENHYPEN - Bite Me" },
    { emoji: "🍬🍭🏝️", ans: "TXT - Sugar Rush Ride" },
    { emoji: "💎🦍💪", ans: "SEVENTEEN - Super" },
    { emoji: "🦁🔥👑", ans: "LE SSERAFIM - ANTIFRAGILE" }
  ];
  g.vision = g.vision || []; g.voices = g.voices || [];
  g.wishes = g.wishes || ["İyi ki varsın! 💜"];
  g.poll = g.poll || { q: "Bu akşam Watch Party'de ne izleyelim?", options: [{ text: "K-Pop MV Maratonu 🎬", votes: 0 }, { text: "K-Drama 🍿", votes: 0 }] };
  return g;
}

// Grubu hem telefonda/tarayıcıda (localStorage) hem Firebase'de kaydet
function saveGroup() {
  save("hub_groups", groups);
  if (!window.db) {
    console.warn("⚠️ window.db bulunamadı! index.html içinde Firebase bağlantısını kontrol et.");
    return;
  }
  if (activeCode && groups[activeCode]) {
    window.db.collection("groups").doc(activeCode).set(groups[activeCode], { merge: true })
      .then(() => console.log("✅ Firebase'e kaydedildi:", activeCode))
      .catch(err => console.error("❌ Firebase kayıt hatası:", err));
  }
}

// Seçili grubu Firebase'den gerçek zamanlı dinle
function listenToGroup(code) {
  if (!window.db || !code) return;
  if (unsubscribeGroup) unsubscribeGroup();

  unsubscribeGroup = window.db.collection("groups").doc(code).onSnapshot(doc => {
    if (doc.exists) {
      groups[code] = doc.data();
      save("hub_groups", groups);
      if (!appScreen.classList.contains("hidden")) {
        renderGroupApp();
      }
    }
  }, err => console.error("❌ Firebase dinleme hatası:", err));
}

function logActivity(msg) {
  const g = getGroup();
  const time = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  g.activities.unshift(`[${time}] ${msg}`);
  if (g.activities.length > 20) g.activities.pop();
}

function updateStreak() {
  const g = getGroup(), today = new Date().toISOString().slice(0, 10);
  if (g.lastActive === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  g.streak = (g.lastActive === yesterday) ? (g.streak || 1) + 1 : 1;
  g.lastActive = today; saveGroup();
}

function initApp() {
  applyTheme(); applyCustomBackground();
  if (!currentUser) showScreen(authScreen);
  else if (!activeCode || !groups[activeCode]) { renderLobby(); showScreen(lobbyScreen); }
  else {
    listenToGroup(activeCode);
    updateStreak();
    renderGroupApp();
    showScreen(appScreen);
  }
}

// KAYIT & LOBİ
document.getElementById("registerBtn").addEventListener("click", () => {
  const name = document.getElementById("regName").value.trim(), bday = document.getElementById("regBday").value;
  if (!name || !bday) return alert("İsim ve doğum tarihini girmelisin! ✨");
  currentUser = {
    id: "u_" + Date.now(), name, bday, emoji: document.getElementById("regEmoji").value, avatarImg: null,
    bias: document.getElementById("regBias").value.trim() || "Seçilmedi",
    status: "Yeni katıldı! 👋", battery: 80, frame: "frame-default", sticker: "✨",
    isStudying: false, isSleeping: false, studyMins: 0, waterCount: 0, nowPlaying: ""
  };
  save("hub_user", currentUser); initApp();
});

function renderLobby() {
  document.getElementById("lobbyUserName").textContent = currentUser.name;
  const myCodes = Object.keys(groups).filter(c => groups[c].members.some(m => m.id === currentUser.id));
  document.getElementById("myGroupsList").innerHTML = myCodes.length === 0 ? `<p class="muted">Henüz bir grupta değilsin.</p>` :
    `<h3>🌟 Gruplarım</h3>` + myCodes.map(c => `<button class="group-item-btn" onclick="openGroup('${c}')"><span>${groups[c].name}</span><span>${c} →</span></button>`).join("");
}

window.openGroup = (c) => {
  activeCode = c;
  localStorage.setItem("hub_active_code", c);
  listenToGroup(c);
  initApp();
};

// DÜZELTİLDİ: activeCode önce atanıyor, sonra Firebase'e kaydediliyor!
document.getElementById("createGroupBtn").addEventListener("click", () => {
  const name = document.getElementById("newGroupName").value.trim(); if (!name) return alert("Grup adı yazmalısın!");
  const code = "KPOP-" + Math.floor(1000 + Math.random() * 9000);
  groups[code] = {
    name, song: "ATEEZ - BOUNCY", streak: 1, lastActive: new Date().toISOString().slice(0, 10),
    members: [{ ...currentUser }], chats: [`${name} kuruldu! Kod: ${code} 🎉`],
    activities: [`${currentUser.name} grubu kurdu ✨`], pet: { name: "Mochi", emoji: "🐰", level: 1, xp: 0 },
    memories: [{ text: "İlk anımız! ✨", author: currentUser.name }], ping: "Henüz dürtme yok."
  };
  activeCode = code;
  localStorage.setItem("hub_active_code", code);
  saveGroup();
  openGroup(code);
});

document.getElementById("joinGroupBtn").addEventListener("click", async () => {
  const code = document.getElementById("joinCodeInput").value.trim().toUpperCase();
  if (!code) return alert("Davet kodu girmelisin!");

  if (window.db && !groups[code]) {
    try {
      const snap = await window.db.collection("groups").doc(code).get();
      if (snap.exists) {
        groups[code] = snap.data();
      }
    } catch (e) {
      console.error("Firebase arama hatası:", e);
    }
  }

  if (!groups[code]) return alert("Grup bulunamadı!");
  activeCode = code;
  localStorage.setItem("hub_active_code", code);
  if (!groups[code].members.some(m => m.id === currentUser.id)) {
    groups[code].members.push({ ...currentUser });
    groups[code].chats.push(`${currentUser.name} katıldı! 👋`);
    saveGroup();
  }
  openGroup(code);
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  if (!confirm("Çıkış yapmak istiyor musun?")) return;
  if (unsubscribeGroup) { unsubscribeGroup(); unsubscribeGroup = null; }
  localStorage.removeItem("hub_user"); localStorage.removeItem("hub_active_code");
  currentUser = null; activeCode = null; initApp();
});
document.getElementById("switchGroupBtn").addEventListener("click", () => {
  if (unsubscribeGroup) { unsubscribeGroup(); unsubscribeGroup = null; }
  activeCode = null; localStorage.removeItem("hub_active_code"); initApp();
});
document.getElementById("copyCodeBtn").addEventListener("click", () => {
  navigator.clipboard?.writeText(activeCode); showToast(`Kod kopyalandı: ${activeCode}`);
});

// DOĞUM GÜNÜ & GERİ SAYIM
function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0,0,0,0);
  const p = dateStr.split("-").map(Number);
  let next = new Date(today.getFullYear(), p[1] - 1, p[2]);
  if (next < today) next = new Date(today.getFullYear() + 1, p[1] - 1, p[2]);
  return Math.round((next - today) / 86400000);
}
function checkBirthdays(g) {
  const soon = g.members.map(m => ({ ...m, days: daysUntil(m.bday) })).sort((a, b) => a.days - b.days)[0];
  if (soon) {
    document.getElementById("nextBdayInfo").textContent = soon.days === 0 ? `BUGÜN: ${soon.name} 🎉` : `${soon.name} (${soon.days} gün)`;
    const banner = document.getElementById("bdayBanner");
    if (soon.days === 0) { banner.classList.remove("hidden"); document.getElementById("bdayBannerText").textContent = `🎉 Mutlu Yıllar ${soon.name}! 💜`; }
    else if (soon.days <= 7) { banner.classList.remove("hidden"); document.getElementById("bdayBannerText").textContent = `🎂 ${soon.name}'in doğum gününe ${soon.days} gün kaldı!`; }
    else banner.classList.add("hidden");
  }
  const todayMD = new Date().toISOString().slice(5, 10);
  const idolMatch = idolBirthdays.find(i => i.date === todayMD);
  const alertEl = document.getElementById("idolBdayAlert");
  if (idolMatch) { alertEl.classList.remove("hidden"); alertEl.textContent = `🎂 Bugün ${idolMatch.name} doğum günü!`; }
  else alertEl.classList.add("hidden");
}
document.getElementById("editCustomCdBtn").addEventListener("click", () => {
  const label = prompt("Geri sayım başlığı:"), date = prompt("Tarih (YYYY-AA-GG):", "2026-12-21");
  if (label && date) { getGroup().customCd = { label, date }; saveGroup(); renderGroupApp(); }
});

// LIGHTSTICK & ZEN MODE
document.getElementById("openLightstickBtn").addEventListener("click", () => document.getElementById("lightstickOverlay").classList.remove("hidden"));
document.getElementById("closeLightstickBtn").addEventListener("click", () => document.getElementById("lightstickOverlay").classList.add("hidden"));
document.getElementById("lsColorSelect").addEventListener("change", e => document.getElementById("lightstickOverlay").style.background = e.target.value);
document.getElementById("toggleZenBtn").addEventListener("click", () => {
  document.body.classList.toggle("zen-mode");
  showToast(document.body.classList.contains("zen-mode") ? "Zen Mode açıldı 🧘" : "Zen Mode kapatıldı");
});

// SARILMA ANİMASYONU
document.getElementById("sendHugBtn").addEventListener("click", () => {
  document.getElementById("hugText").textContent = `${currentUser.name} gruba kocaman bir sarılma gönderdi! 💖`;
  document.getElementById("hugOverlay").classList.remove("hidden");
  logActivity(`${currentUser.name} sanal sarılma gönderdi 🫂`);
  saveGroup(); renderGroupApp();
  setTimeout(() => document.getElementById("hugOverlay").classList.add("hidden"), 2400);
});

// SESLİ NOT (VOICE MEMO)
let mediaRecorder, audioChunks = [];
document.getElementById("recordVoiceBtn").addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream); audioChunks = [];
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const reader = new FileReader();
      reader.onloadend = () => {
        getGroup().voices.unshift({ by: currentUser.name, src: reader.result });
        saveGroup(); renderGroupApp(); showToast("Sesli not eklendi 🎙️");
      };
      reader.readAsDataURL(new Blob(audioChunks, { type: "audio/webm" }));
      stream.getTracks().forEach(t => t.stop());
    };
    mediaRecorder.start();
    document.getElementById("recordVoiceBtn").classList.add("hidden");
    document.getElementById("stopVoiceBtn").classList.remove("hidden");
    setTimeout(() => { if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop(); }, 10000);
  } catch { alert("Mikrofon izni verilmedi veya desteklenmiyor."); }
});
document.getElementById("stopVoiceBtn").addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state === "recording") mediaRecorder.stop();
  document.getElementById("recordVoiceBtn").classList.remove("hidden");
  document.getElementById("stopVoiceBtn").classList.add("hidden");
});

// SU HATIRLATICISI
setInterval(() => { if (!appScreen.classList.contains("hidden")) showToast("💧 Su içmeyi unutma! Küçük bir yudum al."); }, 35 * 60 * 1000);
document.getElementById("waterPlusBtn").addEventListener("click", () => {
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.waterCount = (me.waterCount || 0) + 1; saveGroup(); renderGroupApp(); showToast(`💧 Harika! Bugün ${me.waterCount} bardak su içtin.`); }
});

// YOUTUBE / SPOTIFY EMBED
function getEmbedHtml(url) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|music\.youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/);
  if (yt) return `<iframe height="200" src="https://www.youtube.com/embed/${yt[1]}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  const sp = url.match(/open\.spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/);
  if (sp) return `<iframe height="152" src="https://open.spotify.com/embed/${sp[1]}/${sp[2]}" allow="autoplay; encrypted-media"></iframe>`;
  return null;
}
window.playTrack = (i) => {
  const t = getGroup().playlist[i], html = getEmbedHtml(t.url);
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.nowPlaying = t.title; saveGroup(); renderGroupApp(); }
  if (!html) return window.open(t.url, "_blank");
  document.getElementById("nowPlayingTitle").textContent = `🎵 ${t.title}`;
  document.getElementById("embedContainer").innerHTML = html;
  document.getElementById("miniPlayerWrap").classList.remove("hidden");
};
document.getElementById("closePlayerBtn").addEventListener("click", () => {
  document.getElementById("embedContainer").innerHTML = "";
  document.getElementById("miniPlayerWrap").classList.add("hidden");
});

// ORTAM SESİ
let audioCtx, ambientNode;
document.querySelectorAll(".ambient-btn").forEach(btn => btn.addEventListener("click", () => {
  if (ambientNode) { ambientNode.stop(); ambientNode = null; }
  if (btn.dataset.sound === "none") return;
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const buf = audioCtx.createBuffer(1, 2 * audioCtx.sampleRate, audioCtx.sampleRate), out = buf.getChannelData(0);
  for (let i = 0; i < buf.length; i++) out[i] = Math.random() * 2 - 1;
  ambientNode = audioCtx.createBufferSource(); ambientNode.buffer = buf; ambientNode.loop = true;
  const f = audioCtx.createBiquadFilter(); f.type = btn.dataset.sound === "rain" ? "lowpass" : "bandpass"; f.frequency.value = btn.dataset.sound === "rain" ? 500 : 300;
  const g = audioCtx.createGain(); g.gain.value = 0.08;
  ambientNode.connect(f); f.connect(g); g.connect(audioCtx.destination); ambientNode.start();
}));

// POMODORO
let pomoInterval = null, pomoSecs = 25 * 60;
function updatePomoUI() { document.getElementById("pomoTimer").textContent = `${String(Math.floor(pomoSecs / 60)).padStart(2, "0")}:${String(pomoSecs % 60).padStart(2, "0")}`; }
document.getElementById("pomoStartBtn").addEventListener("click", () => {
  if (pomoInterval) return;
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.isStudying = true; saveGroup(); renderGroupApp(); }
  pomoInterval = setInterval(() => {
    pomoSecs--; updatePomoUI();
    if (pomoSecs <= 0) {
      clearInterval(pomoInterval); pomoInterval = null; pomoSecs = 25 * 60; updatePomoUI();
      if (me) { me.isStudying = false; me.studyMins = (me.studyMins || 0) + 25; }
      addPetXp(15); logActivity(`${currentUser.name} 1 Pomodoro bitirdi! 📚`);
      saveGroup(); renderGroupApp(); showToast("🎉 25 dk tamamlandı! Mochi +15 XP!");
    }
  }, 1000);
});
document.getElementById("pomoPauseBtn").addEventListener("click", () => {
  clearInterval(pomoInterval); pomoInterval = null;
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.isStudying = false; saveGroup(); renderGroupApp(); }
});
document.getElementById("pomoResetBtn").addEventListener("click", () => { clearInterval(pomoInterval); pomoInterval = null; pomoSecs = 25 * 60; updatePomoUI(); });

// PET
function addPetXp(amt) {
  const g = getGroup(); g.pet = g.pet || { name: "Mochi", emoji: "🐰", level: 1, xp: 0 };
  g.pet.xp += amt; while (g.pet.xp >= 50) { g.pet.xp -= 50; g.pet.level++; } saveGroup();
}
document.getElementById("feedPetBtn").addEventListener("click", () => { addPetXp(10); renderGroupApp(); });
document.getElementById("playPetBtn").addEventListener("click", () => { addPetXp(5); renderGroupApp(); });

// FLASHCARD
let fcIdx = 0, fcFlipped = false;
function renderFlashcard() {
  const list = getGroup().flashcards;
  if (!list.length) return;
  const c = list[fcIdx % list.length];
  document.getElementById("flashcardBox").textContent = fcFlipped ? `✅ ${c.a}` : `❓ ${c.q}`;
}
window.flipFlashcard = () => { fcFlipped = !fcFlipped; renderFlashcard(); };
document.getElementById("nextFlashBtn").addEventListener("click", () => { fcIdx++; fcFlipped = false; renderFlashcard(); });
document.getElementById("addFlashBtn").addEventListener("click", () => {
  const q = document.getElementById("fcFront").value.trim(), a = document.getElementById("fcBack").value.trim();
  if (!q || !a) return; getGroup().flashcards.push({ q, a });
  document.getElementById("fcFront").value = ""; document.getElementById("fcBack").value = "";
  saveGroup(); renderFlashcard(); showToast("Flaş kart eklendi 🃏");
});

// WORLD CUP TURNUVA
let wcQueue = [];
function startWc() { wcQueue = [...wcSongsPool].sort(() => Math.random() - 0.5); renderWc(); }
function renderWc() {
  const box = document.getElementById("wcBox");
  if (wcQueue.length < 2) { box.innerHTML = wcQueue.length === 1 ? `<div class="wc-card" style="grid-column:1/-1;">🏆 Kazanan: ${wcQueue[0]}</div>` : ""; return; }
  const [a, b] = wcQueue;
  box.innerHTML = `<div class="wc-card" onclick="pickWc(0)">${a}</div><div class="wc-card" onclick="pickWc(1)">${b}</div>`;
}
window.pickWc = (idx) => { const winner = wcQueue[idx]; wcQueue.splice(0, 2); wcQueue.push(winner); renderWc(); };
document.getElementById("resetWcBtn").addEventListener("click", startWc);

// KÖR SIRALAMA
let blindState = Array(5).fill(null), currentBlindIdol = null;
function renderBlind() {
  document.getElementById("blindSlots").innerHTML = blindState.map((v, i) => `<div class="track-card" onclick="placeBlind(${i})" style="cursor:pointer;"><strong>#${i+1}</strong> <span>${v || "Buraya koy..."}</span></div>`).join("");
}
document.getElementById("nextBlindBtn").addEventListener("click", () => {
  const used = blindState.filter(Boolean), avail = blindIdols.filter(id => !used.includes(id));
  if (!avail.length || used.length === 5) return alert("Sıralama doldu!");
  currentBlindIdol = avail[Math.floor(Math.random() * avail.length)];
  document.getElementById("blindCurrent").textContent = `🎤 Sıradaki: ${currentBlindIdol}`;
});
window.placeBlind = (i) => { if (!currentBlindIdol || blindState[i]) return; blindState[i] = currentBlindIdol; currentBlindIdol = null; renderBlind(); };
document.getElementById("resetBlindBtn").addEventListener("click", () => { blindState = Array(5).fill(null); currentBlindIdol = null; renderBlind(); });

// TOPLOADER DEKOR (Sürüklenebilir / Draggable Sticker'lar)
document.querySelectorAll(".tl-stick-btn").forEach(b => b.addEventListener("click", () => {
  const layer = document.getElementById("tlStickersLayer");
  const box = document.getElementById("toploaderCanvas");
  const el = document.createElement("span");
  el.textContent = b.dataset.s;
  el.className = "tl-sticker-item";
  el.style.left = "40%";
  el.style.top = "40%";

  let isDragging = false, offsetX = 0, offsetY = 0;

  el.addEventListener("pointerdown", e => {
    isDragging = true;
    el.setPointerCapture(e.pointerId);
    const rect = el.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  });

  el.addEventListener("pointermove", e => {
    if (!isDragging) return;
    const boxRect = box.getBoundingClientRect();
    let newLeft = e.clientX - boxRect.left - offsetX;
    let newTop = e.clientY - boxRect.top - offsetY;
    newLeft = Math.max(0, Math.min(newLeft, boxRect.width - 28));
    newTop = Math.max(0, Math.min(newTop, boxRect.height - 28));
    el.style.left = newLeft + "px";
    el.style.top = newTop + "px";
  });

  el.addEventListener("pointerup", e => {
    isDragging = false;
    el.releasePointerCapture(e.pointerId);
  });

  layer.appendChild(el);
}));
document.getElementById("clearTlBtn").addEventListener("click", () => document.getElementById("tlStickersLayer").innerHTML = "");

// DOODLE KARALAMA TAHTASI
const dCanvas = document.getElementById("doodleCanvas"), dCtx = dCanvas.getContext("2d");
let drawing = false;
dCanvas.addEventListener("pointerdown", e => { drawing = true; dCtx.beginPath(); dCtx.moveTo(e.offsetX, e.offsetY); });
dCanvas.addEventListener("pointermove", e => {
  if (!drawing) return;
  dCtx.strokeStyle = document.getElementById("doodleColor").value;
  dCtx.lineWidth = 4; dCtx.lineCap = "round";
  dCtx.lineTo(e.offsetX, e.offsetY); dCtx.stroke();
});
window.addEventListener("pointerup", () => drawing = false);
document.getElementById("clearDoodleBtn").addEventListener("click", () => dCtx.clearRect(0, 0, dCanvas.width, dCanvas.height));
document.getElementById("saveDoodleBtn").addEventListener("click", () => {
  getGroup().gallery.unshift({ url: dCanvas.toDataURL("image/png"), caption: `${currentUser.name}'in çizimi 🎨` });
  saveGroup(); renderGroupApp(); showToast("Çizim galeriye eklendi! 🎨");
});

// RENDER
function renderGroupApp() {
  const g = getGroup();
  const totalMins = g.members.reduce((s, m) => s + (m.studyMins || 0), 0);
  const groupLv = Math.floor(totalMins / 50) + 1;
  document.getElementById("activeGroupTitle").textContent = `✨ ${g.name}`;
  document.getElementById("activeInviteCode").textContent = activeCode;
  document.getElementById("streakBadge").textContent = `🔥 ${g.streak || 1} Gün`;
  document.getElementById("groupLevelBadge").textContent = `⭐ Lv.${groupLv} Ekip`;
  document.getElementById("dailySongText").textContent = g.song;
  document.getElementById("pingLog").textContent = g.ping;
  checkBirthdays(g);

  if (g.customCd) {
    document.getElementById("customCdLabel").textContent = `⏳ ${g.customCd.label}:`;
    const diff = daysUntil(g.customCd.date);
    document.getElementById("customCdInfo").textContent = diff === 0 ? "BUGÜN! 🎉" : `${diff} gün`;
  }

  if (totalMins >= 75) {
    document.getElementById("questBoxStatus").textContent = "🔓 Kilit açıldı!";
    document.getElementById("questBoxContent").classList.remove("hidden");
  }

  document.getElementById("memberCards").innerHTML = g.members.map(m => {
    const [, mo, d] = m.bday.split("-");
    const av = m.avatarImg ? `<img src="${m.avatarImg}" />` : m.emoji;
    const bat = m.battery ?? 80;
    return `
      <div class="photocard ${m.frame || "frame-default"}">
        <div class="pc-sticker">${m.sticker || "✨"}</div>
        <div class="pc-header">
          <div class="avatar">${av}</div>
          <div>
            <div class="pc-name">${m.name}</div>
            <div class="pc-bias">💖 ${m.bias} • 🎂 ${d}.${mo}</div>
            ${m.isStudying ? `<div class="study-badge">📚 Ders Çalışıyor</div>` : ""}
            ${m.isSleeping ? `<div class="sleep-badge">🌙 Uyuyor</div>` : ""}
            <div class="water-badge">💧 ${m.waterCount || 0}/8</div>
          </div>
        </div>
        ${m.nowPlaying ? `<div class="now-playing-mini">💿 Dinliyor: ${m.nowPlaying}</div>` : ""}
        <div class="pc-status">${m.status}</div>
        <div class="battery-wrap">🔋 Sosyal Pil: %${bat}<div class="battery-bar"><div class="battery-fill" style="width:${bat}%"></div></div></div>
      </div>`;
  }).join("");

  const topStudy = [...g.members].sort((a, b) => (b.studyMins || 0) - (a.studyMins || 0))[0];
  document.getElementById("weeklyAwards").innerHTML = `
    <div class="answer-chip">📚 En Çalışkan: ${topStudy ? topStudy.name : "-"}</div>
    <div class="answer-chip">🎴 Çekilen Kart: ${g.gacha.length}</div>
    <div class="answer-chip">💌 Anı Sayısı: ${g.memories.length}</div>
  `;
  const badges = [];
  if (totalMins >= 25) badges.push("🏅 İlk Pomodoro");
  if (g.gacha.length >= 5) badges.push("✨ Kart Koleksiyoneri");
  if (g.streak >= 3) badges.push("🔥 3 Gün Seri");
  document.getElementById("groupBadges").innerHTML = badges.map(b => `<div class="answer-chip">${b}</div>`).join("");

  document.getElementById("dreamList").innerHTML = g.dreams.slice(0, 4).map(d => `<div class="answer-chip">🌙 ${d.user}: ${d.text}</div>`).join("");
  document.getElementById("moodHistoryList").innerHTML = g.moodHistory.slice(0, 6).map(h => `<div class="answer-chip">${h.user}: ${h.mood}</div>`).join("");
  const sorted = [...g.members].sort((a, b) => (b.studyMins || 0) - (a.studyMins || 0));
  document.getElementById("studyLeaderboard").innerHTML = sorted.map((m, i) => `<div class="track-card"><span>#${i+1} ${m.name}</span><strong>${m.studyMins || 0} dk</strong></div>`).join("");
  document.getElementById("examList").innerHTML = g.exams.map(e => `<div class="track-card"><span>⏰ ${e.name}</span><strong>${daysUntil(e.date)} gün</strong></div>`).join("");
  document.getElementById("studyTodoList").innerHTML = g.studyTodos.map((t, i) => `<li class="bucket-item ${t.done ? "done" : ""}" onclick="toggleStudyTodo(${i})">${t.done ? "✅" : "⬜"} ${t.text}</li>`).join("");

  const pet = g.pet || { name: "Mochi", emoji: "🐰", level: 1, xp: 0 };
  document.getElementById("petName").textContent = pet.name;
  document.getElementById("petEmoji").textContent = pet.level >= 3 ? "🦄" : pet.emoji;
  document.getElementById("petStats").textContent = `Seviye ${pet.level} • XP: ${pet.xp} / 50`;
  document.getElementById("petXpFill").style.width = `${(pet.xp / 50) * 100}%`;
  renderFlashcard();

  const fullPool = [...gachaPool, ...g.customGachaPool];
  const ownedNames = new Set(g.gacha.map(c => c.name));
  const pct = fullPool.length ? Math.round((ownedNames.size / fullPool.length) * 100) : 0;
  document.getElementById("collectionProgress").textContent = `Koleksiyon: ${ownedNames.size}/${fullPool.length} (%${pct})`;
  document.getElementById("gachaCollection").innerHTML = g.gacha.filter(c => c.img).map(c => `<div class="gacha-card ${c.rarity.toLowerCase()}"><img src="${c.img}" /><div>${c.name}</div><small>${c.rarity}</small></div>`).join("");
  document.getElementById("gachaWishlist").innerHTML = fullPool.filter(c => !ownedNames.has(c.name)).map(c => `<div class="gacha-card locked"><img src="${c.img}" /><div>? ${c.name}</div></div>`).join("");

  document.getElementById("mvGuessList").innerHTML = g.mvGuesses.map(m => `<div class="track-card"><span>${m.emoji}</span><button class="tiny-btn" onclick="alert('Cevap: ${m.ans}')">Tahmini Gör</button></div>`).join("");
  document.getElementById("tradeList").innerHTML = g.trades.map(t => `<div class="track-card"><span>🔄 <strong>${t.by}:</strong> ${t.text}</span></div>`).join("");
  renderBlind();

  document.getElementById("voiceList").innerHTML = g.voices.map(v => `<div class="track-card"><span>🎙️ ${v.by}</span><audio controls src="${v.src}" style="height:30px; max-width:180px;"></audio></div>`).join("");
  const qIdx = new Date().getDate() % dailyQuestions.length;
  document.getElementById("dailyQuestionText").textContent = dailyQuestions[qIdx];
  document.getElementById("dailyAnswersList").innerHTML = g.dailyAnswers.map(a => `<div class="answer-chip"><strong>${a.user}:</strong> ${a.text}</div>`).join("");
  document.getElementById("activityLog").innerHTML = g.activities.map(a => `<div class="activity-item">${a}</div>`).join("");
  const cb = document.getElementById("chatMessages"); cb.innerHTML = g.chats.map(c => `<div class="chat-msg">${c}</div>`).join(""); cb.scrollTop = cb.scrollHeight;

  document.getElementById("pollQuestion").textContent = g.poll.q;
  document.getElementById("pollOptions").innerHTML = g.poll.options.map((o, i) => `<div class="poll-opt" onclick="votePoll(${i})"><span>${o.text}</span><strong>${o.votes} oy</strong></div>`).join("");
  document.getElementById("quizBox").innerHTML = g.quiz.map(q => `<div class="track-card"><span>❓ ${q.q}</span><button class="tiny-btn" onclick="alert('Cevap: ${q.a}')">Cevabı Gör</button></div>`).join("");
  document.getElementById("calendarList").innerHTML = g.events.map(e => `<div class="track-card"><span>📌 ${e.title}</span><strong>${e.date}</strong></div>`).join("");
  document.getElementById("watchList").innerHTML = g.watch.map((w, i) => `<div class="track-card"><span>🍿 ${w.title} <small>${w.time || ""}</small></span><button class="tiny-btn" onclick="cycleWatch(${i})">${w.state}</button></div>`).join("");
  document.getElementById("visionGrid").innerHTML = g.vision.map(v => `<div class="gallery-item"><img src="${v.url}" /><div>${v.text}</div></div>`).join("");
  document.getElementById("bucketList").innerHTML = g.bucket.map((item, i) => `<li class="bucket-item ${item.done ? "done" : ""}" onclick="toggleBucket(${i})">${item.done ? "✅" : "⬜"} ${item.text}</li>`).join("");
  document.getElementById("expenseList").innerHTML = g.expenses.map(x => `<div class="track-card"><span>${x.desc} (${x.by})</span><strong>${x.amount} ₺</strong></div>`).join("");
  document.getElementById("playlistContainer").innerHTML = g.playlist.map((t, i) => `<div class="track-card"><span>🎵 ${t.title}</span><div class="track-actions"><button class="tiny-btn" onclick="playTrack(${i})">▶ Çal</button><a href="${t.url}" target="_blank">↗</a></div></div>`).join("");
  document.getElementById("galleryGrid").innerHTML = g.gallery.map(x => `<div class="gallery-item"><img src="${x.url}" /><div>${x.caption}</div></div>`).join("");
  document.getElementById("memoryGrid").innerHTML = g.memories.map(m => `<div class="polaroid"><div>"${m.text}"</div><div class="polaroid-author">— ${m.author}</div></div>`).join("");
  document.getElementById("postcardList").innerHTML = g.postcards.map(p => `<div class="polaroid"><div><strong>Kime:</strong> ${p.to}<br>${p.msg}</div><div class="polaroid-author">— ${p.from}</div></div>`).join("");
  const todayStr = new Date().toISOString().slice(0, 10);
  document.getElementById("capsuleList").innerHTML = g.capsules.map(c => `<div class="track-card"><span>${todayStr >= c.date ? `🔓 ${c.text}` : `🔒 ${c.date} tarihinde açılacak`}</span><small>${c.by}</small></div>`).join("");
}

// ETKİLEŞİMLER
document.querySelectorAll(".tab-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn, .tab-content").forEach(el => el.classList.remove("active"));
  b.classList.add("active"); document.getElementById(b.dataset.tab).classList.add("active");
}));
document.getElementById("showOwnedBtn").addEventListener("click", () => {
  document.getElementById("gachaCollection").classList.remove("hidden");
  document.getElementById("gachaWishlist").classList.add("hidden");
});
document.getElementById("showWishlistBtn").addEventListener("click", () => {
  document.getElementById("gachaCollection").classList.add("hidden");
  document.getElementById("gachaWishlist").classList.remove("hidden");
});
document.getElementById("saveDreamBtn").addEventListener("click", () => {
  const inp = document.getElementById("dreamInput"); if (!inp.value.trim()) return;
  getGroup().dreams.unshift({ user: currentUser.name, text: inp.value.trim() }); inp.value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("addExamBtn").addEventListener("click", () => {
  const name = document.getElementById("examName").value.trim(), date = document.getElementById("examDate").value;
  if (!name || !date) return; getGroup().exams.push({ name, date }); document.getElementById("examName").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("addMvGuessBtn").addEventListener("click", () => {
  const emoji = document.getElementById("mvEmojiInput").value.trim(), ans = document.getElementById("mvAnsInput").value.trim();
  if (!emoji || !ans) return; getGroup().mvGuesses.unshift({ emoji, ans });
  document.getElementById("mvEmojiInput").value = ""; document.getElementById("mvAnsInput").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("addVisionBtn").addEventListener("click", async () => {
  const f = document.getElementById("visionFile").files[0]; if (!f) return;
  const text = document.getElementById("visionText").value.trim() || "Hayal ✨";
  getGroup().vision.unshift({ url: await compressImage(f, 500, 0.7), text });
  document.getElementById("visionFile").value = ""; document.getElementById("visionText").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("goodMorningBtn").addEventListener("click", () => {
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.isSleeping = false; me.status = "Günaydın! Uyanık ☀️"; }
  logActivity(`${currentUser.name} uyandı ☀️`); saveGroup(); renderGroupApp();
});
document.getElementById("goodNightBtn").addEventListener("click", () => {
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.isSleeping = true; me.status = "İyi geceler! Uyuyor 🌙"; }
  logActivity(`${currentUser.name} uyudu 🌙`); saveGroup(); renderGroupApp();
});
document.querySelectorAll(".mood-btn").forEach(b => b.addEventListener("click", () => {
  getGroup().moodHistory.unshift({ user: currentUser.name, mood: b.dataset.mood }); saveGroup(); renderGroupApp();
}));
document.getElementById("drawBubbleBtn").addEventListener("click", () => {
  document.getElementById("bubbleBox").textContent = bubbleMessages[Math.floor(Math.random() * bubbleMessages.length)];
});
document.getElementById("addStudyTodoBtn").addEventListener("click", () => {
  const inp = document.getElementById("studyTodoInput"); if (!inp.value.trim()) return;
  getGroup().studyTodos.push({ text: inp.value.trim(), done: false }); inp.value = ""; saveGroup(); renderGroupApp();
});
window.toggleStudyTodo = (i) => { const t = getGroup().studyTodos[i]; t.done = !t.done; if (t.done) addPetXp(5); saveGroup(); renderGroupApp(); };
document.getElementById("addTradeBtn").addEventListener("click", () => {
  const inp = document.getElementById("tradeOfferInput"); if (!inp.value.trim()) return;
  getGroup().trades.unshift({ by: currentUser.name, text: inp.value.trim() }); inp.value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("sendPostcardBtn").addEventListener("click", () => {
  const to = document.getElementById("postcardTo").value.trim() || "Tüm Gruba", msg = document.getElementById("postcardMsg").value.trim();
  if (!msg) return; getGroup().postcards.unshift({ to, msg, from: currentUser.name });
  document.getElementById("postcardTo").value = ""; document.getElementById("postcardMsg").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("saveDailyAnswerBtn").addEventListener("click", () => {
  const inp = document.getElementById("dailyAnswerInput"); if (!inp.value.trim()) return;
  getGroup().dailyAnswers.unshift({ user: currentUser.name, text: inp.value.trim() }); inp.value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("drawGachaBtn").addEventListener("click", () => {
  const g = getGroup(), fullPool = [...gachaPool, ...g.customGachaPool];
  if (!fullPool.length) return alert("Henüz hiç kart yok!");
  const pick = fullPool[Math.floor(Math.random() * fullPool.length)];
  g.gacha.unshift(pick);
  document.getElementById("gachaResult").innerHTML = `<div><img src="${pick.img}" class="gacha-result-img" /><div>[${pick.rarity}] ${pick.name} çıktı!</div></div>`;
  document.getElementById("tlImgWrap").innerHTML = `<img src="${pick.img}" />`;
  logActivity(`${currentUser.name} ${pick.name} kartını çekti 🎴`); saveGroup(); renderGroupApp();
});
document.getElementById("addGachaPoolBtn").addEventListener("click", async () => {
  const files = Array.from(document.getElementById("gachaCardFile").files); if (!files.length) return alert("En az bir fotoğraf seç!");
  const customName = document.getElementById("gachaCardName").value.trim(), selRarity = document.getElementById("gachaCardRarity").value;
  for (const file of files) {
    const img = await compressImage(file, 450, 0.72);
    const name = (files.length === 1 && customName) ? customName : file.name.replace(/\.[^/.]+$/, "");
    const rarity = selRarity === "AUTO" ? rarities[Math.floor(Math.random() * rarities.length)] : selRarity;
    getGroup().customGachaPool.push({ name, rarity, img });
  }
  document.getElementById("gachaCardName").value = ""; document.getElementById("gachaCardFile").value = "";
  saveGroup(); renderGroupApp(); showToast(`${files.length} kart havuza eklendi! 🎉`);
});
document.getElementById("spinWheelBtn").addEventListener("click", () => {
  const items = document.getElementById("wheelItemsInput").value.split(",").map(s => s.trim()).filter(Boolean);
  if (!items.length) return;
  const w = document.getElementById("wheelDisplay"); w.style.transform = `rotate(${360 + Math.floor(Math.random() * 360)}deg)`;
  setTimeout(() => { w.textContent = items[Math.floor(Math.random() * items.length)]; w.style.transform = "rotate(0deg)"; }, 500);
});
document.getElementById("openFortuneBtn").addEventListener("click", () => document.getElementById("fortuneOutput").textContent = fortunes[Math.floor(Math.random() * fortunes.length)]);
document.getElementById("addQuizBtn").addEventListener("click", () => {
  const q = document.getElementById("newQuizQ").value.trim(), a = document.getElementById("newQuizA").value.trim();
  if (!q || !a) return; getGroup().quiz.push({ q, a }); document.getElementById("newQuizQ").value = ""; document.getElementById("newQuizA").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("addEventBtn").addEventListener("click", () => {
  const title = document.getElementById("eventTitle").value.trim(), date = document.getElementById("eventDate").value;
  if (!title || !date) return; getGroup().events.push({ title, date }); document.getElementById("eventTitle").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("addWatchBtn").addEventListener("click", () => {
  const title = document.getElementById("watchTitle").value.trim(), time = document.getElementById("watchTime").value.trim();
  if (!title) return; getGroup().watch.push({ title, time, state: "İzlenecek" }); document.getElementById("watchTitle").value = ""; document.getElementById("watchTime").value = ""; saveGroup(); renderGroupApp();
});
window.cycleWatch = (i) => { const s = ["İzlenecek", "İzleniyor", "Bitti ✅"], w = getGroup().watch[i]; w.state = s[(s.indexOf(w.state) + 1) % s.length]; saveGroup(); renderGroupApp(); };
document.getElementById("addExpBtn").addEventListener("click", () => {
  const desc = document.getElementById("expDesc").value.trim(), amount = document.getElementById("expAmount").value;
  if (!desc || !amount) return; getGroup().expenses.unshift({ desc, amount, by: currentUser.name }); document.getElementById("expDesc").value = ""; document.getElementById("expAmount").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("addCapsuleBtn").addEventListener("click", () => {
  const text = document.getElementById("capsuleText").value.trim(), date = document.getElementById("capsuleDate").value;
  if (!text || !date) return; getGroup().capsules.unshift({ text, date, by: currentUser.name }); document.getElementById("capsuleText").value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("saveProfileBtn").addEventListener("click", () => {
  const me = getGroup().members.find(m => m.id === currentUser.id); if (!me) return;
  const st = document.getElementById("editStatus").value.trim(), bi = document.getElementById("editBias").value.trim();
  if (st) me.status = st; if (bi) me.bias = bi;
  me.battery = document.getElementById("editBattery").value; me.frame = document.getElementById("editFrame").value; me.sticker = document.getElementById("editSticker").value;
  Object.assign(currentUser, me); save("hub_user", currentUser); saveGroup(); renderGroupApp(); showToast("Kartın güncellendi! ✨");
});
document.getElementById("editSongBtn").addEventListener("click", () => { const v = prompt("Günün şarkısı:", getGroup().song); if (v) { getGroup().song = v; saveGroup(); renderGroupApp(); } });
document.querySelectorAll(".ping-btn[data-msg]").forEach(btn => btn.addEventListener("click", () => {
  const msg = btn.dataset.msg || btn.textContent.trim();
  const time = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  getGroup().ping = `[${time}] ${currentUser.name}: ${msg}`; saveGroup(); renderGroupApp(); showToast(msg);
}));
document.getElementById("sendChatBtn").addEventListener("click", () => {
  const inp = document.getElementById("chatInput"); if (!inp.value.trim()) return;
  getGroup().chats.push(`${currentUser.name}: ${inp.value.trim()}`); inp.value = ""; saveGroup(); renderGroupApp();
});
document.getElementById("drawWishBtn").addEventListener("click", () => { const w = getGroup().wishes; document.getElementById("wishOutput").textContent = `💌 ${w[Math.floor(Math.random() * w.length)]}`; });
document.getElementById("addWishBtn").addEventListener("click", () => { const inp = document.getElementById("newWishInput"); if (!inp.value.trim()) return; getGroup().wishes.push(inp.value.trim()); inp.value = ""; saveGroup(); showToast("Dilek eklendi! 🫙"); });
window.votePoll = (i) => { getGroup().poll.options[i].votes++; saveGroup(); renderGroupApp(); };
document.getElementById("newPollBtn").addEventListener("click", () => { const q = prompt("Soru:"), o1 = prompt("1. seçenek:"), o2 = prompt("2. seçenek:"); if (q && o1 && o2) { getGroup().poll = { q, options: [{ text: o1, votes: 0 }, { text: o2, votes: 0 }] }; saveGroup(); renderGroupApp(); } });
window.toggleBucket = (i) => { getGroup().bucket[i].done = !getGroup().bucket[i].done; saveGroup(); renderGroupApp(); };
document.getElementById("addBucketBtn").addEventListener("click", () => { const inp = document.getElementById("bucketInput"); if (!inp.value.trim()) return; getGroup().bucket.push({ text: inp.value.trim(), done: false }); inp.value = ""; saveGroup(); renderGroupApp(); });
document.getElementById("addTrackBtn").addEventListener("click", () => { const t = document.getElementById("trackTitle").value.trim(), u = document.getElementById("trackUrl").value.trim(); if (!t || !u) return; getGroup().playlist.unshift({ title: t, url: u }); document.getElementById("trackTitle").value = ""; document.getElementById("trackUrl").value = ""; saveGroup(); renderGroupApp(); });
document.getElementById("addMemoryBtn").addEventListener("click", () => { const text = document.getElementById("memoryNote").value.trim(); if (!text) return; getGroup().memories.unshift({ text, author: currentUser.name }); document.getElementById("memoryNote").value = ""; saveGroup(); renderGroupApp(); });

// TEMA & FOTOĞRAF SIKIŞTIRMA
function applyTheme() {
  const t = localStorage.getItem("hub_theme") || "theme-lilac", p = localStorage.getItem("hub_pattern") || "pattern-grid";
  document.body.classList.remove("theme-lilac","theme-pink","theme-mint","theme-blue","theme-dark","pattern-grid","pattern-dots","pattern-plain");
  document.body.classList.add(t, p);
}
function applyCustomBackground() {
  const bg = localStorage.getItem("hub_custom_bg");
  if (bg) { document.body.classList.add("custom-bg"); document.body.style.backgroundImage = `url(${bg})`; }
  else { document.body.classList.remove("custom-bg"); document.body.style.backgroundImage = ""; applyTheme(); }
}
document.querySelectorAll(".theme-pick").forEach(b => b.addEventListener("click", () => { localStorage.setItem("hub_theme", b.dataset.theme); applyTheme(); }));
document.querySelectorAll(".pattern-pick").forEach(b => b.addEventListener("click", () => { localStorage.setItem("hub_pattern", b.dataset.pattern); applyTheme(); }));

function compressImage(file, maxW = 800, q = 0.72) {
  return new Promise(res => {
    const r = new FileReader();
    r.onload = e => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas"), s = Math.min(1, maxW / img.width);
        c.width = img.width * s; c.height = img.height * s;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", q));
      };
      img.src = e.target.result;
    };
    r.readAsDataURL(file);
  });
}
document.getElementById("bgFileInput").addEventListener("change", async e => { if (!e.target.files[0]) return; localStorage.setItem("hub_custom_bg", await compressImage(e.target.files[0], 1200, 0.65)); applyCustomBackground(); });
document.getElementById("clearBgBtn").addEventListener("click", () => { localStorage.removeItem("hub_custom_bg"); applyCustomBackground(); });
document.getElementById("avatarFileInput").addEventListener("change", async e => {
  if (!e.target.files[0]) return;
  const url = await compressImage(e.target.files[0], 300, 0.75);
  const me = getGroup().members.find(m => m.id === currentUser.id);
  if (me) { me.avatarImg = url; currentUser.avatarImg = url; save("hub_user", currentUser); saveGroup(); renderGroupApp(); }
});
document.getElementById("addGalleryBtn").addEventListener("click", async () => {
  const f = document.getElementById("galleryFile").files[0]; if (!f) return;
  const cap = document.getElementById("galleryCaption").value.trim() || "Anı ✨";
  getGroup().gallery.unshift({ url: await compressImage(f, 700, 0.7), caption: cap });
  document.getElementById("galleryFile").value = ""; document.getElementById("galleryCaption").value = ""; saveGroup(); renderGroupApp();
});

// MEVSİM EFEKTLERİ
const canvas = document.getElementById("fxCanvas"), ctx = canvas.getContext("2d");
let particles = [], activeEffect = localStorage.getItem("hub_effect") || "none";
const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
window.addEventListener("resize", resize); resize();
document.querySelectorAll(".effect-pick").forEach(b => b.addEventListener("click", () => { activeEffect = b.dataset.effect; localStorage.setItem("hub_effect", activeEffect); }));
function launchConfetti() {
  const colors = ["#ff7eb6", "#b388ff", "#4cc99b", "#ffd166", "#6ea8fe"];
  for (let i = 0; i < 80; i++) particles.push({ t: "confetti", x: Math.random() * canvas.width, y: -10, r: Math.random() * 6 + 4, c: colors[Math.floor(Math.random() * colors.length)], vx: (Math.random() - 0.5) * 4, vy: Math.random() * 4 + 2 });
}
(function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (activeEffect !== "none" && Math.random() < 0.12) {
    const map = { sakura: "🌸", stars: "✨", snow: "❄️", autumn: "🍂", hearts: "💖", bday: "🎉" };
    particles.push({ t: "emoji", icon: map[activeEffect] || "✨", x: Math.random() * canvas.width, y: -20, vy: Math.random() * 1.5 + 1, vx: (Math.random() - 0.5) * 1.2 });
  }
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.t === "confetti") { ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.font = "18px serif"; ctx.fillText(p.icon, p.x, p.y); }
    if (p.y > canvas.height + 30) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
})();
document.getElementById("confettiBtn").addEventListener("click", launchConfetti);

startWc();
initApp();
// --- TOPLOADER SÜSLENMİŞ KARTI KAYDET ---
document.getElementById("saveTlBtn")?.addEventListener("click", () => {
  const tlImg = document.querySelector("#tlImgWrap img");
  if (!tlImg) return alert("Önce süslemek için bir kart çekmelisin! 🎴");

  const layer = document.getElementById("tlStickersLayer");
  const stickers = Array.from(layer.querySelectorAll(".tl-sticker-item")).map(el => ({
    emoji: el.textContent.trim(),
    left: el.style.left || "20px",
    top: el.style.top || "20px"
  }));

  const g = getGroup();
  g.savedToploaders = g.savedToploaders || [];
  g.savedToploaders.unshift({
    img: tlImg.getAttribute("src"),
    stickers,
    by: currentUser ? currentUser.name : "Anonim"
  });

  logActivity(`${currentUser.name} süslenmiş toploader kartını kaydetti 🎀`);
  saveGroup();
  alert("Süslenmiş kartın kaydedildi! ✨");
});