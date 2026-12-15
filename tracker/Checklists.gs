/**
 * Full set checklists for Cardzio.
 * Pokémon names, numbering and card images: TCGdex (api.tcgdex.net), sets me06, 30th and 30th-c.
 * Pokémon rarities: tcgwatchtower.com and doubleholo.com card lists.
 * Hockey: checklistcenter.com 2026-27 Upper Deck Series 1 checklist.
 * Looked up 2026-11-29.
 */

var RAR = {
  C: 'Common', U: 'Uncommon', R: 'Rare', DR: 'Double Rare', PR: 'Pikachu Rare', IR: 'Illustration Rare',
  UR: 'Ultra Rare', SIR: 'Special Illustration Rare', MHR: 'Mega Hyper Rare', FR: 'Futuristic Rare', H: 'Holo Rare'
};

var LIST_DELTA =
  'Heracross/C;Surskit/C;Masquerain/C;Cacnea/C;Cacturne/R;Combee/C;Vespiquen/C;Shaymin/U;Virizion/U;Wimpod/C;' +
  'Mega Golisopod ex/DR;Sprigatito/C;Floragato/U;Meowscarada ex/DR;Smoliv/C;Dolliv/C;Arboliva/U;Growlithe/C;Arcanine/R;Magmar/U;' +
  'Magmortar/R;Torkoal/C;Heat Rotom ex/DR;Heatmor/C;Mantine/C;Kyogre/R;Frillish/C;Jellicent/U;Wishiwashi ex/DR;Electabuzz/C;' +
  'Electivire/U;Jolteon/U;Raikou ex/DR;Rotom/C;Thundurus/U;Pincurchin/C;Pawmi/C;Pawmo/C;Pawmot/U;Wattrel/C;' +
  'Kilowattrel/C;Miraidon/U;Drowzee/C;Hypno/C;Giratina/R;Golett/C;Mega Golurk ex/DR;Enamorus/U;Sandshrew/C;Sandslash/C;' +
  'Onix/C;Steelix/R;Groudon/R;Landorus/U;Nidoran♀/C;Nidorina/C;Nidoqueen/R;Spinarak/C;Ariados/C;Sableye/C;' +
  'Carvanha/C;Sharpedo/C;Darkrai/C;Purrloin/C;Liepard/C;Zorua/C;Zoroark ex/DR;Inkay/C;Mega Malamar ex/DR;Morpeko/U;' +
  'Zarude/U;Druddigon/U;Jangmo-o/C;Hakamo-o/C;Kommo-o/R;Cyclizar/C;Tauros/C;Eevee/C;Delibird/U;Azurill/C;' +
  'Swablu/C;Altaria/R;Kecleon/C;Mega Rayquaza ex/DR;Tornadus/U;Fletchling/C;Fletchinder/C;Talonflame ex/DR;Aarune/U;Adventure Lantern/U;' +
  "Custom Vest/U;Emcee's Hype/C;Grisham/U;Legendary Pyroduct (Left)/U;Legendary Pyroduct (Right)/U;Legendary Summit (Left)/U;Legendary Summit (Right)/U;Legendary Trench (Left)/U;Legendary Trench (Right)/U;Mega Rayquaza Cap/U;" +
  "Tasty Rice Ball/C;Tate & Liza's Training/U;Zinnia's Trust/U;" +
  'Masquerain/IR;Sprigatito/IR;Growlithe/IR;Magmortar/IR;Electivire/IR;Pincurchin/IR;Enamorus/IR;Groudon/IR;Zorua/IR;Inkay/IR;Eevee/IR;Azurill/IR;Altaria/IR;Kecleon/IR;' +
  "Mega Golisopod ex/UR;Heat Rotom ex/UR;Wishiwashi ex/UR;Raikou ex/UR;Mega Golurk ex/UR;Mega Malamar ex/UR;Talonflame ex/UR;Aarune/UR;Adventure Lantern/UR;Custom Vest/UR;Emcee's Hype/UR;" +
  "Pokémon Catcher/UR;Tate & Liza's Training/UR;Zinnia's Trust/UR;Bubbly W Energy/UR;Growing G Energy/UR;Nitro R Energy/UR;" +
  "Mega Golisopod ex/SIR;Raikou ex/SIR;Mega Golurk ex/SIR;Mega Rayquaza ex/SIR;Aarune/SIR;Zinnia's Trust/SIR;Mega Rayquaza ex/MHR";

