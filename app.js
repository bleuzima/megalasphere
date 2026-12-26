{
const $ = id => document.getElementById(id);
const AM = 'https://music.apple.com/ch/album/';
const SP = 'https://open.spotify.com/';
const YT = 'https://www.youtube.com/watch?v=';

/* ---------- Données (Apple Music, Deezer, Spotify, YouTube, Mx3, Songkick, salles) ---------- */
const links = [
  ['Spotify', 'https://open.spotify.com/artist/1l0TLT6HpbseigAYTHPzKK'],
  ['Apple Music', 'https://music.apple.com/ch/artist/megalasphere/1812870661'],
  ['Deezer', 'https://www.deezer.com/artist/321833521'],
  ['SoundCloud', 'https://soundcloud.com/megalasphere'],
  ['YouTube', 'https://www.youtube.com/@megalasphere'],
  ['Instagram', 'https://www.instagram.com/megalasphere/'],
  ['Bandcamp', 'https://megalasphere.bandcamp.com'],
  ['X', 'https://x.com/megalasphere'],
];
// titre, date, invités, pochette, page Spotify, vidéo YouTube
const latest = [
  ['bugatti', '05.09.2025', '', 'bugatti', 'album/5nQ0BpQzBPS6zFzgf5NaPA', 'jRCxjtGDeaE'],
  ['Ingrid', '11.07.2025', 'feat. Zaïko ZK', 'ingrid', 'album/0JDWjCJl7iurx8kMjLIgVC', 'vttvx3fySGc'],
  ['Los Poderes', '21.06.2025', 'El Killo, Megalasphere & KHK', 'lospoderes', 'track/4n6NMLUMWlKJk1cDjdieHw', 'ICOj3hznVxI'],
  ['No drama', '06.06.2025', '', 'nodrama', 'album/1F0fQa2lJGQISOSHEYjxey', 'IYSgIYb1pKM'],
];
// tous les singles, 2025 compris ; lien Spotify ou vidéo vide = pas trouvé
const singles = [
  ...latest,
  ['BERGER', '27.01.2023', 'avec So La Lune & Au6i', 'berger', 'album/3jtNHcCGZoB21Flg0ds7DP', 'GQ5ay6iadgg'],
  ['Zoovie', '09.09.2022', '', 'zoovie', 'album/6WhcMsUKBlBSk66MNjEavu', '2l2drV_B2lw'],
  ['MAXI POUR LE MINI', '17.06.2022', '', 'maxi', 'album/3Sa2CsqJCzr5hCEuIjSdAR', '1hqhfAfaEhI'],
  ['ALPHA FREESTYLE', '16.12.2021', '', 'v_vMOqo5z6u6Y', '', 'vMOqo5z6u6Y'],
  ['Salam', '24.09.2021', '', 'salam', 'album/28J3ycHXsjjPD2aI3uSzPI', 'LIghL5tEEq8'],
  ['Numero uno', '27.08.2021', 'feat. Comme1Flocon', 'numerouno', 'album/5vUxzg80923OOCx6ygUJhK', '_Ryh-h5GgwI'],
  ['Dans ta fête', '10.01.2021', '', 'danstafete', 'album/4ERXGNeXPlkdSPOPDyJ9Ex', ''],
  ['Zeyo', '17.04.2020', '', 'zeyo', 'album/3YXg9LSAmLvxASiU6cgfTV', ''],
  ['SUR LA CARTE', '11.08.2019', '', 'v_TCs82QxmZn0', '', 'TCs82QxmZn0'],
  ['SHELBY', '17.02.2019', '', 'v_JPon0z3DhWA', 'track/69zaQF1uxkRI5V1rzUmNiI', 'JPon0z3DhWA'],
];
// morceaux : titre, durée, titre Spotify, vidéo YouTube, titre Apple Music, invités
const albums = [
  { y: 2023, t: 'MH:H', k: 'EP avec Au6i', ke: 'EP with Au6i', d: '17.02.2023', c: 'mhh', am: 1664375681, sp: '0UI8qpvpRO8VwZZcitI0Pt', tr: [
    ['KILL IT', '4:04', '40QidAvRBD4RAoTha1PFlG', 'bqbfVQqB3yw', 1664376198],
    ['Zoovie', '3:23', '3XvQBEQ88ooY2MRPi10cUQ', '2l2drV_B2lw', 1664376201],
    ['BERGER', '3:20', '29iYjIuTkZXpVU8mp127bx', 'GQ5ay6iadgg', 1664376215, 'So La Lune & Au6i'],
    ['REPTILE', '2:16', '1AqjqvzuFxoH1wry03tfi5', '907b2_HZxLc', 1664376219],
    ['STOP, pt. 2', '2:24', '2et7uxpWNNZeb7d21BsqX1', 'wovHbzmrkEE', 1664376978]] },
  { y: 2022, t: 'ZIMA', k: 'Album', d: '25.02.2022', c: 'zima', am: 1610171485, sp: '3uixZjqRp3rtLT8Q97hdwn', tr: [
    ['NOYAU INCASSABLE', '2:50', '74LWf37AZQ6kPt2LNa8OKo', 'avaa11m5UkQ', 1610171739],
    ['BOOMIN', '2:38', '7AjzT015eqRQU2wifXdm1T', 'cUPralU3Byo', 1610171754],
    ['FUCK YOU', '3:14', '1gwe1631h5Z6UiKn02EP7v', 'GzMhfcSmxJk', 1610171763, 'Tyler L’as'],
    ['HOLÀ', '2:09', '2DyRKxvmJanwZoFoMFWkRI', 'omJQAwiKfZg', 1610171913],
    ['EAU GAZEUSE & SIROP', '2:30', '5NlfeuvB7y6qmRnhMe5pHo', 'Ex4jKsnvDPA', 1610172166, 'Jeune Hustler'],
    ['MIDIMINUIT', '1:49', '0YzZMl1TRtDB1tvSAcLXab', 'gNuda4bxgh4', 1610172184],
    ['123', '2:46', '7sWtitoXbpiX16l99kjRRa', 'udBRPjPbuA8', 1610172380, 'Slimka'],
    ['KIDSNEXTDOOR', '3:12', '7ppPQUggT6yWBUs1JfVp35', 'QWoeNmr4ULs', 1610172394],
    ['DES OISEAUX DANS LE CIEL', '2:54', '0ulsMZsKCxTY705eLKCRm8', 'BKjK4eqUBso', 1610172585],
    ['...STOP, pt. 1', '2:50', '6fvLvp2CjVADTCwNFzfYwJ', 'JqE4MYpuRhs', 1610172591],
    ['PISCINE À CARREAUX (Bonus)', '2:52', '7MIpwqrP53OsN3QUc8roGH', 'kU8W1YJ1O7M', 1610172604]] },
  { y: 2021, t: 'Mega Mode +', k: 'Album', d: '16.07.2021', c: 'megamode', am: 1576073129, sp: '1mdYW9g5tHKfQRzU2TImRR', tr: [
    ['1.8', '2:38', '1LrrrY60sRkYtLM6cA0otc', '6Ec7O4KtQYs', 1576073132],
    ['Papillon', '1:28', '4aKSPZA1aQ4JBnISbLEagJ', 'GqdCXIZuZig', 1576073437],
    ['Sur terre', '2:47', '6qHVyAtWAgtp4ZR7Zedv3A', '4eIRRsE6WCA', 1576073439],
    ['Kiff moi même si il pleut', '3:29', '7vpfRzLPZDcFGKkEFcQ35p', 'tT9jx4MvvN0', 1576073442, 'Zaïko ZK'],
    ['Mamma mia', '2:49', '1GmUlkeNcrh5s6RH4jkNJz', 'ShSYP1ex7yg', 1576073444],
    ['Locomotive', '2:24', '4anfzzrL9plZUUKBP6yGIz', 'SiCe_co-j1k', 1576073446],
    ['Murda', '2:39', '3i3iByihRhKMleoh8GLd2b', 'JAkH0o5NsTk', 1576073447],
    ['T.e.c.', '3:05', '23LiombRjLgvDvtBtrQ2VF', 'rdv9eq6rw2Y', 1576073449],
    ['Shelby', '2:33', '69zaQF1uxkRI5V1rzUmNiI', 'LlKgTmanxiE', 1576073450],
    ['Discipline', '2:01', '5Ky5IviQT9LhJ9e1GfeZkA', 'NL6TNR-3fVs', 1576073451]] },
];
const clips = [
  ['BERGER', 'Visualizer, 2023', 'GQ5ay6iadgg'], ['MAXI POUR LE MINI', '2022', '1hqhfAfaEhI'],
  ['ZIMA release party', 'Lausanne, 2022', 'GaEaf0i9Ue4'], ['HOLÀ', '2022', 'omJQAwiKfZg'],
  ['ALPHA FREESTYLE', '2021', 'vMOqo5z6u6Y'], ['SALAM', '2021', 'LIghL5tEEq8'],
  ['NUMERO UNO', 'feat. Comme1Flocon, 2021', '_Ryh-h5GgwI'], ['DISCIPLINE', '2021', 'NL6TNR-3fVs'],
];
// albums d'autres artistes : date, album, artiste, morceaux avec MEGA, pochette (img/feat_…), album Spotify, album Apple Music, vidéo YouTube du morceau ou lien complet (vide = pas trouvé)
const feats = [
  ['13.09.2024', 'KUSH N KOFFEE', 'Skinny Stylus', ['SHIT AIN’T BEEN THA SAME'], 'kush-n-koffee', '1ae4cVFcuAmUZdvRyGx68Y', '1764960942', 'm_h0YZ3XEsw'],
  ['03.05.2024', 'ZÉRO°C', 'Mempo & Nae', ['WINSTON'], 'zero-c', '2u8qUbRDSqoKywn1fU98Ec', '1743012618', 'zhlKJF3lLlU'],
  ['18.09.2023', 'L’Ast', 'Tyler L’As', ['Megal’as'], 'last', '16K3XL5myTnEb6jpmJxNz6', '1704839754', 'GUCdtRHK1KU'],
  ['30.10.2022', 'Yd', 'Yvdre', ['G Wagon'], 'yd', '6g3idNd4JSA8h0URpSNJm3', '1651343069', 'vEluOIxbeg0'],
  ['23.09.2022', 'LINGO 2', 'Skinny Stylus', ['ASSASSINE'], 'lingo-2', '03FhccmoSb5VondD1GwVuz', '1645563316', 'QhOrs76rqao'],
  ['29.04.2022', 'LINGO', 'Skinny Stylus', ['Piqûre Aux Lèvres / Payroll'], 'lingo', '5HFcCd92xaoGeMBPSyGD5h', '1620066180', 'XYCHyRJvQ3g'],
  ['17.09.2021', 'Fuck 12', 'Jeune Hustler', ['Virgule'], 'fuck-12', '7c2yXEfClmfHCIFpnk6vpi', '1586340562', 'A3e7m1EAsCw'],
  ['25.12.2020', 'Tvdz, Vol. 1', 'Compilation', ['Apprécie', 'Allo la cosa', 'Bando'], 'tvdz-vol-1', '1xWz6ABA82uKfunmCybWsh', '1547272917', ''],
  ['14.08.2020', '11 de Légende', 'Jeune Hustler', ['Gizeh'], '11-de-legende', '2LCDw23YGtXTWWKIvZoAl2', '1527350457', 'LDzcN5hH1rk'],
  ['29.11.2019', 'N10', 'Jeune Hustler', ['Rallye'], 'n10', '13dyM8dqrXNdFOjirYYjdf', '1489054040', ''],
  ['18.03.2018', 'Polus Gamos', 'Tyler L’As', ['GPLT', 'Lionceau', 'Zbeul', 'CTRL', 'VVV', 'Cafe Latte', 'Esprit', 'Cassius Clay'], 'polus-gamos', '4zel42l8AEX4xyybDNBdZH', '1361067062', 'https://www.youtube.com/playlist?list=OLAK5uy_nVWBIbGrNtEWD_QnAHeERUFQ0mzrj5ANA'],
];
// collabs : date, média, détail (fr, en), type (fr, en), lien
const medias = [
  ['07.2022', 'URBN, OneTV', 'Émission 62, avec Amadolce', 'Episode 62, with Amadolce', 'Vidéo', 'Video', YT + 'wNla7HanVpU'],
  ['2022', 'La Télé', 'Radar Vaudois : « Un MEGA talent sur la scène de Montreux Jazz »', 'Radar Vaudois: “Un MEGA talent sur la scène de Montreux Jazz”', 'Reportage', 'Report', 'https://fb.watch/i7QUV2ClSK/'],
  ['2022', 'SRF Virus', 'Bounce Cypher 2022, bloc Romandie', 'Bounce Cypher 2022, Romandie block', 'Vidéo', 'Video', YT + '7CWiZ7pTwhI&t=2299s'],
  ['09.03.2022', 'Hotel Radio Paris', 'MEGA à l’Hôtel Radio Paris', 'MEGA at Hotel Radio Paris', 'Audio', 'Audio', 'https://soundcloud.com/hotel-radio-paris/mega-090322'],
  ['09.02.2022', 'Couleur 3', 'Nayuno Sessions, Jeune H x MEGA', 'Nayuno Sessions, Jeune H x MEGA', 'Vidéo', 'Video', YT + 'MqOOzHxo5UU'],
  ['13.01.2020', 'Couleur 3', 'Interview Nayuno pour la sortie de Mega Mode', 'Nayuno interview for the release of Mega Mode', 'Vidéo', 'Video', YT + 'p4u-8_MQS-g'],
];
const presse = [
  ['23.12.2023', 'Red Bull', 'Top 10 des meilleurs clips suisses 2023', 'Top 10 Swiss music videos of 2023', 'Article', 'Article', 'https://www.redbull.com/ch-fr/meilleurs-clips-rap-suisse-2023'],
  ['09.03.2023', 'Rap Minute', '« MEGA et So La Lune, il faut en parler »', '“MEGA et So La Lune, il faut en parler”', 'Article', 'Article', 'https://www.rapminute.com/post/mega-x-so-la-lune-berger'],
  ['06.03.2023', 'Swiss Music Export', '« Mega Goes Into Overdrive »', '“Mega Goes Into Overdrive”', 'Article', 'Article', 'https://swiss-music-export.com/2023/03/06/mega-goes-into-overdrive/'],
  ['01.2023', 'Red Bull', 'Les 20 meilleurs projets suisses de 2022', 'The 20 best Swiss projects of 2022', 'Article', 'Article', 'https://www.redbull.com/ch-fr/meilleurs-projets-hip-hop-suisse'],
  ['05.2022', 'zweikommasieben', '« Vevey, l’amour de sa vie ? », numéro 25', '“Vevey, l’amour de sa vie ?”, issue 25', 'Magazine', 'Magazine', 'https://praesenseditionen.ch/products/zweikommasieben-25'],
  ['07.03.2022', 'LYRICS Magazin', 'Le clip de « HOLÀ »', 'The “HOLÀ” video', 'Article', 'Article', 'https://www.lyricsmagazin.ch/artikel/mega-hola'],
  ['24.02.2022', 'Red Bull', 'Give me 5 : MEGA dévoile ses cinq sources d’inspiration', 'Give me 5: MEGA reveals his five sources of inspiration', 'Article', 'Article', 'https://www.redbull.com/ch-fr/give-me-5-mega'],
  ['2022', 'Red Bull', '60 Seconds : MEGA détaille ses lyrics', '60 Seconds: MEGA breaks down his lyrics', 'Freestyle', 'Freestyle', 'https://www.redbull.com/ch-fr/60-seconds-mega'],
  ['2021', 'Red Bull', 'Les clips de l’été, avec « Discipline »', 'The videos of the summer, with “Discipline”', 'Article', 'Article', 'https://www.redbull.com/ch-fr/clips-de-rap-suisses-sortis-ete'],
  ['20.08.2019', 'Hypebeast', 'L’EP Mega Mode, « tout droit venu de la sphère »', 'The Mega Mode EP, “tout droit venu de la sphère”', 'Article', 'Article', 'https://hypebeast.com/fr/2019/8/mega-mode-ep-streaming'],
];
const awards = [
  ['2024', 'Best Swiss Video Clip', '« BERGER », prix du jury, Journées de Soleure et m4music', '“BERGER”, jury prize, Solothurn Film Festival and m4music', 'Nommé', 'Nominated', 'https://fondation-suisa.ch/en/2024/01/22/best-swiss-video-clip-2024-online-voting/'],
  ['12.2022', 'Tataki Awards', 'Finale à l’Undertown, Meyrin', 'Final at Undertown, Meyrin', '3e place', '3rd place', 'https://www.mazur-mgmt.com/mega'],
  ['2022', 'm4music Demotape Clinic', '« SALAM », catégorie Lyrics & Beats', '“SALAM”, Lyrics & Beats category', 'Nommé', 'Nominated', ''],
];
const marques = [
  ['G-Shock', 'Campagne nationale', 'National campaign'],
  ['Doodah', 'Campagne nationale', 'National campaign'],
  ['Nirvan Javan', 'Lunettes, clip de « BERGER »', 'Eyewear, “BERGER” video'],
  ['Prototypes', 'Partenariat', 'Partnership'],
];
const gigs = [
  ['14.02.2025', 'One Of A Million Festival', 'Baden', '', ''],
  ['29.06.2024', 'TVDRKC 3', 'Vevey', 'Rocking Chair', 'Rocking Chair'],
  ['08.06.2023', 'VIBISCUM', 'Vevey', '', ''],
  ['16.03.2023', 'Ultra Son', 'Vevey', 'Rocking Chair', 'Rocking Chair'],
  ['10.12.2022', 'Le Rez-Usine', 'Genève', 'Avec BUDS, Mairo, VVSPANTHER et Jobb3000', 'With BUDS, Mairo, VVSPANTHER and Jobb3000'],
  ['09.12.2022', 'Les Docks', 'Lausanne', 'Première partie de Dave East', 'Opening for Dave East'],
  ['22.10.2022', 'NED Music Club', 'Montreux', 'Avec Ash Kidd', 'With Ash Kidd'],
  ['15.07.2022', 'Montreux Jazz Festival', 'Montreux', 'Music in the Park', 'Music in the Park'],
  ['25.06.2022', 'Swiss Workshop Studio', 'Lausanne', '', ''],
  ['21.06.2022', 'Fête de la musique', 'Lausanne', '', ''],
  ['18.06.2022', 'Kaserne', 'Bâle', '', ''],
  ['09.03.2022', 'Hotel Radio Paris', 'En ligne', 'Live stream', 'Live stream'],
  ['26.02.2022', 'Bleu Lézard', 'Lausanne', 'Release party de ZIMA', 'ZIMA release party'],
  ['14.08.2021', 'LDDLM Showcase', 'Vevey', 'Lowkey Studio', 'Lowkey Studio'],
];

/* ---------- Rendu ---------- */
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// la pochette ouvre Spotify, ou YouTube si le titre n'y est pas
const rel = ([t, d, w, c, s, v]) => `<div class="rel"><a href="${s ? SP + s : YT + v}"><img src="img/${c}.jpg" width="1000" height="1000" alt="" loading="lazy"><h3><span class="hl">${esc(t)}</span></h3></a>${w ? `<p>${esc(w)}</p>` : ''}<p>${d}</p></div>`;

$('tiles').innerHTML = links.map(([n, u]) => `<a href="${u}" title="${n}"><span class="hl"><img src="img/pf_${n.toLowerCase().replace(' ', '')}.png?2" alt="${n}"></span><span aria-hidden="true">↗</span></a>`).join('');
$('latest').innerHTML = latest.map(rel).join('');
$('covers').innerHTML = singles.map(rel).join('');
$('albums').innerHTML = albums.sort((a, b) => b.y - a.y).map(a => `<article id="a${a.y}">
  <div class="sub"><h3>${a.t}</h3></div>
  <div class="album">
    <a href="${SP}album/${a.sp}"><img src="img/${a.c}.jpg" width="1000" height="1000" alt="Pochette de ${a.t}" loading="lazy"></a>
    <div>
      <div class="meta"><p><span data-en="${a.ke || a.k}">${a.k}</span>, ${a.d}</p></div>
      <ol class="tracks">${a.tr.map(([t, d, s, v, m, f], i) => `<li><span class="n">${i + 1}</span>
        <div class="t"><span class="hl">${esc(t)}</span>${f ? `<small>feat. ${f}</small>` : ''}</div>
        <time>${d}</time>
        <button type="button" class="more" aria-expanded="false" aria-controls="m${a.y}-${i}" aria-label="${esc(t)} : Spotify, Apple Music, YouTube">...</button>
        <div class="menu" id="m${a.y}-${i}" hidden><a href="${SP}track/${s}"><span class="hl">Spotify</span></a><a href="${AM + a.am}?i=${m}"><span class="hl">Apple Music</span></a><a href="${YT + v}"><span class="hl">YouTube</span></a></div></li>`).join('')}</ol>
    </div>
  </div></article>`).join('');
$('reel').innerHTML = clips.map(([t, s, v]) => `<a href="${YT + v}"><img src="img/v_${v}.jpg" width="1280" height="720" alt="" loading="lazy"><h3><span class="hl">${t}</span></h3><p>${s}, YouTube ↗</p></a>`).join('');
// logo : img/media_<nom>.webp, d'après le dernier nom cité (« URBN, OneTV » donne onetv)
const slug = n => n.split(', ').pop().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '-');
const item = ([d, n, f, e, k, ke, u]) => `<li><time>${d}</time><div class="media"><img src="img/media_${slug(n)}.webp" alt="" width="64" height="64" loading="lazy"><div><h3>${n}</h3><p data-en="${esc(e)}">${f}</p></div></div>${u ? `<a href="${u}" aria-label="${k}, ${esc(n)}" data-en="${ke}">${k}</a>` : `<span data-en="${ke}">${k}</span>`}</li>`;
$('feats').innerHTML = feats.map(([d, t, a, m, c, s, am, v], i) => `<li><time>${d}</time><div class="media"><img src="img/feat_${c}.webp" alt="" width="64" height="64" loading="lazy"><div><h3>${t}</h3><p>${esc(a)}</p><p class="morceaux">${m.join(', ')}</p></div></div><button type="button" class="more" aria-expanded="false" aria-controls="f${i}" aria-label="${esc(t)} : ${['Spotify', am && 'Apple Music', v && 'YouTube'].filter(Boolean).join(', ')}">...</button><div class="menu" id="f${i}" hidden>${[['Spotify', SP + 'album/' + s], am && ['Apple Music', AM + am], v && ['YouTube', v.startsWith('http') ? v : YT + v]].filter(Boolean).map(([n, u]) => `<a href="${u}"><span class="hl">${n}</span></a>`).join('')}</div></li>`).join('');
$('medias').innerHTML = medias.map(item).join('');
$('presse').innerHTML = presse.map(item).join('');
$('prix').innerHTML = awards.map(item).join('');
$('marques').innerHTML = marques.map(([n, f, e]) => `<li><img src="img/logo_${n.toLowerCase().replace(' ', '-')}.webp" alt="" loading="lazy"><h3>${n}</h3><p data-en="${esc(e)}">${f}</p></li>`).join('');
$('gigs').innerHTML = gigs.map(([d, v, c, n, e]) => `<li><time>${d}</time><div><h3>${v}</h3>${n ? `<p data-en="${e}">${n}</p>` : ''}</div><span>${c}</span></li>`).join('');

