# Valmiki Ramayana → Phad series: master index

Source: Gita Press *Shrimad Valmikiya Ramayan* (Hindi translation, 2,406 pages), as shown on veducation.world
(page images at `media.veducation.world/converted-jpg/650ac5d2e25bd51f93dc77f8/<page>.jpg`).
Built 2026-12-04 from the site's chapter tree (`tree.json`) and the book's own विषय-सूची (pages 15-52, saved in `pages/`).

## The rule
Every sarga is in exactly one episode, and every episode is a **complete story** (start, turn, ending + a hook into
the next), however many sargas that takes. `python3 check.py` proves it: 645 sargas + 3 prakshipt sargas, nothing
missing, nothing twice, 145 episodes in order
(E01 is split into E01A and E01B, so from E02 on the public episode number is the ID number plus one).

| Kand | Sargas | Episodes | File |
|---|---|---|---|
| Path-vidhi + Mahatmya | 5 adhyay | P01-P02 (prologue special) | `kand-0-mahatmya.md` |
| Bal | 77 | E01A, E01B, E02-E22 | `kand-1-bal.md` |
| Ayodhya | 119 | E23-E42 | `kand-2-ayodhya.md` |
| Aranya | 75 (+1 prakshipt) | E43-E60 | `kand-3-aranya.md` |
| Kishkindha | 67 | E61-E74 | `kand-4-kishkindha.md` |
| Sundar | 68 | E75-E87 | `kand-5-sundar.md` |
| Yuddh | 128 | E88-E115 | `kand-6-yuddh.md` |
| Uttar | 111 (+2 prakshipt) | E116-E144 | `kand-7-uttar.md` |