var LIST_30TH =
  'Exeggcute/C;Alolan Exeggutor/C;Volbeat/C;Illumise/C;Tropius/C;Cherubi/C;Cherrim/C;Vivillon/C;Vulpix/C;Ninetales/C;' +
  'Moltres/C;Ho-Oh/R;Victini/C;Reshiram/R;Fuecoco ex/DR;Slowpoke/C;Lapras/C;Articuno/C;Kyogre/R;Palkia/R;Greninja ex/DR;Wishiwashi/C;' +
  'Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;' +
  'Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;' +
  'Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;Pikachu/PR;' +
  'Pikachu ex/DR;Pikachu ex/DR;Zapdos/C;Zekrom/R;Zeraora/C;Toxel/C;Toxtricity/C;Toxtricity/C;Morpeko/C;Miraidon/R;' +
  'Mewtwo/R;Mewtwo ex/DR;Mew/R;Mew ex/DR;Marill/C;Azumarill/C;Espeon/C;Espeon ex/DR;Sylveon ex/DR;Unown/C;Drifloon/C;' +
  'Cresselia/C;Chandelure/C;Xerneas/R;Comfey/C;Cosmog/C;Cosmoem/C;Lunala/R;Gimmighoul/C;Groudon/R;Lucario/C;Seismitoad/C;' +
  'Lycanroc/C;Koraidon/R;Nidoran♀/C;Nidorina/C;Alolan Meowth/C;Gengar ex/DR;Umbreon/C;Umbreon ex/DR;Murkrow/C;Scraggy/C;' +
  'Zorua/C;Zoroark/C;Deino/C;Zweilous/C;Hydreigon/C;Yveltal/R;Galarian Meowth/C;Jirachi ex/DR;Dialga/R;Ferrothorn/C;' +
  'Solgaleo/R;Zacian/R;Zamazenta/R;Gholdengo/C;Salamence ex/DR;Jangmo-o/C;Hakamo-o/C;Kommo-o/C;Meowth/C;Kangaskhan/C;' +
  'Ditto/C;Eevee/C;Eevee/C;Eevee/C;Snorlax/C;Igglybuff/C;Lugia/R;Hisuian Zorua/C;Hisuian Zoroark/C;Minior/C;Maushold/C;' +
  'Poké Pad/C;Switch/C;Ultra Ball/C;' +
  'Alolan Exeggutor/IR;Moltres/IR;Lapras/IR;Articuno/IR;Zapdos/IR;Toxtricity/IR;Morpeko/IR;Drifloon/IR;Chandelure/IR;' +
  'Lycanroc/IR;Alolan Meowth/IR;Scraggy/IR;Galarian Meowth/IR;Gholdengo/IR;Kommo-o/IR;Meowth/IR;Hisuian Zorua/IR;Maushold/IR;' +
  'Fuecoco ex/SIR;Greninja ex/SIR;Pikachu ex/SIR;Pikachu ex/SIR;Mewtwo ex/SIR;Mew ex/SIR;Sylveon ex/SIR;Gengar ex/SIR;' +
  'Jirachi ex/SIR;Salamence ex/SIR;Mewtwo ex/FR;Mew ex/FR';

// TCGdex numbers these 1-30; the printed cards carry their original set numbers.
var LIST_30TH_CLASSIC =
  "Charizard;Delcatty;Metagross;Genesect EX;Misty;Dark Tyranitar;Sneasel;Pikachu & Zekrom GX;Greninja BREAK;Uxie;" +
  "Crobat G;Raikou;Buzzwole GX;Pikachu;Erika's Jigglypuff;Rayquaza EX;Solgaleo GX;Gengar;Darkrai & Cresselia LEGEND (top);" +
  "Darkrai & Cresselia LEGEND (bottom);N;Palkia;M Gardevoir EX;Shining Celebi;Scizor ex;Mew VMAX;Arceus VSTAR;Zacian V;Lugia;Magikarp";