const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Menu « ... » des morceaux ---------- */
let opened = null;
const closeMenu = () => {
  if (!opened) return;
  opened.setAttribute('aria-expanded', 'false');
  opened.nextElementSibling.hidden = true;
  opened = null;
};
document.addEventListener('click', e => {
  const b = e.target.closest('.more'), was = opened;
  if (!b && e.target.closest('.menu') && !e.target.closest('a')) return;
  closeMenu();
  if (b && b !== was) { b.setAttribute('aria-expanded', 'true'); b.nextElementSibling.hidden = false; opened = b; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && opened) { opened.focus(); closeMenu(); } });

/* ---------- Liens externes : nouvel onglet ---------- */
document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });

/* ---------- Langues : FR, EN ---------- */
let lang = 'fr';
const label = el => {
  el._fr ??= el.textContent;
  el.textContent = lang === 'en' ? el.dataset.en : el._fr;
};
const setLang = l => {
  lang = l;
  document.documentElement.lang = l === 'en' ? 'en' : 'fr';
  document.querySelectorAll('[data-en]').forEach(label);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  try { localStorage.setItem('mega-lang', l); } catch {}
};
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
let saved; try { saved = localStorage.getItem('mega-lang'); } catch {}
if (saved === 'en') setLang(saved);

/* ---------- Formulaire de contact (service FormSubmit) ----------
   CONTACT est le code donné par FormSubmit : l'adresse e-mail n'apparaît pas ici. */