Each episode entry has: title (Hinglish), sargas, book pages, the story in one paragraph, every sarga's content
(from the Gita Press contents), Shorts ideas, and notes (sensitive scenes, links to other episodes, "Valmiki vs popular
version" differences). 56 Shorts ideas are marked across the kands.

## Before scripting an episode
The contents give each sarga's subject. Before writing narration, read that episode's full pages (the page range is on
the entry; fetch the JPGs into `pages/`) so every event, name and line in the episode comes from the text.
Sensitive episodes flagged for a talk with the user first: E112 (Agni pariksha), E128 (Sita tyag), E136 (Shambuk),
E141 (Sita's oath), and anything with violence against women (E123, E137): tell, don't show.

## All episodes
| # | Kand | Sargas | Title |
|---|---|---|---|
| E01A | बालकाण्ड | 1 | Aisa kaun hai? |
| E01B | बालकाण्ड | 2-4 | Pehla shlok |
| E02 | बालकाण्ड | 5-8 | Ayodhya ka raja, jiska koi beta nahi |
| E03 | बालकाण्ड | 9-11 | Rishyashringa aur Shanta |
| E04 | बालकाण्ड | 12-14 | Ashwamedh mahayagya |
| E05 | बालकाण्ड | 15-18 | Ram janm |
| E06 | बालकाण्ड | 19-22 | Vishwamitra ki maang |
| E07 | बालकाण्ड | 23-26 | Tataka |
| E08 | बालकाण्ड | 27-30 | Divyastra aur Siddhashram |
| E09 | बालकाण्ड | 31-34 | Mithila ki raah: sau kubdi raajkumariyan |
| E10 | बालकाण्ड | 35-37 | Ganga aur Kartikeya |
| E11 | बालकाण्ड | 38-41 | Sagar ke saath hazaar putra |
| E12 | बालकाण्ड | 42-44 | Bhagirath: Ganga dharti par |
| E13 | बालकाण्ड | 45-47 | Samudra manthan aur Diti ka badla |
| E14 | बालकाण्ड | 48-49 | Ahalya |
| E15 | बालकाण्ड | 50-54 | Janak ki sabha aur Kamdhenu ka yuddh |
| E16 | बालकाण्ड | 55-56 | Brahmadand ke saamne |
| E17 | बालकाण्ड | 57-60 | Trishanku ka swarg |
| E18 | बालकाण्ड | 61-62 | Shunahshep |
| E19 | बालकाण्ड | 63-65 | Menaka, Rambha aur Brahmarshi |
| E20 | बालकाण्ड | 66-67 | Shiv dhanush |
| E21 | बालकाण्ड | 68-73 | Chaar bhaiyon ka vivah |
| E22 | बालकाण्ड | 74-77 | Parshuram |
| E23 | अयोध्याकाण्ड | 1-6 | Kal Ram raja banenge |
| E24 | अयोध्याकाण्ड | 7-9 | Manthara |
| E25 | अयोध्याकाण्ड | 10-14 | Do vardaan |
| E26 | अयोध्याकाण्ड | 15-19 | Ram ne vanvaas sweekar kiya |
| E27 | अयोध्याकाण्ड | 20-25 | Maa aur bhai |
| E28 | अयोध्याकाण्ड | 26-30 | Sita ki zid |
| E29 | अयोध्याकाण्ड | 31-36 | Sab daan, aur antim vida |
| E30 | अयोध्याकाण्ड | 37-41 | Valkal |
| E31 | अयोध्याकाण्ड | 42-48 | Tamsa ki raat |
| E32 | अयोध्याकाण्ड | 49-53 | Guha aur Ganga |
| E33 | अयोध्याकाण्ड | 54-56 | Chitrakoot |
| E34 | अयोध्याकाण्ड | 57-66 | Ek purana shaap: Dashrath ki mrityu |
| E35 | अयोध्याकाण्ड | 67-71 | Bharat ka bura sapna |
| E36 | अयोध्याकाण्ड | 72-78 | Bharat ka krodh |
| E37 | अयोध्याकाण्ड | 79-88 | Bharat chala Ram ko lene |
| E38 | अयोध्याकाण्ड | 89-93 | Bharadwaj ka divya bhoj |
| E39 | अयोध्याकाण्ड | 94-99 | Chitrakoot mein milan |
| E40 | अयोध्याकाण्ड | 100-104 | Pita nahi rahe |
| E41 | अयोध्याकाण्ड | 105-115 | Paduka |
| E42 | अयोध्याकाण्ड | 116-119 | Anasuya |
| E43 | अरण्यकाण्ड | 1-4 | Viradh |
| E44 | अरण्यकाण्ड | 5-10 | Rishiyon ki pukaar, Ram ki pratigya |
| E45 | अरण्यकाण्ड | 11-13 | Agastya |
| E46 | अरण्यकाण्ड | 14-16 | Panchvati aur Jatayu |
| E47 | अरण्यकाण्ड | 17-18 | Surpanakha |
| E48 | अरण्यकाण्ड | 19-24 | Chaudah aur chaudah hazaar |
| E49 | अरण्यकाण्ड | 25-30 | Akele Ram |
| E50 | अरण्यकाण्ड | 31-34 | Khabar Lanka pahunchi |
| E51 | अरण्यकाण्ड | 35-41 | Mareech ki chetavni |
| E52 | अरण्यकाण्ड | 42-45 | Swarna mrig |
| E53 | अरण्यकाण्ड | 46-49 | Sita haran |
| E54 | अरण्यकाण्ड | 50-51 | Jatayu |
| E55 | अरण्यकाण्ड | 52-56 | Lanka mein Sita |
| E56 | अरण्यकाण्ड | 57-63 | Khali kutiya |
| E57 | अरण्यकाण्ड | 64-66 | Ram ka krodh |
| E58 | अरण्यकाण्ड | 67-68 | Jatayu ki antim saans |
| E59 | अरण्यकाण्ड | 69-73 | Kabandh |
| E60 | अरण्यकाण्ड | 74-75 | Shabari |
| E61 | किष्किन्धाकाण्ड | 1-4 | Hanuman ki pehli mulakat |
| E62 | किष्किन्धाकाण्ड | 5-8 | Agni ke saamne dosti |
| E63 | किष्किन्धाकाण्ड | 9-11 | Do bhaiyon ka vair |
| E64 | किष्किन्धाकाण्ड | 12-14 | Saat saal ke ped aur haar |
| E65 | किष्किन्धाकाण्ड | 15-18 | Vali vadh |
| E66 | किष्किन्धाकाण्ड | 19-25 | Tara |
| E67 | किष्किन्धाकाण्ड | 26-30 | Barsaat ka intezaar |
| E68 | किष्किन्धाकाण्ड | 31-36 | Lakshman ka krodh |
| E69 | किष्किन्धाकाण्ड | 37-39 | Vanar sena |
| E70 | किष्किन्धाकाण्ड | 40-46 | Chaar dishaein aur ek anguthi |
| E71 | किष्किन्धाकाण्ड | 47-52 | Swayamprabha ki gufa |
| E72 | किष्किन्धाकाण्ड | 53-55 | Samudra kinare maut ka faisla |
| E73 | किष्किन्धाकाण्ड | 56-63 | Sampati |
| E74 | किष्किन्धाकाण्ड | 64-67 | Jambavan ne yaad dilaya |
| E75 | सुन्दरकाण्ड | 1 | Samudra langhan |
| E76 | सुन्दरकाण्ड | 2-4 | Lankini |
| E77 | सुन्दरकाण्ड | 5-12 | Raat bhar ki khoj |
| E78 | सुन्दरकाण्ड | 13-17 | Ashok Vatika mein Sita |
| E79 | सुन्दरकाण्ड | 18-22 | Do mahine |
| E80 | सुन्दरकाण्ड | 23-29 | Trijata ka sapna |
| E81 | सुन्दरकाण्ड | 30-35 | Ram ka doot |
| E82 | सुन्दरकाण्ड | 36-40 | Mudrika aur chudamani |
| E83 | सुन्दरकाण्ड | 41-47 | Ashok Vatika ka vidhwans |
| E84 | सुन्दरकाण्ड | 48-52 | Ravan ke darbaar mein Hanuman |
| E85 | सुन्दरकाण्ड | 53-56 | Lanka dahan |
| E86 | सुन्दरकाण्ड | 57-63 | Madhuvan |
| E87 | सुन्दरकाण्ड | 64-68 | "Dekhi Sita" |
| E88 | युद्धकाण्ड | 1-4 | Kooch: sena chali |
| E89 | युद्धकाण्ड | 5-8 | Ravan ki sabha |
| E90 | युद्धकाण्ड | 9-16 | Vibhishan ki salah |
| E91 | युद्धकाण्ड | 17-20 | Sharanagati |
| E92 | युद्धकाण्ड | 21-22 | Ram Setu |
| E93 | युद्धकाण्ड | 23-30 | Jasoos |
| E94 | युद्धकाण्ड | 31-36 | Maya ka sir |
| E95 | युद्धकाण्ड | 37-41 | Suvel parvat aur Angad |
| E96 | युद्धकाण्ड | 42-46 | Naagpaash |
| E97 | युद्धकाण्ड | 47-50 | Garud |
| E98 | युद्धकाण्ड | 51-58 | Char senapati |
| E99 | युद्धकाण्ड | 59 | Ravan pehli baar ran mein |
| E100 | युद्धकाण्ड | 60-64 | Kumbhakarna jaaga |
| E101 | युद्धकाण्ड | 65-68 | Kumbhakarna vadh |
| E102 | युद्धकाण्ड | 69-72 | Ravan ke bete |
| E103 | युद्धकाण्ड | 73-74 | Himalaya se aushadhi |
| E104 | युद्धकाण्ड | 75-79 | Lanka phir jali |
| E105 | युद्धकाण्ड | 80-84 | Maya Sita |
| E106 | युद्धकाण्ड | 85-91 | Indrajit vadh |
| E107 | युद्धकाण्ड | 92-98 | Ravan akela |
| E108 | युद्धकाण्ड | 99-101 | Lakshman ko shakti |
| E109 | युद्धकाण्ड | 102-106 | Aditya Hridayam |
| E110 | युद्धकाण्ड | 107-108 | Ravan vadh |
| E111 | युद्धकाण्ड | 109-111 | Ravan ki chita |
| E112 | युद्धकाण्ड | 112-118 | Agni pariksha |
| E113 | युद्धकाण्ड | 119-122 | Dashrath ka aashirvaad |
| E114 | युद्धकाण्ड | 123-126 | Pushpak se ghar wapsi |
| E115 | युद्धकाण्ड | 127-128 | Ram rajyabhishek |
| E116 | उत्तरकाण्ड | 1-5 | Ravan ke vansh ki jad |
| E117 | उत्तरकाण्ड | 6-8 | Jab Vishnu ne rakshason ko bhagaya |
| E118 | उत्तरकाण्ड | 9-11 | Ravan ka janm aur vardaan |
| E119 | उत्तरकाण्ड | 12-15 | Kuber ki haar |
| E120 | उत्तरकाण्ड | 16-19 | Shaap par shaap |
| E121 | उत्तरकाण्ड | 20-22 | Yamlok par hamla |
| E122 | उत्तरकाण्ड | 23-24 | Kalkeya, Varun, Surpanakha |
| E123 | उत्तरकाण्ड | 25-26 | Nalkuber ka shaap |
| E124 | उत्तरकाण्ड | 27-30 | Indra bandi: Meghnad bana Indrajit |
| E125 | उत्तरकाण्ड | 31-34 | Ravan ki haar: Sahasrarjun aur Vali |
| E126 | उत्तरकाण्ड | 35-36 | Hanuman ki kahani |
| E127 | उत्तरकाण्ड | 37-41 | Ram rajya |
| E128 | उत्तरकाण्ड | 42-48 | Sita ka tyag |
| E129 | उत्तरकाण्ड | 49-52 | Valmiki ka ashram |
| E130 | उत्तरकाण्ड | 53-57 | Nrig, Nimi aur Vasishtha |
| E131 | उत्तरकाण्ड | 58-59 | Yayati aur Puru |
| E132 | उत्तरकाण्ड | prakshipt | Kutte ka nyay |
| E133 | उत्तरकाण्ड | 60-66 | Shatrughna chale Madhupuri |
| E134 | उत्तरकाण्ड | 67-70 | Lavanasur vadh |
| E135 | उत्तरकाण्ड | 71-72 | Shatrughna ne suna Ramayan |
| E136 | उत्तरकाण्ड | 73-76 | Brahman ka beta aur Shambuk |
| E137 | उत्तरकाण्ड | 77-82 | Shwet aur Raja Danda |
| E138 | उत्तरकाण्ड | 83-86 | Vritrasur |
| E139 | उत्तरकाण्ड | 87-90 | Ila: ek mahina stri, ek mahina purush |
| E140 | उत्तरकाण्ड | 91-94 | Ashwamedh aur Luv-Kush ka gaan |
| E141 | उत्तरकाण्ड | 95-98 | Sita ki shapath |
| E142 | उत्तरकाण्ड | 99-102 | Sita ke baad |
| E143 | उत्तरकाण्ड | 103-106 | Kaal ka sandesh |
| E144 | उत्तरकाण्ड | 107-111 | Saryu |