var UD_BASE =
  'Anaheim Ducks:Chris Kreider,Frank Vatrano,Troy Terry,Cutter Gauthier,Jackson LaCombe,Drew Helleson;' +
  'Boston Bruins:Mason Lohrei,Tanner Jeannot,Charlie McAvoy,Fraser Minten,Michael Eyssimont,Morgan Geekie;' +
  'Buffalo Sabres:Tage Thompson,Jack Quinn,Mattias Samuelsson,Jason Zucker,Josh Norris,Owen Power;' +
  'Calgary Flames:Joel Farabee,Jonathan Huberdeau,Adam Klapka,Dustin Wolf,Joel Hanley,Morgan Frost;' +
  'Carolina Hurricanes:Jalen Chatfield,Logan Stankoven,Sebastian Aho,William Carrier,Shayne Gostisbehere,Nikolaj Ehlers;' +
  'Chicago Blackhawks:Ryan Donato,Andre Burakovsky,Wyatt Kaiser,Connor Bedard,Spencer Knight,Alex Vlasic;' +
  'Colorado Avalanche:Cale Makar,Gavin Brindley,Josh Manson,Brock Nelson,Sam Malinski,Scott Wedgewood,Martin Necas;' +
  'Columbus Blue Jackets:Damon Severson,Miles Wood,Adam Fantilli,Ivan Provorov,Mathieu Olivier,Kirill Marchenko;' +
  'Dallas Stars:Jake Oettinger,Esa Lindell,Oskar Back,Matt Duchene,Mikko Rantanen,Radek Faksa;' +
  'Detroit Red Wings:Dylan Larkin,Albert Johansson,J.T. Compher,Lucas Raymond,Mason Appleton,Michael Rasmussen;' +
  'Edmonton Oilers:Matt Savoie,Trent Frederic,Ryan Nugent-Hopkins,Mattias Ekholm,Vasily Podkolzin,Connor McDavid;' +
  'Florida Panthers:Sam Reinhart,Jonah Gadjovich,Brad Marchand,Aaron Ekblad,Niko Mikkola,Anton Lundell,Sam Bennett;' +
  'Los Angeles Kings:Anton Forsberg,Joel Armia,Kevin Fiala,Trevor Moore,Cody Ceci,Adrian Kempe;' +
  'Minnesota Wild:Matt Boldy,Jared Spurgeon,Ryan Hartman,Quinn Hughes,Jonas Brodin,Nico Sturm,Jesper Wallstedt;' +
  'Montreal Canadiens:Alex Newhook,Oliver Kapanen,Cole Caufield,Noah Dobson,Phillip Danault,Kaiden Guhle,Ivan Demidov;' +
  'Nashville Predators:Roman Josi,Ozzy Wiesblatt,Luke Evangelista,Nick Perbix,Steven Stamkos,Nicolas Hague;' +
  'New Jersey Devils:Jake Allen,Luke Hughes,Jesper Bratt,Brett Pesce,Connor Brown,Timo Meier;' +
  'New York Islanders:Simon Holmstrom,Anthony Duclair,Matthew Schaefer,Alexander Romanov,Emil Heineman,Mathew Barzal;' +
  'New York Rangers:J.T. Miller,Will Cuylle,Urho Vaakanainen,Mika Zibanejad,Alexis Lafreniere,William Borgen;' +
  'Ottawa Senators:Ridly Greig,Tim Stutzle,Drake Batherson,Thomas Chabot,Dylan Cozens,Tyler Kleven;' +
  'Philadelphia Flyers:Christian Dvorak,Travis Sanheim,Owen Tippett,Dan Vladar,Travis Konecny,Nick Seeler;' +
  'Pittsburgh Penguins:Erik Karlsson,Justin Brazeau,Bryan Rust,Kris Letang,Ben Kindel,Parker Wotherspoon;' +
  'San Jose Sharks:Dmitry Orlov,William Eklund,Will Smith,Tyler Toffoli,Adam Gaudette,Yaroslav Askarov;' +
  'Seattle Kraken:Matty Beniers,Frederick Gaudreau,Philipp Grubauer,Vince Dunn,Kaapo Kakko,Brandon Montour;' +
  'St. Louis Blues:Philip Broberg,Jimmy Snuggerud,Jordan Kyrou,Colton Parayko,Alexey Toropchenko,Jake Neighbours;' +
  'Tampa Bay Lightning:Jake Guentzel,Nick Paul,Yanni Gourde,Nikita Kucherov,Jonas Johansson,Gage Goncalves;' +
  'Toronto Maple Leafs:Morgan Rielly,Steven Lorentz,Joseph Woll,Auston Matthews,Oliver Ekman-Larsson,Easton Cowan,Dakota Joshua;' +
  'Utah Mammoth:Karel Vejmelka,Jack McBain,Nate Schmidt,Sean Durzi,Clayton Keller,Lawson Crouse;' +
  'Vancouver Canucks:Thatcher Demko,Marcus Pettersson,Linus Karlsson,Brock Boeser,Zeev Buium,Filip Chytil;' +
  'Vegas Golden Knights:Adin Hill,Tomas Hertl,Ivan Barbashev,Jack Eichel,Kaedan Korczak,Shea Theodore;' +
  'Washington Capitals:Martin Fehervary,Anthony Beauvillier,Tom Wilson,Dylan Strome,Justin Sourdif,Logan Thompson,Ryan Leonard;' +
  'Winnipeg Jets:Kyle Connor,Dylan DeMelo,Alex Iafallo,Josh Morrissey,Dylan Samberg,Neal Pionk';