const CONTACT = 'c7c2b670b7dfcfb74e426dba5a101e1d'; // code FormSubmit, à la place de l'adresse e-mail
const form = $('contact');
const say = (fr, en) => { $('c-etat').textContent = lang === 'en' ? en : fr; };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data._honey) return;
  const b = form.querySelector('button');
  b.disabled = true;
  say('Envoi…', 'Sending…');
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + CONTACT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: 'Message depuis le site Megalasphere' }),
    });
    const j = await r.json();
    if (!r.ok || String(j.success) !== 'true') throw new Error(j.message);
    form.reset();
    say('Message envoyé, merci !', 'Message sent, thank you!');
  } catch (err) {
    console.error('Contact :', err);
    say('Le message n’est pas parti. Réessaie plus tard.', 'Your message was not sent. Please try again later.');
  }
  b.disabled = false;
});

/* ---------- Rubrique active ---------- */
const bar = document.querySelector('header');
const menu = [...bar.querySelectorAll('nav a')].map(a => [a, document.querySelector(a.hash)]);
const mark = () => {
  const line = bar.offsetHeight + 60;
  const end = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const cur = end ? menu.at(-1) : menu.findLast(([, s]) => s.getBoundingClientRect().top <= line);
  menu.forEach(([a]) => a === cur?.[0] ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
const barSizer = new ResizeObserver(() => { document.documentElement.style.setProperty('--h', bar.offsetHeight + 'px'); mark(); });
barSizer.observe(bar);
addEventListener('scroll', mark, { passive: true });

/* ---------- Défilement latéral : singles et clips ---------- */
document.querySelectorAll('.reel').forEach(reel => {
  const slide = d => reel.scrollBy({ left: d * (reel.firstElementChild.offsetWidth + 24), behavior: calm.matches ? 'auto' : 'smooth' });
  const [prev, next] = document.querySelectorAll(`[data-reel="${reel.id}"] button`);
  prev.onclick = () => slide(-1);
  next.onclick = () => slide(1);
  reel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); slide(d); } };
});

