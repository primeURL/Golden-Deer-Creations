# Ramayana cast bible (preset -> who, look, when)

Keep every character the same across episodes. If a scene needs a variant, override options on the preset
(`PH.cast.sita(L, { veil: PH.C.yellow })`) and note it here so later episodes match.

## Ayodhya and Mithila
| preset | who | look | used in |
|---|---|---|---|
| `ram` | Ram | blue skin, 4-tier crown, yellow pitambar, red stole, quiver | Bal Kand, Ayodhya Kand (court), coronation |
| `ram_child` | young Ram (and brothers with colour overrides) | child build, small crown | birth, gurukul, Tataka |
| `ram_exile` | Ram in the forest | jata, bark cloth, quiver | Aranya, Kishkindha, Sundar, Yuddh Kand |
| `sita` | Sita | red ghagra, green choli, orange odhni, small crown | swayamvar, Ayodhya |
| `sita_exile` | Sita in the forest / Ashok Vatika | ochre-brown, saffron odhni | exile, Ashok Vatika |
| `lakshman` / `lakshman_exile` | Lakshman | fair, red dhoti, yellow stole, quiver / bark | everywhere with Ram |
| `bharat` / `bharat_ascetic` | Bharat | orange dhoti / bark, jata (rules from Nandigram) | Chitrakoot, paduka |
| `shatrughna`, `urmila` | | green dhoti / pink ghagra | |
| `dashrath` | King Dashrath | heavy, white beard, 5-tier crown, green jama | throne, Kaikeyi's boons, death |
| `kaushalya`, `kaikeyi`, `sumitra` | queens | green / purple / orange ghagra, crowns | |
| `manthara` | Manthara | hunched, brown, grey veil | plotting with Kaikeyi |
| `janak` | King Janak | white beard, crown, cream dhoti | swayamvar |
| `vishwamitra`, `vasishtha`, `valmiki`, `agastya`, `sage` | sages | white jata and beard, saffron/cream | |
| `shabari` | Shabari | old, brown, white veil (+ `props.fruits()`) | the berries |
| `guha`, `kevat` | the Nishad king, the boatman | dark skin, turban, white dhoti (+ `S.boat`) | crossing the Ganga |

## Kishkindha
| preset | who | look |
|---|---|---|
| `hanuman` | Hanuman | sindoor-orange, monkey face, crown, red dhoti, tail (+ `props.mace()`, `props.mountain()`, `props.ring()`) |
| `sugriv`, `vali`, `angad` | vanara royals | brown / gold, crowns, tails |
| `vanara` | army | brown, green dhoti, no crown (vary `dhoti`, `skin`, `seed`) |
| `jambavan` | Jambavan | bear, heavy, small crown |

## Lanka
| preset | who | look |
|---|---|---|
| `ravan` | Ravan | dark green, ten heads, 5-tier gold crown, red dhoti, garland. Give him the biggest scale in Lanka |
| `ravan_sadhu` | Ravan disguised as a sage | for Sita haran |
| `kumbhakaran` | Kumbhakaran | brown giant, horns, scale 1.4+ |
| `vibhishan` | Vibhishan | rakshasa skin but calm human face, tilak, yellow dhoti |
| `indrajit` | Meghnad | slate-blue, armour, quiver |
| `mandodari`, `trijata` | queens and guards of Lanka | |
| `surpanakha` | Surpanakha | demon face, wild hair, green skirt |
| `mareech` + `beasts.deer` | Maricha and the golden deer | |
| `rakshasa` | army | horns, fangs; vary skin |

## Animals and objects
`beasts.deer` (golden deer), `beasts.bird({kind:'jatayu'})` (Jatayu), `beasts.horse` (chariots, Ashwamedha),
`beasts.elephant({howdah:true})` (royal processions), `props.pinaka` (Shiva's bow), `props.paduka` (Ram's sandals),
`props.ring` (the signet ring), `props.mountain` (Dronagiri), `S.bridge` (Ram Setu), `S.lanka`, `S.fire` (Lanka dahan),
`S.yajna` (Putrakameshti, Agni pariksha).

## Story order (for planning a series from the beginning)
Bal Kand: Ayodhya, Dashrath's yajna, the birth, gurukul, Vishwamitra, Tataka, Ahalya, Shiv dhanush, the weddings.
Ayodhya Kand: coronation plan, Manthara, Kaikeyi's two boons, exile, Dashrath's death, Bharat and the paduka.
Aranya Kand: Chitrakoot, Surpanakha, the golden deer, Sita haran, Jatayu, Shabari.
Kishkindha Kand: Hanuman meets Ram, Sugriv and Vali, the search. Sundar Kand: the leap, Ashok Vatika, the ring,
Lanka dahan. Yuddh Kand: Ram Setu, Angad, Kumbhakaran, Lakshman's shakti and Sanjeevani, Ravan vadh, Agni pariksha,
return to Ayodhya, coronation. (Uttar Kand only if the user asks.)
