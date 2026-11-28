/* Französisch A1 (Frankreich, fr-FR) – Engpass für Deutsche ist die Laut-Schrift-Zuordnung.
   Nomen immer mit un/une, weil l' und les das Genus verbergen. */
export default {
  code: 'fr', name: 'Französisch', native: 'Français', level: 'A1', tts: 'fr-FR', ttsAlt: ['fr-CA'],
  accents: 'é è ê à â ç ô î û ù ë ï œ',
  newPerDay: 4,
  intro: 'Viele Buchstaben am Wortende sind stumm. Die Nasale an, on, in sind die schwierigsten Laute für Deutsche.',
  units: [
    { id: 'bonjour', title: 'Hallo & Höflichkeit', grammar: 'aussprache', items: `
bonjour | guten Tag; hallo | ex: Bonjour, madame ! = Guten Tag (zu einer Frau)!
bonsoir | guten Abend
salut | hallo; tschüss (unter Freunden)
au revoir | auf Wiedersehen
à bientôt | bis bald
à demain | bis morgen
merci | danke
merci beaucoup | vielen Dank
de rien | gern geschehen
s'il vous plaît | bitte (gesiezt) | alt: s'il vous plait
s'il te plaît | bitte (geduzt) | alt: s'il te plait
pardon | Entschuldigung; Verzeihung
excusez-moi | entschuldigen Sie | alt: excusez moi
oui | ja
non | nein
d'accord | einverstanden; okay
Comment ça va ? | Wie geht's? | alt: comment ca va
Ça va bien. | Es geht mir gut. | alt: ca va bien; ça va bien
très bien | sehr gut | alt: tres bien
Comment tu t'appelles ? | Wie heißt du?
Je m'appelle … | Ich heiße … | ex: Je m'appelle Joel. = Ich heiße Joel.
enchanté / enchantée | freut mich (als Mann / als Frau)
Et toi ? | Und du?
Je ne comprends pas. | Ich verstehe nicht.
Vous pouvez répéter, s'il vous plaît ? | Können Sie das bitte wiederholen?
plus lentement, s'il vous plaît | langsamer, bitte
Je ne sais pas. | Ich weiß nicht.
` },
    { id: 'etre', title: 'Ich & du – être', grammar: 'etre', items: `
je | ich | n: vor Vokal: j' (j'habite)
tu | du
il | er
elle | sie (Singular)
on | man; wir (umgangssprachlich) | n: Verb wie bei il: on est
nous | wir
vous | ihr; Sie (Höflichkeitsform)
ils / elles | sie (Plural)
être | sein
je suis | ich bin | ex: Je suis allemand. = Ich bin Deutscher.
tu es | du bist
il est | er ist | n: elle est = sie ist
nous sommes | wir sind
vous êtes | ihr seid; Sie sind | alt: vous etes
ils sont | sie sind | n: s wie stimmloses s – ils ont (sie haben) klingt mit stimmhaftem s
allemand / allemande | deutsch; Deutscher / Deutsche | n: Nationalität klein geschrieben
français / française | französisch; Franzose / Französin | alt: francais; francaise
Tu es d'où ? | Woher kommst du? | alt: tu es d'ou
Je viens d'Allemagne. | Ich komme aus Deutschland.
J'habite à Berlin. | Ich wohne in Berlin. | alt: j'habite a berlin
un étudiant | ein Student | n: une étudiante = eine Studentin
un médecin | ein Arzt | n: auch für Frauen: Elle est médecin.
un serveur | ein Kellner | n: une serveuse = eine Kellnerin
Tu fais quoi dans la vie ? | Was machst du beruflich?
aussi | auch
` },
    { id: 'num', title: 'Zahlen 0–20', grp: 'zahlen', items: `
zéro | null | alt: zero
un | eins | n: une vor femininen Nomen
deux | zwei | n: x stumm: [dö]
trois | drei
quatre | vier
cinq | fünf | n: q wird gesprochen: [sɛ̃k]
six | sechs | n: allein: [sis]; vor Konsonant: [si]
sept | sieben | n: p stumm: [sɛt]
huit | acht | n: h stumm, t gesprochen
neuf | neun
dix | zehn
onze | elf
douze | zwölf
treize | dreizehn
quatorze | vierzehn
quinze | fünfzehn
seize | sechzehn
dix-sept | siebzehn | alt: dix sept
dix-huit | achtzehn | alt: dix huit
dix-neuf | neunzehn | alt: dix neuf
vingt | zwanzig | n: gt stumm: [vɛ̃]
` },
    { id: 'famille', title: 'Familie & Menschen', grammar: 'genre', items: `
une famille | eine Familie
un père | ein Vater | alt: un pere
une mère | eine Mutter | alt: une mere
les parents | die Eltern | g: pl
un frère | ein Bruder | alt: un frere
une sœur | eine Schwester | alt: une soeur
un fils | ein Sohn | n: [fis] – l stumm, s gesprochen
une fille | eine Tochter; ein Mädchen | n: ill wie „ij“: [fij]
un ami | ein Freund | n: une amie = eine Freundin (klingt gleich)
un copain | ein Kumpel; ein fester Freund | n: une copine = eine Kumpelin; feste Freundin
un homme | ein Mann; ein Mensch | n: h stumm
une femme | eine Frau; eine Ehefrau | n: [fam]
un mari | ein Ehemann
un enfant | ein Kind | n: Liaison: un‿enfant [ɛ̃nɑ̃fɑ̃]
un garçon | ein Junge | alt: un garcon
les gens | die Leute | g: pl
une maison | ein Haus
un appartement | eine Wohnung
une voiture | ein Auto
un chien | ein Hund
un chat | eine Katze; ein Kater | n: t stumm: [ʃa]
` },
    { id: 'avoir', title: 'Haben & Alter – avoir', grammar: 'avoir', items: `
avoir | haben
j'ai | ich habe | ex: J'ai un frère. = Ich habe einen Bruder.
tu as | du hast
il a | er hat | n: elle a = sie hat
nous avons | wir haben
vous avez | ihr habt; Sie haben
ils ont | sie haben | n: Liaison mit stimmhaftem s: [ilzɔ̃] – ils sont: [ilsɔ̃]
Tu as quel âge ? | Wie alt bist du? | alt: tu as quel age
J'ai trente ans. | Ich bin dreißig Jahre alt. | w: je suis trente ans -> Alter mit avoir: j'ai … ans
avoir faim | Hunger haben
avoir soif | Durst haben
avoir froid | frieren
avoir chaud | schwitzen; warm haben
avoir besoin de | brauchen | ex: J'ai besoin d'aide. = Ich brauche Hilfe.
mon / ma / mes | mein / meine / meine (Plural) | n: mon vor maskulinen Nomen und vor Vokal: mon amie
ton / ta / tes | dein / deine / deine (Plural)
son / sa / ses | sein; ihr
trente | dreißig | grp: zehner
quarante | vierzig | grp: zehner
cinquante | fünfzig | grp: zehner
soixante | sechzig | grp: zehner | n: x wie s: [swasɑ̃t]
soixante-dix | siebzig (60 + 10) | grp: zehner | alt: soixante dix
quatre-vingts | achtzig (4 × 20) | grp: zehner | alt: quatre vingts; quatre-vingt
quatre-vingt-dix | neunzig (4 × 20 + 10) | grp: zehner | alt: quatre vingt dix
cent | hundert | grp: zehner
` },
    { id: 'verbes', title: 'Verben auf -er & Fragen', grammar: 'present', items: `
parler | sprechen | ex: Je parle un peu français. = Ich spreche ein bisschen Französisch.
aimer | mögen; lieben | ex: J'aime le café. = Ich mag Kaffee.
habiter | wohnen
travailler | arbeiten
manger | essen
regarder | (an)schauen | ex: Je regarde un film. = Ich schaue einen Film.
écouter | (zu)hören | alt: ecouter
chercher | suchen
jouer | spielen
étudier | studieren; lernen | alt: etudier
Je ne parle pas … | Ich spreche kein … | n: ne … pas umschließt das Verb
Est-ce que … ? | Frageeinleitung (ohne Übersetzung) | ex: Est-ce que tu parles anglais ? = Sprichst du Englisch?
qui ? | wer?
quoi ? | was? | n: am Satzanfang: Qu'est-ce que …?
Qu'est-ce que tu fais ? | Was machst du?
où ? | wo?; wohin? | n: mit Akzent – ou ohne Akzent heißt „oder“
quand ? | wann?
comment ? | wie?
combien ? | wie viel?
pourquoi ? | warum? | n: Antwort: parce que (weil)
` },
    { id: 'ville', title: 'In der Stadt – aller & il y a', grammar: 'aller', items: `
aller | gehen; fahren
je vais | ich gehe
tu vas | du gehst
il va | er geht | n: Ça va ? = Wie geht's? – wörtlich: Geht es?
nous allons | wir gehen
vous allez | ihr geht; Sie gehen
ils vont | sie gehen
Où est … ? | Wo ist …? | alt: ou est
Il y a … | Es gibt … | ex: Il y a une pharmacie près d'ici. = Es gibt eine Apotheke hier in der Nähe.
ici | hier
là-bas | dort (drüben) | alt: la-bas; là bas
près d'ici | hier in der Nähe | alt: pres d'ici
loin | weit (weg)
à droite | rechts | alt: a droite
à gauche | links | alt: a gauche
tout droit | geradeaus
une rue | eine Straße
une ville | eine Stadt | n: ll hier wie l: [vil]
une gare | ein Bahnhof
une banque | eine Bank
une pharmacie | eine Apotheke
les toilettes | die Toilette | g: pl | n: im Französischen Plural
un hôtel | ein Hotel | alt: un hotel
un supermarché | ein Supermarkt | alt: un supermarche
à Paris | in Paris; nach Paris | n: Städte mit à | alt: a paris
en France | in Frankreich; nach Frankreich | n: feminine Länder mit en
` },
    { id: 'cafe', title: 'Im Café & Essen', grammar: 'partitif', items: `
Je voudrais … | Ich hätte gern … | ex: Je voudrais un café, s'il vous plaît. = Ich hätte gern einen Kaffee, bitte.
Je prends … | Ich nehme …
L'addition, s'il vous plaît. | Die Rechnung, bitte.
C'est combien ? | Wie viel kostet das?
un café | ein Kaffee
un thé | ein Tee | alt: un the
de l'eau | (etwas) Wasser | g: f | n: l'eau ist feminin
une bière | ein Bier | alt: une biere
du vin | (etwas) Wein
du pain | (etwas) Brot
du fromage | (etwas) Käse
de la viande | (etwas) Fleisch
du poisson | (etwas) Fisch | n: ss stimmlos – le poison (Gift) hat stimmhaftes s!
un croissant | ein Croissant | cog
une pomme | ein Apfel
le petit-déjeuner | das Frühstück | alt: le petit déjeuner; le petit-dejeuner
le déjeuner | das Mittagessen | alt: le dejeuner
le dîner | das Abendessen | alt: le diner
C'est délicieux. | Das ist köstlich. | alt: c'est delicieux
je bois | ich trinke
Je n'ai pas de … | Ich habe kein(e) … | ex: Je n'ai pas de voiture. = Ich habe kein Auto.
beaucoup de | viel(e) | ex: beaucoup de gens = viele Leute
un peu de | ein bisschen
` },
    { id: 'jour', title: 'Alltag & Uhrzeit', grammar: 'irreguliers', items: `
je me lève | ich stehe auf | alt: je me leve | ex: Je me lève à sept heures. = Ich stehe um sieben auf.
je me douche | ich dusche
je fais | ich mache | ex: Je fais du sport. = Ich mache Sport.
je prends | ich nehme | ex: Je prends le bus. = Ich nehme den Bus.
je viens | ich komme
je peux | ich kann
je veux | ich will
Quelle heure est-il ? | Wie spät ist es? | alt: quelle heure est il
Il est deux heures. | Es ist zwei Uhr.
et demie | halb (… und dreißig) | ex: Il est trois heures et demie. = Es ist halb vier.
et quart | Viertel nach
moins le quart | Viertel vor
le matin | morgens; der Morgen
l'après-midi | nachmittags; der Nachmittag | alt: l'apres-midi; l'après midi
le soir | abends; der Abend
aujourd'hui | heute
demain | morgen
hier | gestern | ff | n: nicht „hier“ (= ici)
toujours | immer
souvent | oft
parfois | manchmal
jamais | nie | n: ne … jamais: Je ne bois jamais de café.
lundi | Montag | grp: tage
mardi | Dienstag | grp: tage
mercredi | Mittwoch | grp: tage
jeudi | Donnerstag | grp: tage
vendredi | Freitag | grp: tage
samedi | Samstag | grp: tage
dimanche | Sonntag | grp: tage
` },
    { id: 'projets', title: 'Pläne & Erlebtes', grammar: 'futur', items: `
Je vais partir. | Ich werde wegfahren. | n: aller + Infinitiv = nahe Zukunft
Qu'est-ce que tu vas faire ? | Was wirst du machen?
le week-end | das Wochenende | alt: le weekend
les vacances | der Urlaub; die Ferien | g: pl
la plage | der Strand
la mer | das Meer | n: la mère (Mutter) klingt gleich
la montagne | die Berge; der Berg
un train | ein Zug
un avion | ein Flugzeug
un billet | eine Fahrkarte; ein Geldschein
Il fait beau. | Das Wetter ist schön.
Il fait froid. | Es ist kalt.
Il pleut. | Es regnet.
J'ai mangé. | Ich habe gegessen. | alt: j'ai mange
J'ai vu … | Ich habe … gesehen | ex: J'ai vu un bon film. = Ich habe einen guten Film gesehen.
Je suis allé / Je suis allée | Ich bin gegangen (als Mann / als Frau) | alt: je suis alle; je suis allee
hier soir | gestern Abend
` },
    { id: 'faux', title: 'Vorsicht, falsche Freunde', items: `
une librairie | eine Buchhandlung | ff | n: Bibliothek = une bibliothèque
sensible | empfindlich; sensibel | n: vernünftig = raisonnable
une cave | ein Keller | ff
rester | bleiben | ff | n: nicht „rasten“ oder „Rest“
un car | ein Reisebus | ff | n: Auto = une voiture
la monnaie | das Kleingeld; die Währung | ff
attendre | warten | ff | n: teilnehmen = participer
la chance | das Glück | ff | n: Avoir de la chance = Glück haben
un collège | eine Mittelschule (11–15 Jahre) | ff | alt: un college
` },
  ],

  grammar: {
    aussprache: {
      title: 'Aussprache: stumme Buchstaben, Nasale, Liaison', unit: 'bonjour',
      explain: `Französisch schreibt mehr, als es spricht. Die wichtigsten Regeln:

**Stumme Endungen:** Konsonanten am Wortende sind meist stumm: petit [pti], grand [grɑ̃], trois [trwa]. Ausnahmen merkt man sich mit „CaReFuL“: c, r, f, l werden oft gesprochen (avec, bonjour, neuf, il). Auch die Verbendung -ent ist stumm: ils parlent [ilparl].

| Schreibung | Laut | Beispiel
| ou | u | vous, bonjour
| u | ü | tu, rue
| eu, œu | ö | deux, sœur
| oi | wa | trois, moi
| au, eau | o | eau, aussi
| ch | sch | chat
| gn | nj | montagne
| ç | s | français

**Nasale** – nichts „nachklingen“ lassen, kein ng!
- an / en → [ɑ̃] (vent, enfant)
- on → [ɔ̃] (bon, son)
- in / ain / ein → [ɛ̃] (vin, pain)

**Liaison:** Ein stummer Endkonsonant wird vor einem Vokal hörbar: les‿amis [lezami], vous‿avez [vuzave]. Daher unterscheiden sich **ils sont** [ilsɔ̃] und **ils ont** [ilzɔ̃] nur durch das s!

**Elision:** je, le, la, ne, de verlieren vor Vokal ihr e: j'ai, l'eau, c'est.`,
      examples: `
Bonjour, je m'appelle Léa. = Guten Tag, ich heiße Léa.
ils sont – ils ont = sie sind – sie haben
un vin blanc = ein Weißwein
`,
      ex: `
mc: Wie spricht man „petit“ aus? | [pti] – t am Ende stumm | opt: [petit]; [ptit] | h: Konsonanten am Ende sind meist stumm.
mc: Wie klingt „ou“ in „vous“? | wie deutsches u | opt: wie ü; wie au | h: ou = u, u = ü
mc: Wie klingt „oi“ in „trois“? | wa | opt: oi wie „Heu“; o-i getrennt | h: oi = wa
mc: Was heißt „ils ont“? | sie haben | opt: sie sind | h: ils ont mit stimmhaftem s = sie haben. ils sont = sie sind.
mc: Wie spricht man „ils parlent“? | [ilparl] – -ent stumm | opt: [ilparlɑ̃]; [ilparlent] | h: Die Verbendung -ent ist immer stumm.
mc: Welches Wort hat einen Nasal wie „on“? | bon | opt: bonne; bonheur | h: bon endet auf -on. In bonne folgt ein Vokal – kein Nasal.
`,
    },
    etre: {
      title: 'être – sein, tu oder vous?', unit: 'etre',
      explain: `**être** ist unregelmäßig:

| Person | être
| je | suis
| tu | es
| il / elle / on | est
| nous | sommes
| vous | êtes
| ils / elles | sont

**tu oder vous?** tu für Freunde, Familie, Kinder. vous für Fremde, Höflichkeit – und für mehrere Personen (ihr).

**on** ist im Alltag das normale Wort für „wir“: On va au cinéma ? = Gehen wir ins Kino? Das Verb steht dann in der 3. Person Singular.

Berufe ohne Artikel: Je suis médecin.`,
      examples: `
Je suis allemand. = Ich bin Deutscher.
Vous êtes français ? = Sind Sie Franzose?
On est en retard. = Wir sind spät dran.
Elle est médecin. = Sie ist Ärztin.
`,
      ex: `
type: Je ___ allemand. | suis | de: Ich bin Deutscher. | h: je → suis
type: Tu ___ d'où ? | es | de: Woher kommst du? | h: tu → es
type: Nous ___ amis. | sommes | de: Wir sind Freunde. | h: nous → sommes
type: Vous ___ française ? | êtes | de: Sind Sie Französin? | h: vous → êtes | w: etes -> Fast – êtes hat einen Zirkumflex.
type: Ils ___ à Paris. | sont | de: Sie sind in Paris. | h: ils → sont | w: ont -> ont = haben. sein = sont.
mc: Wir gehen ins Kino? (umgangssprachlich) | On va au cinéma ? | opt: Nous va au cinéma ?; On allons au cinéma ? | h: on + 3. Person Singular
mc: Sie ist Ärztin. | Elle est médecin. | opt: Elle est une médecin.; Elle a médecin. | h: Beruf ohne Artikel
tiles: Ich bin Studentin. | Je suis étudiante. | opt: es étudiant
`,
    },
    genre: {
      title: 'Genus, Artikel & Plural', unit: 'famille',
      explain: `Jedes Nomen ist **maskulin** oder **feminin** – oft anders als im Deutschen (le soleil, la lune).

| | maskulin | feminin | Plural
| bestimmt | le (l') | la (l') | les
| unbestimmt | un | une | des

Vor Vokal und stummem h werden le und la zu **l'** – dann hört man das Genus nicht mehr. Darum lernst du Nomen hier mit **un / une**.

**Plural:** meist + s, das man nicht hört: un ami → des amis. Den Plural erkennt man am Artikel: le livre [lə] ↔ les livres [le].

**Faustregeln** (mit Ausnahmen): -tion, -té, -ette, -ure sind meist feminin; -ment, -age, -eau meist maskulin.`,
      examples: `
un chat – des chats = eine Katze – Katzen
le livre – les livres = das Buch – die Bücher
l'enfant = das Kind
`,
      ex: `
mc: ___ maison | une | opt: un | de: ein Haus | h: la maison – feminin
mc: ___ chien | un | opt: une | de: ein Hund | h: le chien – maskulin
mc: ___ voiture | une | opt: un | de: ein Auto | h: la voiture – feminin
mc: ___ appartement | un | opt: une | de: eine Wohnung | h: -ment ist meist maskulin.
type: un ami → Plural: ___ amis | des | h: Unbestimmter Plural: des
type: le livre → Plural: ___ livres | les | h: Bestimmter Plural: les
mc: Was hört man beim Plural „les chats“? | Nur der Artikel ändert sich hörbar. | opt: Das s am Ende.; Nichts ändert sich. | h: Das Plural-s ist stumm, les [le] klingt anders als le [lə].
`,
    },
    avoir: {
      title: 'avoir – haben, Alter, Possessiva', unit: 'avoir',
      explain: `**avoir** ist eines der wichtigsten Verben – auch als Hilfsverb für die Vergangenheit.

| Person | avoir
| j' | ai
| tu | as
| il / elle / on | a
| nous | avons
| vous | avez
| ils / elles | ont

**Alter** mit avoir: J'ai 30 ans. (Nicht: je suis 30 ans.)
Ebenso: avoir faim, avoir soif, avoir froid, avoir chaud, avoir besoin de.

**Possessiva** richten sich nach dem Besitz:

| | maskulin | feminin | Plural
| mein | mon | ma | mes
| dein | ton | ta | tes
| sein/ihr | son | sa | ses

Vor Vokal immer mon/ton/son: mon amie.`,
      examples: `
J'ai deux enfants. = Ich habe zwei Kinder.
Tu as quel âge ? = Wie alt bist du?
J'ai faim ! = Ich habe Hunger!
C'est ma sœur. = Das ist meine Schwester.
`,
      ex: `
type: J'___ trente ans. | ai | de: Ich bin dreißig. | h: Alter mit avoir: j'ai
type: Tu ___ un chien ? | as | de: Hast du einen Hund? | h: tu → as
type: Nous ___ faim. | avons | de: Wir haben Hunger. | h: nous → avons
type: Ils ___ deux enfants. | ont | de: Sie haben zwei Kinder. | h: ils → ont | w: sont -> sont = sind. haben = ont.
mc: Ich bin 25. | J'ai vingt-cinq ans. | opt: Je suis vingt-cinq ans.; J'ai vingt-cinq. | h: avoir + ans
mc: meine Schwester | ma sœur | opt: mon sœur; mes sœur | h: sœur ist feminin → ma
mc: meine Freundin (amie) | mon amie | opt: ma amie; mes amie | h: Vor Vokal mon, auch bei femininen Nomen.
tiles: Ich habe Durst. | J'ai soif. | opt: suis faim
`,
    },
    present: {
      title: 'Verben auf -er, Verneinung, Fragen', unit: 'verbes',
      explain: `Rund 90 % der Verben enden auf **-er** und sind regelmäßig:

| Person | parler | Aussprache
| je | parle | [parl]
| tu | parles | [parl]
| il / elle / on | parle | [parl]
| nous | parlons | [parlɔ̃]
| vous | parlez | [parle]
| ils / elles | parlent | [parl]

Vier der sechs Formen klingen gleich – die Endungen -e, -es, -ent sind stumm.

**Verneinung:** ne … pas umschließt das Verb: Je **ne** parle **pas** russe. Vor Vokal: Je **n'**aime **pas** …

**Fragen** – drei Wege:
- nur Intonation: Tu parles anglais ↗?
- Est-ce que tu parles anglais ?
- Fragewort: Où habites-tu ? / Tu habites où ?`,
      examples: `
J'habite à Hambourg. = Ich wohne in Hamburg.
Nous parlons français. = Wir sprechen Französisch.
Je n'aime pas le thé. = Ich mag keinen Tee.
Est-ce que tu travailles demain ? = Arbeitest du morgen?
`,
      ex: `
type: Je ___ un peu français. (parler) | parle | de: Ich spreche ein bisschen Französisch. | h: je → -e
type: Nous ___ à Berlin. (habiter) | habitons | de: Wir wohnen in Berlin. | h: nous → -ons
type: Vous ___ le café ? (aimer) | aimez | de: Mögen Sie Kaffee? | h: vous → -ez
type: Ils ___ beaucoup. (travailler) | travaillent | de: Sie arbeiten viel. | h: ils → -ent (stumm)
type: Je ___ parle pas russe. | ne | de: Ich spreche kein Russisch. | h: ne … pas
mc: Ich mag keinen Tee. | Je n'aime pas le thé. | opt: Je ne aime pas le thé.; Je n'aime le thé pas. | h: ne → n' vor Vokal, pas direkt nach dem Verb
mc: Sprichst du Englisch? | Est-ce que tu parles anglais ? | opt: Est-ce que parles-tu anglais ?; Est-ce tu parles anglais ? | h: Est-ce que + normaler Satz
tiles: Wo wohnst du? | Tu habites où ? | opt: es qui
`,
    },
    aller: {
      title: 'aller, il y a & Präpositionen bei Orten', unit: 'ville',
      explain: `**aller** (gehen, fahren) ist unregelmäßig:

| Person | aller
| je | vais
| tu | vas
| il / elle / on | va
| nous | allons
| vous | allez
| ils / elles | vont

**à + le = au**, **à + les = aux**: Je vais **au** cinéma, **aux** toilettes. (à la und à l' bleiben.)

**il y a** = es gibt: Il y a un café ici.

**Orte:**
- Städte: **à** Paris, à Berlin
- feminine Länder (meist auf -e): **en** France, en Allemagne
- maskuline Länder: **au** Canada, au Japon
- Plural-Länder: **aux** États-Unis`,
      examples: `
Je vais à la gare. = Ich gehe zum Bahnhof.
On va au restaurant ? = Gehen wir ins Restaurant?
Il y a une banque près d'ici ? = Gibt es hier in der Nähe eine Bank?
J'habite en Allemagne. = Ich wohne in Deutschland.
`,
      ex: `
type: Je ___ à la gare. (aller) | vais | de: Ich gehe zum Bahnhof. | h: je → vais
type: Nous ___ au cinéma. (aller) | allons | de: Wir gehen ins Kino. | h: nous → allons
type: Ils ___ en France. (aller) | vont | de: Sie fahren nach Frankreich. | h: ils → vont
type: Je vais ___ cinéma. | au | de: Ich gehe ins Kino. | h: à + le = au | w: a le -> à + le wird zu au. | w: à le -> à + le wird zu au.
mc: Ich wohne in Deutschland. | J'habite en Allemagne. | opt: J'habite à Allemagne.; J'habite au Allemagne. | h: Feminine Länder: en
mc: Ich wohne in Paris. | J'habite à Paris. | opt: J'habite en Paris.; J'habite au Paris. | h: Städte: à
tiles: Gibt es hier eine Apotheke? | Il y a une pharmacie ici ? | opt: est un
`,
    },
    partitif: {
      title: 'Teilungsartikel: du, de la, des', unit: 'cafe',
      explain: `Bei Dingen, die man nicht zählt (Brot, Wasser, Mut), steht im Französischen ein **Teilungsartikel** – im Deutschen steht nichts.

| | Form | Beispiel
| maskulin | du | du pain (Brot)
| feminin | de la | de la viande (Fleisch)
| vor Vokal | de l' | de l'eau (Wasser)
| Plural | des | des fruits (Obst)

**Nach Verneinung und Mengen** wird alles zu **de / d'**:
- Je **ne** mange **pas de** viande.
- **beaucoup de** pain, **un peu d'**eau, **un kilo de** pommes

Aber nach aimer, adorer, détester steht der bestimmte Artikel: J'aime **le** café.`,
      examples: `
Je voudrais du pain, s'il vous plaît. = Ich hätte gern Brot, bitte.
Tu bois de l'eau ? = Trinkst du Wasser?
Je n'ai pas de voiture. = Ich habe kein Auto.
J'aime le fromage. = Ich mag Käse.
`,
      ex: `
type: Je mange ___ pain. | du | de: Ich esse Brot. | h: le pain → du
type: Tu veux ___ viande ? | de la | de: Willst du Fleisch? | h: la viande → de la
type: Je bois ___ eau. | de l' | de: Ich trinke Wasser. | h: vor Vokal → de l'
type: Je ne mange pas ___ viande. | de | de: Ich esse kein Fleisch. | h: nach Verneinung → de | w: de la -> Nach ne … pas wird de la zu de.
mc: Ich mag Käse. | J'aime le fromage. | opt: J'aime du fromage.; J'aime de fromage. | h: Nach aimer steht le/la/les.
mc: viel Kaffee | beaucoup de café | opt: beaucoup du café; beaucoup café | h: Mengen + de
tiles: Ich hätte gern Wasser. | Je voudrais de l'eau. | opt: du la
`,
    },
    irreguliers: {
      title: 'Wichtige unregelmäßige Verben & reflexive Verben', unit: 'jour',
      explain: `Diese Verben braucht man ständig:

| | faire | prendre | venir | pouvoir | vouloir
| je | fais | prends | viens | peux | veux
| tu | fais | prends | viens | peux | veux
| il/elle | fait | prend | vient | peut | veut
| nous | faisons | prenons | venons | pouvons | voulons
| vous | faites | prenez | venez | pouvez | voulez
| ils/elles | font | prennent | viennent | peuvent | veulent

Nach pouvoir und vouloir folgt der Infinitiv: Je peux venir. Je veux manger.

**Reflexive Verben** tragen ein Pronomen: je **me** lève, tu **te** lèves, il **se** lève, nous **nous** levons, vous **vous** levez, ils **se** lèvent.`,
      examples: `
Qu'est-ce que tu fais ce soir ? = Was machst du heute Abend?
Je prends le métro. = Ich nehme die U-Bahn.
Tu viens avec nous ? = Kommst du mit?
Je me lève à six heures. = Ich stehe um sechs auf.
`,
      ex: `
type: Qu'est-ce que tu ___ ? (faire) | fais | de: Was machst du? | h: tu → fais
type: Nous ___ le bus. (prendre) | prenons | de: Wir nehmen den Bus. | h: nous → prenons
type: Ils ___ demain. (venir) | viennent | de: Sie kommen morgen. | h: ils → viennent
type: Je ___ venir. (pouvoir) | peux | de: Ich kann kommen. | h: je → peux
type: Vous ___ un café ? (vouloir) | voulez | de: Möchten Sie einen Kaffee? | h: vous → voulez
type: Je ___ lève à sept heures. | me | de: Ich stehe um sieben auf. | h: je → me
mc: Was machen sie? | Qu'est-ce qu'ils font ? | opt: Qu'est-ce qu'ils faisent ?; Qu'est-ce qu'ils fait ? | h: ils → font
tiles: Ich will schlafen. | Je veux dormir. | opt: peux dors
`,
    },
    futur: {
      title: 'Nahe Zukunft & passé composé', unit: 'projets',
      explain: `**Nahe Zukunft (futur proche):** aller + Infinitiv – wie „ich werde …“:
Je **vais partir**. Qu'est-ce que tu **vas faire** ?

**Vergangenheit (passé composé):** avoir + Partizip.
-er-Verben: Partizip auf **-é**: manger → mangé, parler → parlé.
Unregelmäßig: faire → fait, prendre → pris, voir → vu, boire → bu.

J'**ai mangé**. Tu **as vu** le film ?

**Mit être** bilden die Vergangenheit vor allem Bewegungsverben (aller, venir, partir, arriver, rester …) und alle reflexiven Verben. Das Partizip passt sich dann an: Je suis allé (Mann) / Je suis allé**e** (Frau).

Vorteil für Deutsche: Fast alle Verben, die im Deutschen „sein“ nehmen, nehmen auch im Französischen être. Dazu kommen alle reflexiven Verben: je me suis lavé = ich habe mich gewaschen.`,
      examples: `
Demain, je vais travailler. = Morgen werde ich arbeiten.
Hier, j'ai mangé au restaurant. = Gestern habe ich im Restaurant gegessen.
Elle est allée à Paris. = Sie ist nach Paris gefahren.
Tu as vu le film ? = Hast du den Film gesehen?
`,
      ex: `
type: Demain, je ___ partir. | vais | de: Morgen werde ich wegfahren. | h: aller + Infinitiv
type: Hier, j'ai ___ une pizza. (manger) | mangé | de: Gestern habe ich eine Pizza gegessen. | h: -er → -é | w: mange -> Fast – das Partizip hat einen Akzent: mangé.
type: Tu as ___ le film ? (voir) | vu | de: Hast du den Film gesehen? | h: voir → vu
type: Je ___ allé à Paris. | suis | de: Ich bin nach Paris gefahren. | h: aller bildet die Vergangenheit mit être. | w: ai -> aller nimmt être: je suis allé.
mc: Sie (Frau) ist gegangen. | Elle est allée. | opt: Elle a allé.; Elle est allé. | h: être + Partizip, angepasst: allée
mc: Was hast du gemacht? | Qu'est-ce que tu as fait ? | opt: Qu'est-ce que tu es fait ?; Qu'est-ce que tu as faisé ? | h: faire → fait, mit avoir
tiles: Was wirst du machen? | Qu'est-ce que tu vas faire ? | opt: fais as
`,
    },
  },

  texts: [
    { id: 't1', title: 'Bonjour, je suis Léa !', de: 'Léa stellt sich vor', after: 'etre', lines: `
Bonjour ! Je m'appelle Léa. = Hallo! Ich heiße Léa.
Je suis française, de Lyon. = Ich bin Französin, aus Lyon.
Je suis étudiante. = Ich bin Studentin.
Mon ami Lukas est allemand. = Mein Freund Lukas ist Deutscher.
Il habite à Berlin. = Er wohnt in Berlin.
Nous parlons français et allemand. = Wir sprechen Französisch und Deutsch.
Et toi, tu es d'où ? = Und du, woher kommst du?
`, q: `
D'où est Léa ? | de Lyon | opt: de Paris; de Berlin
Qui habite à Berlin ? | Lukas | opt: Léa; personne
Qu'est-ce que Léa fait ? | Elle est étudiante. | opt: Elle est médecin.; Elle est serveuse.
` },
    { id: 't2', title: 'Ma famille', de: 'Eine Familie', after: 'avoir', lines: `
J'ai une petite famille. = Ich habe eine kleine Familie.
J'ai un frère et une sœur. = Ich habe einen Bruder und eine Schwester.
Mon frère a vingt ans. = Mein Bruder ist zwanzig.
Ma sœur a un chat. = Meine Schwester hat eine Katze.
Mes parents habitent à Marseille. = Meine Eltern wohnen in Marseille.
Le week-end, nous mangeons ensemble. = Am Wochenende essen wir zusammen.
`, q: `
Combien de frères a-t-il ? | un | opt: deux; zéro
Qui a un chat ? | la sœur | opt: le frère; les parents
Où habitent les parents ? | à Marseille | opt: à Lyon; à Paris
` },
    { id: 't3', title: 'Au café', de: 'Im Café', after: 'cafe', lines: `
Serveur : Bonjour, qu'est-ce que vous prenez ? = Kellner: Guten Tag, was nehmen Sie?
Paul : Je voudrais un café, s'il vous plaît. = Paul: Ich hätte gern einen Kaffee, bitte.
Marie : Pour moi, un thé et un croissant. = Marie: Für mich einen Tee und ein Croissant.
Serveur : Et avec ça ? = Kellner: Sonst noch etwas?
Paul : C'est tout, merci. = Paul: Das ist alles, danke.
Paul : L'addition, s'il vous plaît. C'est combien ? = Paul: Die Rechnung, bitte. Wie viel macht das?
Serveur : Sept euros cinquante. = Kellner: Sieben Euro fünfzig.
`, q: `
Qu'est-ce que Marie prend ? | un thé et un croissant | opt: un café; une bière
Qu'est-ce que Paul prend ? | un café | opt: un thé; de l'eau
C'est combien ? | sept euros cinquante | opt: dix euros; cinq euros
` },
    { id: 't4', title: 'Une journée normale', de: 'Ein ganz normaler Tag', after: 'jour', lines: `
Je me lève à sept heures. = Ich stehe um sieben auf.
Je prends un café et du pain. = Ich nehme einen Kaffee und Brot.
Je travaille de neuf heures à cinq heures. = Ich arbeite von neun bis fünf.
Le soir, je fais du sport. = Abends mache ich Sport.
Parfois, je regarde un film. = Manchmal schaue ich einen Film.
Demain, je vais aller à la mer. = Morgen werde ich ans Meer fahren.
`, q: `
À quelle heure il se lève ? | à sept heures | opt: à neuf heures; à cinq heures
Qu'est-ce qu'il fait le soir ? | du sport | opt: la cuisine; rien
Où va-t-il demain ? | à la mer | opt: à la montagne; au travail
` },
  ],
  gloss: { et: 'und', de: 'von; aus', avec: 'mit', petite: 'klein', ensemble: 'zusammen', personne: 'niemand', tout: 'alles', 'ça': 'das', pour: 'für', moi: 'mich; mir', euros: 'Euro', cinquante: 'fünfzig', rien: 'nichts', cuisine: 'Küche; Kochen', travail: 'Arbeit', mangeons: 'essen (wir)', habitent: 'wohnen (sie)', prenez: 'nehmen (Sie)', parlons: 'sprechen (wir)', heures: 'Uhr; Stunden', neuf: 'neun', 'serveur': 'Kellner', le: 'der/das', la: 'die', les: 'die (Plural)' },

  pairs: `
vent (Wind) | vont (sie gehen) | an – on
lent (langsam) | long (lang) | an – on
banc (Bank) | bon (gut) | an – on
sans (ohne) | son (sein) | an – on
blanc (weiß) | blond (blond) | an – on
vin (Wein) | vent (Wind) | in – an
pain (Brot) | pont (Brücke) | in – on
bain (Bad) | bon (gut) | in – on
ils sont (sie sind) | ils ont (sie haben) | s – z (Liaison)
elles sont (sie sind) | elles ont (sie haben) | s – z (Liaison)
le livre (das Buch) | les livres (die Bücher) | le – les
le chat (die Katze) | les chats (die Katzen) | le – les
tu (du) | tout (alles) | u – ou
rue (Straße) | roue (Rad) | u – ou
vu (gesehen) | vous (Sie) | u – ou
dessus (oben) | dessous (unten) | u – ou
`,
};