/* ---------- Sphère : méridiens et parallèles en pointillés ---------- */
const cv = $('sphere'), cx = cv.getContext('2d');
const MERIDIENS = 24, PARALLELES = 11, ECART = 2.5; // écart entre deux points, en degrés
const TAU = 2 * Math.PI, dots = [];
for (let m = 0; m < MERIDIENS; m++) {
  // près des pôles, un méridien sur quatre suffit
  const max = m % 4 ? 90 - 180 / (PARALLELES + 1) : 90;
  for (let d = -max; d <= max; d += ECART) { const l = d * Math.PI / 180; dots.push([m / MERIDIENS * TAU, Math.sin(l), Math.cos(l)]); }
}
for (let p = 1; p <= PARALLELES; p++) {
  const l = (p / (PARALLELES + 1) - .5) * Math.PI, r = Math.cos(l);
  const n = Math.round(360 / ECART * r / MERIDIENS) * MERIDIENS || MERIDIENS;
  for (let i = 0; i < n; i++) dots.push([i / n * TAU, Math.sin(l), r]);
}
/* ouverture : les points montent en fumée, puis se rangent sur la sphère */
const MONTEE = 2.7, RETARD = 1.7, FIN = MONTEE + RETARD; // en secondes
const NIVEAUX = 8; // paliers de transparence
const racine = document.documentElement;
let fumee = racine.classList.contains('ouverture') ? 0 : FIN, avant = 0, vite = 1;
for (let i = 0; i < 360 / ECART; i++) dots.push([i * ECART * Math.PI / 180, null]); // contour
for (const d of dots) d.push(Math.random(), Math.random(), Math.random());
const doux = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const enFumee = (x, y, [s1, s2, s3], alpha, e, R, c, voiles) => {
  // x, y : place finale (-1 à 1, y vers le haut) ; le bas de la sphère se forme en premier
  const u = (fumee - RETARD * (.4 * (y + 1) / 2 + .6 * s1)) / MONTEE;
  if (u <= 0) return;
  // cinq volutes fines qui montent du bas, ondulent et s'élargissent avec la hauteur
  const k = doux(.42, 1, u), v = s3 * 5 | 0, g = (s3 * 5 % 1 + s2 - 1), m = Math.min(1, u * 1.15);
  const h = -1.02 + 1.95 * m * (.72 + .28 * s2), H = (h + 1.02) / 1.95;
  const boucle = h * (3.1 + v * .35) - fumee * 1.5 + v * 1.9;
  const fx = H * (.5 * Math.sin(boucle) + .16 * Math.sin(boucle * 2.3 + v)) + g * (.03 + .3 * H * H) + (v - 2) * .1 * H + .2 * H * Math.sin(h * 2.2 + fumee * .9 - 1);
  const fy = h + .11 * H * Math.cos(boucle * 1.7 + g * 2);
  const o = alpha * doux(0, .22, u) * (.4 + .6 * k), w = e * (1 + (1 - k) * .7 * s2);
  const X = c + (fx + (x - fx) * k) * R, Y = c - (fy + (y - fy) * k) * R, p = voiles[Math.min(NIVEAUX - 1, o * NIVEAUX | 0)];
  p.moveTo(X + w, Y); p.arc(X, Y, w, 0, TAU);
};
let size = 0, rot = 0, tilt = .35, vel = fumee < FIN ? .016 : .0035, drag = null, seen = true, raf = 0;
const draw = () => {
  const R = size * .47, c = size / 2, ct = Math.cos(tilt), st = Math.sin(tilt);
  const back = new Path2D(), front = new Path2D(), e = Math.max(.9, size / 420);
  const dot = (path, x, y, w) => { path.moveTo(x + w, y); path.arc(x, y, w, 0, TAU); };
  const voiles = fumee < FIN && Array.from({ length: NIVEAUX }, () => new Path2D());
  for (const [a, y, r, ...hasard] of dots) {
    let X, Y, z = 1;
    if (y === null) { X = Math.cos(a); Y = Math.sin(a); hasard.unshift(r); }
    else { const t = a + rot, z0 = r * Math.cos(t); z = y * st + z0 * ct; X = r * Math.sin(t); Y = y * ct - z0 * st; }
    const w = z < 0 ? e * .7 : e;
    if (voiles) enFumee(X, Y, hasard, z < 0 ? .3 : 1, w, R, c, voiles);
    else dot(z < 0 ? back : front, c + X * R, c - Y * R, w);
  }
  cx.clearRect(-cv.width, 0, 3 * cv.width, cv.height);
  cx.fillStyle = '#08b7e5';
  if (voiles) { voiles.forEach((p, i) => { cx.globalAlpha = (i + 1) / NIVEAUX; cx.fill(p); }); return; }
  cx.globalAlpha = .3; cx.fill(back);
  cx.globalAlpha = 1; cx.fill(front);
};
const loop = now => {
  raf = 0;
  if (fumee < FIN) {
    fumee += Math.min(.05, (now - (avant || now)) / 1000) * vite;
    avant = now;
    // la sphère se forme au centre de l'écran, puis rejoint sa place
    cv.style.setProperty('--dx', racine.clientWidth / 2 - cv.offsetLeft - cv.clientWidth / 2 + 'px');
    cv.style.setProperty('--dy', innerHeight / 2 - cv.offsetTop - cv.clientHeight / 2 + 'px');
    if (fumee >= FIN) setTimeout(() => racine.classList.remove('ouverture'), 250);
  }
  if (!drag) { rot += vel; vel += (.0035 - vel) * .03; }
  draw();
  if (seen && !calm.matches) raf = requestAnimationFrame(loop);
};
// un clic, une touche ou la molette accélère l'ouverture
for (const t of ['pointerdown', 'keydown', 'wheel']) addEventListener(t, () => { vite = 5; }, { passive: true, once: true });
const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
const sizer = new ResizeObserver(() => {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = cv.clientWidth, h = cv.clientHeight;
  size = Math.min(w, h);
  cv.width = w * dpr; cv.height = h * dpr;
  cx.setTransform(dpr, 0, 0, dpr, (w - size) / 2 * dpr, (h - size) / 2 * dpr);
  draw();
});
sizer.observe(cv);
const watcher = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); });
watcher.observe(cv);
cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
cv.onpointermove = e => {
  if (!drag) return;
  vel = (e.clientX - drag[0]) / size * 2;
  rot += vel;
  tilt = Math.max(-.9, Math.min(.9, tilt + (e.clientY - drag[1]) / size * 2));
  drag = [e.clientX, e.clientY];
  if (calm.matches) draw();
};
cv.onpointerup = cv.onpointercancel = () => { drag = null; };
}

