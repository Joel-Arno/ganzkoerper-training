/* Spanisch A1 (Spanien, es-ES) – Reihenfolge nach Instituto-Cervantes-A1-Rahmen:
   Höflichkeit → ser → Zahlen → Genus → tener → estar/hay → Café → gustar → Alltag → Pläne */
export default {
  code: 'es', name: 'Spanisch', native: 'Español', level: 'A1', tts: 'es-ES', ttsAlt: ['es-MX', 'es-US'],
  accents: 'á é í ó ú ñ ü ¿ ¡',
  newPerDay: 4,
  intro: 'Spanisch spricht man fast so, wie man es schreibt. Die größten Fallen für Deutsche: ei, ie, z, s und v.',
  units: [
    { id: 'hola', title: 'Hallo & Höflichkeit', grammar: 'aussprache', items: `
hola | hallo | ex: ¡Hola! ¿Qué tal? = Hallo! Wie geht's?
buenos días | guten Morgen; guten Tag | n: bis zum Mittagessen (ca. 14 Uhr)
buenas tardes | guten Tag; guten Abend | n: nach dem Mittagessen bis zum Dunkelwerden
buenas noches | guten Abend; gute Nacht
adiós | auf Wiedersehen; tschüss
hasta luego | bis später; tschüss | n: h ist stumm: [asta]
hasta mañana | bis morgen
por favor | bitte (Bitte um etwas)
gracias | danke
muchas gracias | vielen Dank
de nada | gern geschehen; bitte (Antwort auf danke)
perdón | Entschuldigung
lo siento | es tut mir leid
sí | ja | n: mit Akzent – si ohne Akzent heißt „wenn“
no | nein; nicht
vale | okay; in Ordnung | n: typisch für Spanien
¿Qué tal? | Wie geht's?
bien | gut | ex: Estoy bien, gracias. = Mir geht es gut, danke.
muy bien | sehr gut
¿Cómo te llamas? | Wie heißt du?
me llamo … | ich heiße … | ex: Me llamo Joel. = Ich heiße Joel.
encantado / encantada | freut mich (als Mann / als Frau)
¿Y tú? | Und du?
no entiendo | ich verstehe nicht
¿Puedes repetir, por favor? | Kannst du das bitte wiederholen?
más despacio, por favor | langsamer, bitte
no sé | ich weiß nicht | n: sé mit Akzent = ich weiß
` },
    { id: 'ser', title: 'Ich & du – ser', grammar: 'ser', items: `
yo | ich
tú | du | n: mit Akzent – tu ohne Akzent heißt „dein“
él | er | n: mit Akzent – el ohne Akzent ist der Artikel „der“
ella | sie (Singular)
usted | Sie (Höflichkeitsform, Singular) | n: Verb wie bei él/ella: usted es
nosotros / nosotras | wir
vosotros / vosotras | ihr | n: nur in Spanien; in Lateinamerika sagt man ustedes
ellos / ellas | sie (Plural)
ser | sein (Identität, Herkunft, Beruf)
soy | ich bin | ex: Soy de Alemania. = Ich bin aus Deutschland.
eres | du bist | ex: ¿Eres español? = Bist du Spanier?
es | er/sie ist; Sie sind
somos | wir sind
sois | ihr seid
son | sie sind; Sie sind (Plural)
alemán / alemana | deutsch; Deutscher / Deutsche | n: Nationalität klein geschrieben
español / española | spanisch; Spanier / Spanierin
¿De dónde eres? | Woher kommst du?
soy de … | ich bin aus … | ex: Soy de Berlín. = Ich bin aus Berlin.
el estudiante | der Student | n: la estudiante = die Studentin
el profesor | der Lehrer | n: la profesora = die Lehrerin
el médico | der Arzt | n: la médica = die Ärztin
el camarero | der Kellner | n: la camarera = die Kellnerin
¿A qué te dedicas? | Was machst du beruflich?
también | auch
` },
    { id: 'num', title: 'Zahlen 0–20', grp: 'zahlen', items: `
cero | null
uno | eins | n: vor Nomen: un (un café)
dos | zwei
tres | drei
cuatro | vier
cinco | fünf | n: c vor i/e wie englisches th: [θinko]
seis | sechs | n: ei wie „ej“, nicht wie deutsches „ai“
siete | sieben | n: ie wie „je“, nicht wie deutsches „i“
ocho | acht
nueve | neun
diez | zehn | n: z wie englisches th
once | elf
doce | zwölf
trece | dreizehn
catorce | vierzehn
quince | fünfzehn
dieciséis | sechzehn
diecisiete | siebzehn
dieciocho | achtzehn
diecinueve | neunzehn
veinte | zwanzig
` },
    { id: 'familia', title: 'Familie & Menschen', grammar: 'genus', items: `
la familia | die Familie
el padre | der Vater
la madre | die Mutter
los padres | die Eltern | n: auch: die Väter
el hermano | der Bruder
la hermana | die Schwester
el hijo | der Sohn
la hija | die Tochter
el amigo | der Freund
la amiga | die Freundin
el hombre | der Mann | n: h ist stumm
la mujer | die Frau
el niño | das Kind (Junge) | n: los niños = die Kinder
la niña | das Mädchen (Kind)
el chico | der Junge; der Typ
la chica | das Mädchen; die junge Frau
el novio | der feste Freund; der Bräutigam
la novia | die feste Freundin; die Braut
la gente | die Leute | n: Singular im Spanischen: la gente es simpática
el día | der Tag | n: Ausnahme: endet auf -a, ist aber maskulin
el problema | das Problem | n: Ausnahme: maskulin trotz -a
la mano | die Hand | n: Ausnahme: feminin trotz -o
la foto | das Foto | n: feminin (Kurzform von la fotografía)
` },
    { id: 'tener', title: 'Haben & Alter – tener', grammar: 'tener', items: `
tener | haben
tengo | ich habe | ex: Tengo dos hermanos. = Ich habe zwei Geschwister.
tienes | du hast
tiene | er/sie hat; Sie haben
tenemos | wir haben
tienen | sie haben; Sie haben (Plural)
¿Cuántos años tienes? | Wie alt bist du? | n: wörtlich: Wie viele Jahre hast du?
tengo treinta años | ich bin dreißig Jahre alt | w: soy treinta años -> Alter mit tener: tengo … años
tener hambre | Hunger haben
tener sed | Durst haben
tener frío | frieren; kalt haben
tener calor | schwitzen; heiß haben
tener prisa | es eilig haben
mi / mis | mein / meine (Plural) | ex: Mi casa es tu casa. = Mein Haus ist dein Haus.
tu / tus | dein / deine (Plural) | n: ohne Akzent (tú = du)
su / sus | sein; ihr; Ihr
nuestro / nuestra | unser / unsere
el perro | der Hund | n: rr gerollt – pero (aber) hat nur ein r
el gato | die Katze; der Kater
la casa | das Haus | ex: Estoy en casa. = Ich bin zu Hause.
el coche | das Auto | n: in Lateinamerika: el carro
treinta | dreißig | grp: zehner
cuarenta | vierzig | grp: zehner
cincuenta | fünfzig | grp: zehner
sesenta | sechzig | grp: zehner
setenta | siebzig | grp: zehner
ochenta | achtzig | grp: zehner
noventa | neunzig | grp: zehner
cien | hundert | grp: zehner
` },
    { id: 'donde', title: 'Wo? – estar & hay', grammar: 'estar', items: `
estar | sein (Ort, Zustand)
estoy | ich bin (Ort/Zustand) | ex: Estoy en Madrid. = Ich bin in Madrid.
estás | du bist (Ort/Zustand)
está | er/sie ist; Sie sind (Ort/Zustand) | n: mit Akzent – esta ohne Akzent heißt „diese“
estamos | wir sind (Ort/Zustand)
están | sie sind (Ort/Zustand)
¿Dónde está …? | Wo ist …? | ex: ¿Dónde está el baño? = Wo ist die Toilette?
hay | es gibt | n: h stumm: [ai] | ex: ¿Hay un banco por aquí? = Gibt es hier eine Bank?
aquí | hier
allí | dort
cerca | in der Nähe; nah
lejos | weit weg
a la derecha | rechts
a la izquierda | links
todo recto | geradeaus
al lado de | neben
la calle | die Straße | n: ll wie „j“: [kaje]
la ciudad | die Stadt
el banco | die Bank (Geld); die Sitzbank
la farmacia | die Apotheke
la estación | der Bahnhof
el baño | die Toilette; das Bad
el supermercado | der Supermarkt
¿Qué? | Was? | n: Fragewörter haben immer einen Akzent
¿Quién? | Wer?
¿Cuándo? | Wann?
¿Cómo? | Wie?
¿Cuánto? | Wie viel?
¿Por qué? | Warum? | n: porque (zusammen, ohne Akzent) = weil
` },
    { id: 'cafe', title: 'Im Café & Essen', grammar: 'presente', items: `
quiero … | ich möchte …; ich will … | ex: Quiero un café, por favor. = Ich möchte einen Kaffee, bitte.
¿Me pone …? | Bringen Sie mir …? | n: typisch für Spanien im Café/Bar
para mí … | für mich …
la cuenta, por favor | die Rechnung, bitte
¿Cuánto cuesta? | Wie viel kostet das?
un café con leche | ein Milchkaffee
un café solo | ein Espresso
el agua | das Wasser | g: f | n: feminin, aber el agua (wegen der Betonung auf a)
la cerveza | das Bier
el vino | der Wein | n: v wie b gesprochen: [bino]
el té | der Tee | n: mit Akzent – te ohne Akzent heißt „dich/dir“
el zumo | der Saft | n: in Lateinamerika: el jugo
la leche | die Milch
el pan | das Brot
el queso | der Käse | n: qu wie „k“
la carne | das Fleisch
el pescado | der Fisch (als Essen)
la fruta | das Obst
la manzana | der Apfel
el desayuno | das Frühstück
la comida | das Essen; das Mittagessen
la cena | das Abendessen
comer | essen | ex: Como a las dos. = Ich esse um zwei.
beber | trinken
hablar | sprechen | ex: Hablo un poco de español. = Ich spreche ein bisschen Spanisch.
vivir | wohnen; leben | ex: Vivo en Hamburgo. = Ich wohne in Hamburg.
trabajar | arbeiten
está muy rico | es ist sehr lecker
` },
    { id: 'gusta', title: 'Vorlieben – gustar', grammar: 'gustar', items: `
me gusta … | ich mag …; mir gefällt … | ex: Me gusta el café. = Ich mag Kaffee. | w: yo gusto -> gustar funktioniert umgekehrt: me gusta (wörtlich: mir gefällt)
me gustan … | ich mag … (mehrere Dinge) | ex: Me gustan los perros. = Ich mag Hunde.
¿Te gusta …? | Magst du …?
no me gusta … | ich mag … nicht
me encanta … | ich liebe …; ich finde … toll
a mí también | mir auch
a mí tampoco | mir auch nicht
mucho | viel; sehr
un poco | ein bisschen
leer | lesen
escuchar música | Musik hören
viajar | reisen
bailar | tanzen
cocinar | kochen
hacer deporte | Sport machen
el fútbol | der Fußball
la película | der Film
el libro | das Buch
la música | die Musik
prefiero … | ich bevorzuge …; lieber … | ex: Prefiero el té. = Ich trinke lieber Tee.
` },
    { id: 'dia', title: 'Alltag & Uhrzeit', grammar: 'irregulares', items: `
me levanto | ich stehe auf | ex: Me levanto a las siete. = Ich stehe um sieben auf.
me ducho | ich dusche
desayuno | ich frühstücke
vuelvo a casa | ich komme nach Hause zurück
me acuesto | ich gehe ins Bett
hago | ich mache | ex: ¿Qué haces? – Hago la compra. = Was machst du? – Ich kaufe ein.
salgo | ich gehe aus; ich gehe weg
puedo | ich kann
¿Qué hora es? | Wie spät ist es?
es la una | es ist ein Uhr
son las dos | es ist zwei Uhr
y media | halb (… und dreißig) | ex: Son las tres y media. = Es ist halb vier.
y cuarto | Viertel nach
menos cuarto | Viertel vor
por la mañana | morgens; am Vormittag
por la tarde | nachmittags
por la noche | abends; nachts
hoy | heute
mañana | morgen | n: la mañana = der Morgen
ayer | gestern
siempre | immer
a veces | manchmal
nunca | nie
el lunes | (am) Montag | grp: tage
el martes | (am) Dienstag | grp: tage
el miércoles | (am) Mittwoch | grp: tage
el jueves | (am) Donnerstag | grp: tage
el viernes | (am) Freitag | grp: tage
el sábado | (am) Samstag | grp: tage
el domingo | (am) Sonntag | grp: tage
` },
    { id: 'planes', title: 'Pläne & Reisen', grammar: 'ira', items: `
ir | gehen; fahren
voy | ich gehe; ich fahre | ex: Voy a Madrid. = Ich fahre nach Madrid.
vas | du gehst
va | er/sie geht
vamos | wir gehen; los geht's
van | sie gehen
voy a viajar | ich werde reisen | n: ir a + Infinitiv = nahe Zukunft
¿Qué vas a hacer? | Was wirst du machen?
el fin de semana | das Wochenende
las vacaciones | der Urlaub; die Ferien | n: immer Plural
el tren | der Zug
el avión | das Flugzeug
el autobús | der Bus
el billete | die Fahrkarte; der Geldschein | n: in Lateinamerika: el boleto
la playa | der Strand
el mar | das Meer
la montaña | der Berg; die Berge
hace calor | es ist heiß
hace frío | es ist kalt
hace sol | die Sonne scheint
llueve | es regnet
` },
    { id: 'falsos', title: 'Vorsicht, falsche Freunde', items: `
embarazada | schwanger | ff | n: nicht „verlegen“ (= avergonzado)
constipado | erkältet | ff | n: nicht „verstopft“
la librería | die Buchhandlung | ff | n: Bibliothek = la biblioteca
el gimnasio | das Fitnessstudio | ff | n: Gymnasium = el instituto
el regalo | das Geschenk | ff | n: Regal = la estantería
la firma | die Unterschrift | ff | n: Firma = la empresa
el vaso | das (Trink-)Glas | ff | n: Vase = el jarrón
el éxito | der Erfolg | ff | n: Ausgang = la salida
la carta | der Brief; die Speisekarte
actual | aktuell; derzeitig | cog
` },
  ],

  grammar: {
    aussprache: {
      title: 'Aussprache & Betonung', unit: 'hola',
      explain: `Spanisch wird sehr regelmäßig ausgesprochen. Die wichtigsten Regeln – und die Fallen für Deutsche:

| Schreibung | Aussprache | Beispiel
| ei / ey | „ej“, nicht „ai“ | seis, rey
| ie | „je“, nicht langes i | siete, bien
| z, c vor e/i | wie englisches th (Spanien) | diez, cinco
| s | immer stimmlos wie in „Bus“ | casa
| v | wie b | vino [bino]
| h | stumm | hola, hay
| j, g vor e/i | rauer ch-Laut wie in „Bach“ | jueves, gente
| ll, y | wie deutsches j | calle, yo
| ñ | „nj“ | mañana
| r / rr | r kurz getippt, rr gerollt | pero ↔ perro
| qu | k | queso

**Betonung:** Endet ein Wort auf Vokal, n oder s, liegt die Betonung auf der vorletzten Silbe (ca**sa**, **ha**blan). Sonst auf der letzten (ha**blar**, ciu**dad**). Ausnahmen tragen einen Akzent: ca**fé**, **mú**sica, autob**ús**.

**Fragen und Ausrufe** beginnen mit einem umgedrehten Zeichen: ¿Qué tal? ¡Hola!`,
      examples: `
¡Hola! ¿Qué tal? = Hallo! Wie geht's?
seis, siete, diez = sechs, sieben, zehn
pero – perro = aber – Hund
`,
      ex: `
mc: Wie spricht man „seis“ aus? | wie „sejs“ | opt: wie „sais“; wie „ses“; wie „ziis“ | h: ei klingt wie „ej“.
mc: Wie spricht man „hola“ aus? | ohne h: „ola“ | opt: mit h wie im Deutschen; mit ch wie „Bach“ | h: Das h ist im Spanischen immer stumm.
mc: Wo liegt die Betonung bei „hablan“? | HA-blan | opt: ha-BLAN | h: Endung auf n → vorletzte Silbe.
mc: Wo liegt die Betonung bei „ciudad“? | ciu-DAD | opt: CIU-dad | h: Endung auf Konsonant (außer n, s) → letzte Silbe.
mc: Welches Wort heißt „Hund“? | perro | opt: pero | h: rr wird gerollt: perro = Hund, pero = aber.
mc: Wie klingt das v in „vino“? | wie b | opt: wie f; wie w | h: b und v klingen im Spanischen gleich.
`,
    },
    ser: {
      title: 'ser – sein (Identität, Herkunft, Beruf)', unit: 'ser',
      explain: `**ser** beschreibt, was oder wer etwas ist: Name, Herkunft, Nationalität, Beruf, Eigenschaften.

| Person | ser
| yo | soy
| tú | eres
| él / ella / usted | es
| nosotros | somos
| vosotros | sois
| ellos / ustedes | son

Das Subjektpronomen lässt man meist weg, weil die Verbform die Person schon zeigt: **Soy** Joel. = Ich bin Joel.

Berufe stehen ohne Artikel: Soy profesor. (nicht: soy un profesor)

Nationalitäten werden kleingeschrieben und haben eine weibliche Form: alemán → alemana.`,
      examples: `
Soy alemán. = Ich bin Deutscher.
¿Eres de Madrid? = Bist du aus Madrid?
Ella es médica. = Sie ist Ärztin.
Somos amigos. = Wir sind Freunde.
`,
      ex: `
type: Yo ___ de Alemania. | soy | de: Ich bin aus Deutschland. | h: yo → soy
type: ¿Tú ___ español? | eres | de: Bist du Spanier? | h: tú → eres
type: Ella ___ profesora. | es | de: Sie ist Lehrerin. | h: ella → es
type: Nosotros ___ amigos. | somos | de: Wir sind Freunde. | h: nosotros → somos | w: son -> son = sie sind; wir sind = somos
type: Ellos ___ de Berlín. | son | de: Sie sind aus Berlin. | h: ellos → son
mc: Ich bin Ärztin. | Soy médica. | opt: Soy una médica.; Estoy médica.; Es médica. | h: Beruf mit ser und ohne Artikel.
tiles: Ich bin Deutsche. | Soy alemana. | opt: alemán estoy
tiles: Woher kommst du? | ¿De dónde eres? | opt: estás qué
`,
    },
    genus: {
      title: 'Genus, Artikel & Plural', unit: 'familia',
      explain: `Jedes Nomen ist **maskulin** oder **feminin** – das spanische Genus passt oft nicht zum deutschen. Lerne jedes Nomen deshalb mit Artikel.

| | maskulin | feminin
| bestimmt (der/die) | el | la
| unbestimmt (ein/eine) | un | una
| Plural bestimmt | los | las
| Plural unbestimmt | unos | unas

**Faustregel:** -o ist meist maskulin (el libro), -a meist feminin (la casa). Ausnahmen sind farbig markiert: el día, el problema, la mano, la foto.

**Plural:** Vokal + s (casa → casas), Konsonant + es (ciudad → ciudades).

Eine Gruppe aus Männern und Frauen ist maskulin: los padres = die Eltern, los hermanos = die Geschwister.`,
      examples: `
el libro – los libros = das Buch – die Bücher
la ciudad – las ciudades = die Stadt – die Städte
el día = der Tag
`,
      ex: `
mc: ___ casa | la | opt: el | de: das Haus | h: -a → meist feminin
mc: ___ libro | el | opt: la | de: das Buch | h: -o → meist maskulin
mc: ___ día | el | opt: la | de: der Tag | h: Ausnahme: el día ist maskulin.
mc: ___ mano | la | opt: el | de: die Hand | h: Ausnahme: la mano ist feminin.
mc: ___ problema | el | opt: la | de: das Problem | h: Ausnahme: el problema ist maskulin.
type: la ciudad → Plural: las ___ | ciudades | h: Nach Konsonant kommt -es an.
type: el hermano → Plural: los ___ | hermanos | h: Nach Vokal kommt -s an.
mc: Was heißt „los padres“? | die Eltern | opt: die Väter und Mütter getrennt; der Vater | h: Gemischte Gruppen stehen im Maskulin Plural.
`,
    },
    tener: {
      title: 'tener – haben, Alter, Possessiva', unit: 'tener',
      explain: `**tener** ist unregelmäßig und sehr häufig.

| Person | tener
| yo | tengo
| tú | tienes
| él / ella / usted | tiene
| nosotros | tenemos
| vosotros | tenéis
| ellos / ustedes | tienen

**Das Alter** sagt man mit tener: Tengo 30 años. (Nicht: soy 30 años.)

**Zustände** auch: tener hambre (Hunger haben), tener sed, tener frío, tener calor, tener prisa.

**Possessiva** richten sich nach dem Besitz, nicht nach dem Besitzer: mi hermano – mis hermanos, su casa = sein / ihr / Ihr Haus.`,
      examples: `
Tengo dos hermanos. = Ich habe zwei Geschwister.
¿Cuántos años tienes? = Wie alt bist du?
Tengo hambre. = Ich habe Hunger.
Mis padres viven en Colonia. = Meine Eltern wohnen in Köln.
`,
      ex: `
type: Yo ___ treinta años. | tengo | de: Ich bin dreißig. | h: Alter mit tener: yo → tengo | w: soy -> Alter sagt man mit tener, nicht mit ser.
type: ¿Cuántos años ___ (tú)? | tienes | de: Wie alt bist du? | h: tú → tienes
type: Ella ___ un perro. | tiene | de: Sie hat einen Hund. | h: ella → tiene
type: Nosotros ___ prisa. | tenemos | de: Wir haben es eilig. | h: nosotros → tenemos
mc: Ich habe Hunger. | Tengo hambre. | opt: Soy hambre.; Estoy hambre. | h: Hunger, Durst, Kälte: mit tener.
mc: meine Geschwister | mis hermanos | opt: mi hermanos; mios hermanos | h: Plural: mis
tiles: Wie alt bist du? | ¿Cuántos años tienes? | opt: eres cuánto
`,
    },
    estar: {
      title: 'ser oder estar? – und hay', unit: 'donde',
      explain: `Spanisch hat zwei Verben für „sein“:

- **ser** = was etwas IST: Identität, Herkunft, Beruf, Eigenschaft (Soy Joel. Es alemana.)
- **estar** = wo oder wie etwas gerade ist: Ort und Zustand (Estoy en casa. Estoy cansado.)

| Person | estar
| yo | estoy
| tú | estás
| él / ella / usted | está
| nosotros | estamos
| vosotros | estáis
| ellos / ustedes | están

**hay** = es gibt (unveränderlich): Hay un banco aquí. Für bestimmte Dinge sagt man aber estar: ¿Dónde **está** el banco?

Merksatz: **Wo** etwas ist → estar. **Ob** es so etwas gibt → hay.`,
      examples: `
Madrid está en España. = Madrid liegt in Spanien.
Estoy bien. = Mir geht es gut.
Hay una farmacia cerca. = Es gibt eine Apotheke in der Nähe.
¿Dónde está la estación? = Wo ist der Bahnhof?
`,
      ex: `
mc: Ich bin in Madrid. | Estoy en Madrid. | opt: Soy en Madrid.; Hay en Madrid. | h: Ort → estar
mc: Ich bin aus Madrid. | Soy de Madrid. | opt: Estoy de Madrid. | h: Herkunft → ser
type: ¿Dónde ___ el baño? | está | de: Wo ist die Toilette? | h: Ort einer bestimmten Sache → está | w: hay -> hay = es gibt; für „wo ist …“ nimmt man está. | w: es -> Ort → estar, nicht ser.
type: ___ un supermercado cerca. | hay | de: Es gibt einen Supermarkt in der Nähe. | h: es gibt → hay
type: Nosotros ___ en casa. | estamos | de: Wir sind zu Hause. | h: nosotros → estamos
type: Ella ___ médica. | es | de: Sie ist Ärztin. | h: Beruf → ser | w: está -> Beruf ist Identität → ser.
mc: Mir geht es gut. | Estoy bien. | opt: Soy bien.; Hay bien. | h: Befinden ist ein Zustand → estar
tiles: Wo ist der Bahnhof? | ¿Dónde está la estación? | opt: es hay
`,
    },
    presente: {
      title: 'Präsens: Verben auf -ar, -er, -ir', unit: 'cafe',
      explain: `Regelmäßige Verben bilden das Präsens, indem man die Endung -ar, -er oder -ir ersetzt:

| | hablar | comer | vivir
| yo | hablo | como | vivo
| tú | hablas | comes | vives
| él / ella / usted | habla | come | vive
| nosotros | hablamos | comemos | vivimos
| vosotros | habláis | coméis | vivís
| ellos / ustedes | hablan | comen | viven

Die yo-Form endet fast immer auf **-o**.

**Verneinung:** no vor das Verb: No hablo francés.`,
      examples: `
Hablo alemán y un poco de español. = Ich spreche Deutsch und ein bisschen Spanisch.
¿Dónde vives? = Wo wohnst du?
Comemos a las dos. = Wir essen um zwei.
No bebo café. = Ich trinke keinen Kaffee.
`,
      ex: `
type: Yo ___ alemán. (hablar) | hablo | de: Ich spreche Deutsch. | h: yo → -o
type: ¿Dónde ___ tú? (vivir) | vives | de: Wo wohnst du? | h: -ir, tú → -es
type: Nosotros ___ a las dos. (comer) | comemos | de: Wir essen um zwei. | h: -er, nosotros → -emos
type: Ellos ___ en Madrid. (trabajar) | trabajan | de: Sie arbeiten in Madrid. | h: -ar, ellos → -an
type: Ella ___ agua. (beber) | bebe | de: Sie trinkt Wasser. | h: -er, ella → -e
mc: Ich trinke keinen Kaffee. | No bebo café. | opt: Bebo no café.; No bebe café. | h: no steht vor dem Verb.
tiles: Wir sprechen ein bisschen Spanisch. | Hablamos un poco de español. | opt: hablan mucho
`,
    },
    gustar: {
      title: 'gustar – gefallen', unit: 'gusta',
      explain: `„Ich mag“ funktioniert im Spanischen **umgekehrt** – wie das deutsche „mir gefällt“:

- Me gusta el café. = Mir gefällt der Kaffee. → Ich mag Kaffee.
- Me gust**an** los perros. = Mir gefallen die Hunde. → Ich mag Hunde.

Das Verb richtet sich nach dem, was gefällt: ein Ding oder ein Verb → **gusta**, mehrere Dinge → **gustan**.

| wem? | Form
| mir | me gusta
| dir | te gusta
| ihm / ihr / Ihnen | le gusta
| uns | nos gusta
| euch | os gusta
| ihnen | les gusta

Häufiger Fehler: ~~yo gusto~~ heißt „ich schmecke“. Richtig: **me gusta**.

Zustimmen: A mí también. (Mir auch.) – A mí tampoco. (Mir auch nicht.)`,
      examples: `
Me gusta viajar. = Ich reise gern.
¿Te gustan las películas de terror? = Magst du Horrorfilme?
No me gusta el fútbol. = Ich mag keinen Fußball.
A mí también. = Mir auch.
`,
      ex: `
mc: Ich mag Hunde. | Me gustan los perros. | opt: Me gusta los perros.; Yo gusto los perros. | h: Mehrere Dinge → gustan
mc: Ich mag Kaffee. | Me gusta el café. | opt: Me gustan el café.; Yo gusto el café. | h: Ein Ding → gusta
type: ¿Te ___ bailar? | gusta | de: Tanzt du gern? | h: Verb im Infinitiv → gusta
type: Nos ___ los libros. | gustan | de: Wir mögen Bücher. | h: los libros = mehrere → gustan
type: ¿Te gusta el té? – No, no me ___. | gusta | de: Magst du Tee? – Nein. | h: el té = ein Ding → gusta
mc: Mir auch nicht. | A mí tampoco. | opt: A mí también.; Yo no también. | h: tampoco = auch nicht
tiles: Ich mag keinen Fußball. | No me gusta el fútbol. | opt: gusto yo
`,
    },
    irregulares: {
      title: 'Unregelmäßige Verben & reflexive Verben', unit: 'dia',
      explain: `Viele häufige Verben ändern im Präsens ihren Stamm – aber nicht bei nosotros und vosotros:

| Typ | Beispiel | yo | nosotros
| e → ie | querer (wollen) | quiero | queremos
| o → ue | volver (zurückkommen) | vuelvo | volvemos
| o → ue | poder (können) | puedo | podemos
| e → i | pedir (bestellen) | pido | pedimos

Einige sind nur in der **yo-Form** unregelmäßig: hacer → **hago**, salir → **salgo**, poner → **pongo**, tener → **tengo**.

**Reflexive Verben** tragen ein Pronomen vor dem Verb:

| Person | levantarse (aufstehen)
| yo | me levanto
| tú | te levantas
| él / ella | se levanta
| nosotros | nos levantamos
| ellos | se levantan`,
      examples: `
Me levanto a las siete. = Ich stehe um sieben auf.
¿A qué hora vuelves? = Um wie viel Uhr kommst du zurück?
Hago deporte los lunes. = Montags mache ich Sport.
No puedo hoy. = Heute kann ich nicht.
`,
      ex: `
type: Yo ___ a casa a las seis. (volver) | vuelvo | de: Ich komme um sechs nach Hause. | h: o → ue: vuelvo | w: volvo -> Stammwechsel o → ue: vuelvo
type: Yo ___ un café. (querer) | quiero | de: Ich möchte einen Kaffee. | h: e → ie: quiero | w: quero -> Stammwechsel e → ie: quiero
type: ¿Qué ___ tú? (hacer) | haces | de: Was machst du? | h: Nur yo ist unregelmäßig (hago); tú → haces.
type: Yo ___ deporte. (hacer) | hago | de: Ich mache Sport. | h: hacer → yo hago | w: hazo -> yo-Form: hago
type: Nosotros ___ ir. (poder) | podemos | de: Wir können gehen. | h: Bei nosotros kein Stammwechsel: podemos | w: puedemos -> nosotros behält den Stamm: podemos
type: Yo ___ levanto a las siete. | me | de: Ich stehe um sieben auf. | h: yo → me
mc: Er duscht. | Se ducha. | opt: Me ducha.; Ducha se. | h: él → se, vor dem Verb
tiles: Ich gehe um elf ins Bett. | Me acuesto a las once. | opt: se acuesta
`,
    },
    ira: {
      title: 'ir a + Infinitiv – die nahe Zukunft', unit: 'planes',
      explain: `Pläne drückt man ganz einfach aus: **ir** (konjugiert) + **a** + Infinitiv.

| Person | ir | Beispiel
| yo | voy | voy a viajar
| tú | vas | vas a comer
| él / ella / usted | va | va a trabajar
| nosotros | vamos | vamos a ver
| vosotros | vais | vais a salir
| ellos / ustedes | van | van a volver

Ohne Infinitiv heißt ir einfach „gehen/fahren“: Voy **a** Madrid. Vor el wird a zu **al**: Voy al cine.

**Wetter** mit hacer: hace calor, hace frío, hace sol – aber: llueve (es regnet).`,
      examples: `
Voy a viajar a Sevilla. = Ich werde nach Sevilla reisen.
¿Qué vas a hacer el fin de semana? = Was machst du am Wochenende?
Vamos a la playa. = Wir gehen an den Strand.
Mañana va a llover. = Morgen wird es regnen.
`,
      ex: `
type: Yo ___ a viajar. | voy | de: Ich werde reisen. | h: yo → voy
type: ¿Qué ___ a hacer tú? | vas | de: Was wirst du machen? | h: tú → vas
type: Nosotros ___ a comer. | vamos | de: Wir werden essen. | h: nosotros → vamos
type: Voy ___ cine. | al | de: Ich gehe ins Kino. | h: a + el = al | w: a el -> a + el wird zu al.
mc: Es ist heiß. | Hace calor. | opt: Es calor.; Está calor.; Tengo calor. | h: Wetter mit hacer. (Tengo calor = mir ist heiß.)
tiles: Was machst du am Wochenende? | ¿Qué vas a hacer el fin de semana? | opt: haces va
`,
    },
  },

  texts: [
    { id: 't1', title: '¡Hola, soy Lucía!', de: 'Lucía stellt sich vor', after: 'ser', lines: `
¡Hola! Me llamo Lucía. = Hallo! Ich heiße Lucía.
Soy española, de Sevilla. = Ich bin Spanierin, aus Sevilla.
Soy profesora. = Ich bin Lehrerin.
Mi amigo Jonas es alemán. = Mein Freund Jonas ist Deutscher.
Él es estudiante. = Er ist Student.
Somos amigos. = Wir sind Freunde.
¿Y tú? ¿De dónde eres? = Und du? Woher kommst du?
`, q: `
¿De dónde es Lucía? | de Sevilla | opt: de Berlín; de Madrid
¿Qué es Lucía? | profesora | opt: estudiante; médica
¿Quién es alemán? | Jonas | opt: Lucía; nadie
` },
    { id: 't2', title: 'Mi familia', de: 'Eine Familie', after: 'tener', lines: `
Tengo una familia grande. = Ich habe eine große Familie.
Tengo dos hermanos y una hermana. = Ich habe zwei Brüder und eine Schwester.
Mi hermana tiene veinte años. = Meine Schwester ist zwanzig.
Mis padres viven en Valencia. = Meine Eltern wohnen in Valencia.
Tenemos un perro, se llama Toby. = Wir haben einen Hund, er heißt Toby.
Toby tiene siempre hambre. = Toby hat immer Hunger.
`, q: `
¿Cuántos hermanos tiene? | tres | opt: dos; uno
¿Cuántos años tiene la hermana? | veinte | opt: diez; treinta
¿Qué tiene siempre Toby? | hambre | opt: frío; sed
` },
    { id: 't3', title: 'En el bar', de: 'In der Bar', after: 'cafe', lines: `
Camarero: Hola, buenos días. ¿Qué le pongo? = Kellner: Hallo, guten Tag. Was darf es sein?
Ana: Un café con leche, por favor. = Ana: Einen Milchkaffee, bitte.
Pablo: Para mí, un zumo de naranja. = Pablo: Für mich einen Orangensaft.
Camarero: ¿Algo de comer? = Kellner: Etwas zu essen?
Ana: Sí, un bocadillo de queso. = Ana: Ja, ein Käsebrötchen.
Pablo: ¿Cuánto es? = Pablo: Wie viel macht das?
Camarero: Son seis euros. = Kellner: Das macht sechs Euro.
`, q: `
¿Qué bebe Ana? | un café con leche | opt: un zumo; una cerveza
¿Qué come Ana? | un bocadillo de queso | opt: una manzana; pescado
¿Cuánto cuesta todo? | seis euros | opt: diez euros; dos euros
` },
    { id: 't4', title: 'Un día normal', de: 'Ein ganz normaler Tag', after: 'dia', lines: `
Me levanto a las siete. = Ich stehe um sieben auf.
Me ducho y desayuno café con pan. = Ich dusche und frühstücke Kaffee mit Brot.
Trabajo en una oficina de nueve a cinco. = Ich arbeite von neun bis fünf in einem Büro.
Por la tarde hago deporte. = Nachmittags mache ich Sport.
A veces salgo con mis amigos. = Manchmal gehe ich mit meinen Freunden aus.
Me acuesto a las once. = Ich gehe um elf ins Bett.
Mañana voy a ir a la playa. = Morgen werde ich an den Strand gehen.
`, q: `
¿A qué hora se levanta? | a las siete | opt: a las nueve; a las once
¿Qué hace por la tarde? | deporte | opt: la compra; nada
¿Qué va a hacer mañana? | ir a la playa | opt: trabajar; cocinar
` },
  ],
  gloss: { grande: 'groß', y: 'und', con: 'mit', de: 'von; aus', en: 'in', 'algo': 'etwas', 'naranja': 'Orange', 'bocadillo': 'belegtes Brötchen', 'euros': 'Euro', 'oficina': 'Büro', 'nadie': 'niemand', 'compra': 'Einkauf', 'nada': 'nichts', 'se llama': 'heißt', 'una': 'eine', 'un': 'ein', 'mis': 'meine', 'mi': 'mein', 'le pongo': 'darf es sein (wörtl. stelle ich Ihnen hin)', 'come': 'isst', 'bebe': 'trinkt', 'hace': 'macht' },

  pairs: `
pero (aber) | perro (Hund) | r – rr
caro (teuer) | carro (Karren) | r – rr
cero (null) | cerro (Hügel) | r – rr
coro (Chor) | corro (ich renne) | r – rr
para (für) | parra (Weinrebe) | r – rr
casa (Haus) | caza (Jagd) | s – z
siento (ich fühle) | ciento (hundert) | s – z
coser (nähen) | cocer (kochen) | s – z
papa (Kartoffel) | papá (Papa) | Betonung
hablo (ich spreche) | habló (er sprach) | Betonung
cana (graues Haar) | caña (kleines Bier) | n – ñ
pena (Kummer) | peña (Felsen) | n – ñ
mono (Affe) | moño (Haarknoten) | n – ñ
`,
};