// #201-249, in order.
var UD_YG =
  "Anton Frondell|Chicago Blackhawks;Cole O'Hara|Nashville Predators;Jared Wright|Los Angeles Kings;Topias Vilen|New Jersey Devils;" +
  'Tyson Hinds|Anaheim Ducks;James Hagens|Boston Bruins;Alex Bump|Philadelphia Flyers;William Villeneuve|Toronto Maple Leafs;' +
  'Porter Martone|Philadelphia Flyers;Konsta Helenius|Buffalo Sabres;Mikulas Hovorka|Florida Panthers;Abram Wiebe|Calgary Flames;' +
  'Felix Unger Sorum|Carolina Hurricanes;Danil Zhilkin|Winnipeg Jets;Ludvig Jansson|Florida Panthers;Kai Uchacz|Vegas Golden Knights;' +
  'William Stromgren|Calgary Flames;Ilya Protas|Washington Capitals;Luke Haymes|Toronto Maple Leafs;Victor Eklund|New York Islanders;' +
  'Oscar Fisker Molgaard|Seattle Kraken;David Reinbacher|Montreal Canadiens;Cole Hutson|Washington Capitals;Sandis Vilmanis|Florida Panthers;' +
  'Nathan Gaucher|Anaheim Ducks;Viking Gustafsson Nyberg|Minnesota Wild;Kenny Connors|Los Angeles Kings;Arsenii Sergeev|Calgary Flames;' +
  'Theo Lindstein|St. Louis Blues;Simon Lundmark|Tampa Bay Lightning;Avery Hayes|Pittsburgh Penguins;Jake Livanavage|Pittsburgh Penguins;' +
  'Marek Alscher|Florida Panthers;Josh Samanski|Edmonton Oilers;Adam Sykora|New York Rangers;Hunter McDonald|Philadelphia Flyers;' +
  'David Spacek|Minnesota Wild;Jorian Donovan|Ottawa Senators;Drew Fortescue|New York Rangers;Oliver Bonk|Philadelphia Flyers;' +
  'Mike Benning|Florida Panthers;Brayden Yager|Winnipeg Jets;Sacha Boisvert|Chicago Blackhawks;Lenni Hameenaho|New Jersey Devils;' +
  'Tyson Gross|Calgary Flames;Ryan Tverberg|Toronto Maple Leafs;Angus Booth|Los Angeles Kings;Ronan Seeley|Carolina Hurricanes;' +
  'Carter Yakemchuk|Ottawa Senators';

/**
 * Which printings exist for each Delta Reign card (TCGdex / TCGplayer, 2026-12-15): N regular, H holo, R reverse holo.
 * "HR" = a rare: holo as standard, plus a reverse holo. "H" = ex cards: one holo printing. Secret rares (#104+) have one printing.
 */
var PRINT_DELTA = '1:NR 2:NR 3:NR 4:NR 5:HR 6:NR 7:NR 8:NR 9:NR 10:NR 11:H 12:NR 13:NR 14:H 15:NR 16:NR 17:NR 18:NR 19:HR 20:NR 21:HR 22:NR 23:H 24:NR 25:NR 26:HR 27:NR 28:NR 29:H 30:NR 31:NR 32:NR 33:H 34:NR 35:NR 36:NR 37:NR 38:NR 39:NR 40:NR 41:NR 42:NR 43:NR 44:NR 45:HR 46:NR 47:H 48:NR 49:NR 50:NR 51:NR 52:HR 53:HR 54:NR 55:NR 56:NR 57:HR 58:NR 59:NR 60:NR 61:NR 62:NR 63:NR 64:NR 65:NR 66:NR 67:H 68:NR 69:H 70:NR 71:NR 72:NR 73:NR 74:NR 75:HR 76:NR 77:NR 78:NR 79:NR 80:NR 81:NR 82:HR 83:NR 84:H 85:NR 86:NR 87:NR 88:H 89:NR 90:NR 91:NR 92:NR 93:NR 94:N 95:N 96:N 97:N 98:N 99:N 100:NR 101:NR 102:NR 103:NR';
function printings_(str) {
  var o = {};
  str.split(' ').forEach(function (x) { var p = x.split(':'); o[p[0]] = p[1]; });
  return o;
}