// souris : un disque bleu suit le pointeur (jamais au doigt, ni dans les champs du formulaire)
const disque = document.createElement('div');
disque.id = 'disque';
disque.hidden = true;
document.body.append(disque);
addEventListener('pointermove', e => {
  const souris = e.pointerType === 'mouse';
  document.documentElement.classList.toggle('souris', souris);
  disque.hidden = !souris || !!e.target.closest?.('input, textarea');
  disque.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { disque.hidden = true; });

// menu « Awards » et « Live » : ouvre la liste en même temps qu'il y mène
for (const id of ['awards', 'live']) document.querySelector(`nav a[href="#${id}"]`).addEventListener('click', () => { document.querySelector(`#${id} details`).open = true; });

// menu plein écran sur mobile
const boutonMenu = document.querySelector('.bouton-menu');
const ouvrirMenu = o => {
  document.documentElement.classList.toggle('menu-ouvert', o);
  boutonMenu.setAttribute('aria-expanded', o);
};
boutonMenu.addEventListener('click', () => ouvrirMenu(boutonMenu.getAttribute('aria-expanded') !== 'true'));
document.querySelectorAll('header a').forEach(a => a.addEventListener('click', () => ouvrirMenu(false)));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && boutonMenu.getAttribute('aria-expanded') === 'true') { ouvrirMenu(false); boutonMenu.focus(); }
});
matchMedia('(min-width:701px)').addEventListener('change', () => ouvrirMenu(false));