function pokeList_(str, imgBase) {
  return str.split(';').map(function (s, i) {
    var p = s.split('/'), n = String(i + 1);
    return { number: n, name: p[0], rarity: RAR[p[1]] || p[1] || '', team: '',
      image: imgBase ? imgBase + ('00' + n).slice(-3) + '/low.webp' : '' };
  });
}

function hockeyList_() {
  var out = [], n = 0;
  UD_BASE.split(';').forEach(function (g) {
    var t = g.split(':');
    t[1].split(',').forEach(function (name) {
      out.push({ number: String(++n), name: name, rarity: 'Base', team: t[0], image: '' });
    });
  });
  out.push({ number: '199', name: 'Jack Eichel / Kyle Connor', rarity: 'Checklist', team: 'Vegas Golden Knights / Winnipeg Jets', image: '' });
  out.push({ number: '200', name: 'Cole Caufield / Auston Matthews', rarity: 'Checklist', team: 'Montreal Canadiens / Toronto Maple Leafs', image: '' });
  UD_YG.split(';').forEach(function (s, i) {
    var p = s.split('|');
    out.push({ number: String(201 + i), name: p[0], rarity: 'Young Guns', team: p[1], image: '' });
  });
  out.push({ number: '250', name: 'Anton Frondell / Porter Martone', rarity: 'Young Guns Checklist', team: 'Chicago Blackhawks / Philadelphia Flyers', image: '' });
  return out;
}

/** set_id -> full checklist rows. */
function checklists_() {
  var d30 = 'https://assets.tcgdex.net/en/me/30th/', dp = printings_(PRINT_DELTA);
  var mew = ['B', 'G', 'R'].map(function (l) {
    return { number: l, name: 'Mew (' + l + '/RGB)', rarity: 'Holo Rare', team: '', image: d30 + l + '/low.webp' };
  });
  return {
    'delta-reign': pokeList_(LIST_DELTA, 'https://assets.tcgdex.net/en/me/me06/').map(function (c) {
      c.printings = dp[c.number] || 'H';   // not listed = secret rare, one foil printing
      return c;
    }),
    '30th-celebration': pokeList_(LIST_30TH, d30).concat(mew),
    '30th-classic': pokeList_(LIST_30TH_CLASSIC, '').map(function (c) { c.rarity = 'Classic Collection'; return c; }),
    'ud-2026-27-s1': hockeyList_()
  };
}

/**
 * Raw and graded market prices (USD) used to start the "Grade?" list. Applied only to cards that have no value yet.
 * [set, number, raw, PSA 10, PSA 9]. Delta Reign: cardprice.com. Hockey: sportscardspro.com. Looked up 2026-11-29.
 */
var MARKET_DATE = '2026-11-29';
var MARKET = [
  ['delta-reign', '138', 300.00, 1741.74, ''], ['delta-reign', '141', 207.88, 1531.63, ''],
  ['delta-reign', '136', 99.36, 513.45, ''], ['delta-reign', '137', 32.57, 145.87, ''],
  ['delta-reign', '140', 31.42, 52.00, ''], ['delta-reign', '135', 28.39, 136.18, ''],
  ['delta-reign', '117', 21.76, 399.99, ''], ['delta-reign', '114', 20.58, 270.00, ''],
  ['delta-reign', '139', 18.01, 117.90, ''], ['delta-reign', '111', 17.04, 115.45, ''],
  ['delta-reign', '106', 14.85, 94.34, ''],
  ['ud-2026-27-s1', '249', 3.93, 48.90, 16.41], ['ud-2026-27-s1', '204', 1.41, 36.67, 12.26]
];
// PSA Value tier, USD per card, before shipping (checked November 2026). Change it in Settings.
var GRADE_FEE_USD = 39.99;
