/* Russisch A1 für Deutschsprachige – erst das Alphabet in Gruppen (nicht nach dem ABC),
   dann Wörter mit markierter Betonung. Betonung im Inhalt: ' nach dem betonten Vokal.
   Fälle nach TORFL-A1: Präpositiv (Ort) → Akkusativ (Objekt, Richtung) → Genitiv als Wendungen. */
export default {
  code: 'ru', name: 'Russisch', native: 'Русский', level: 'A1', tts: 'ru-RU',
  accents: '',
  newPerDay: 3,
  intro: 'Zuerst das kyrillische Alphabet, dann Wörter. Die Betonung ist markiert (á) – sie ist im Russischen frei und verändert die Aussprache.',
  alphabet: [
    { title: 'Echte Freunde', note: 'Sehen aus wie bei uns und klingen fast so.', letters: `
А а | a | wie a in „Vater“ | ма'ма = Mama
К к | k | wie k, nur ohne Hauch | кот = Kater
М м | m | wie m | метро' = U-Bahn
О о | o | betont wie o in „Ofen“, unbetont fast wie a | мо'ре = Meer
Т т | t | wie t | такси' = Taxi
Е е | je | wie „je“ in „jetzt“; nach Konsonanten macht es diese weich | нет = nein
` },
    { title: 'Falsche Freunde', note: 'Sehen bekannt aus, klingen aber anders – die wichtigste Gruppe!', letters: `
В в | w | wie deutsches w – sieht aus wie B! | вода' = Wasser
Н н | n | wie n – sieht aus wie H! | нос = Nase
Р р | r | gerolltes Zungenspitzen-r – sieht aus wie P! | рука' = Hand
С с | s (scharf) | stimmloses s wie in „Bus“ – sieht aus wie C! | сок = Saft
У у | u | wie u in „gut“ – sieht aus wie y! | у'тро = Morgen
Х х | ch | wie ch in „Bach“ – sieht aus wie X! | хлеб = Brot
` },
    { title: 'Neue Formen, bekannte Laute', note: 'Ungewohnte Zeichen für Laute, die du aus dem Deutschen kennst.', letters: `
Б б | b | wie b | банк = Bank
Г г | g | wie g in „gut“ | го'род = Stadt
Д д | d | wie d | дом = Haus
З з | s (summend) | stimmhaftes s wie in „Sonne“ | зима' = Winter
И и | i | wie i in „Igel“ | и'мя = Name
Й й | j | kurzes j wie in „Mai“ | мой = mein
Л л | l | dunkles l | ла'мпа = Lampe
П п | p | wie p | па'па = Papa
Ф ф | f | wie f | фильм = Film
Ц ц | z | wie z in „Zeit“ | центр = Zentrum
Ч ч | tsch | wie tsch in „Matsch“ | чай = Tee
Ш ш | sch | wie sch in „Schule“, hart | шко'ла = Schule
Ж ж | zh | stimmhaftes sch wie j in „Journal“ | журна'л = Zeitschrift
Щ щ | schtsch | langes, weiches sch | борщ = Borschtsch
Э э | e | wie e in „Ende“ | э'то = das (ist)
Ю ю | ju | wie „ju“ in „Jugend“ | ю'бка = Rock
Я я | ja | wie „ja“ | я = ich
Ё ё | jo | wie „jo“ in „Joghurt“ – immer betont | ёж = Igel
` },
    { title: 'Ganz neu', note: 'Gibt es im Deutschen nicht.', letters: `
Ы ы | y | dumpfes i: Lippen wie bei i, Zunge weit hinten | сыр = Käse
Ь ь | weich | Weichheitszeichen: kein eigener Laut – macht den Konsonanten davor weich | день = Tag
Ъ ъ | hart | Härtezeichen: kein Laut – trennt Konsonant und folgenden Vokal (selten) | подъе'зд = Hauseingang
` },
  ],
  units: [
    { id: 'intl', title: 'Lesen üben: internationale Wörter', items: `
рестора'н | Restaurant | g: m | cog
такси' | Taxi | g: n | cog | n: unveränderlich
метро' | U-Bahn; Metro | g: n | cog
кафе' | Café | g: n | cog
теа'тр | Theater | g: m | cog
парк | Park | g: m | cog
банк | Bank | g: m | cog
до'ктор | Doktor; Arzt | g: m | cog
студе'нт | Student | g: m | cog | n: студе'нтка = Studentin
университе'т | Universität | g: m | cog
музе'й | Museum | g: m | cog
компью'тер | Computer | g: m | cog
интерне'т | Internet | g: m | cog
телефо'н | Telefon | g: m | cog
шокола'д | Schokolade | g: m | cog | n: maskulin – anders als im Deutschen
ко'фе | Kaffee | g: m | cog | n: maskulin, obwohl auf -е
фильм | Film | g: m | cog
спорт | Sport | g: m | cog
футбо'л | Fußball | g: m | cog
му'зыка | Musik | g: f | cog
` },
    { id: 'privet', title: 'Hallo & Höflichkeit', grammar: 'chtenie', items: `
приве'т | hallo (informell) | ex: Приве'т! Как дела'? = Hallo! Wie geht's?
здра'вствуйте | guten Tag (formell) | n: das erste в ist stumm: [sdrastwujtje]
до'брое у'тро | guten Morgen
до'брый день | guten Tag
до'брый ве'чер | guten Abend
до свида'ния | auf Wiedersehen
пока' | tschüss
спаси'бо | danke
большо'е спаси'бо | vielen Dank
пожа'луйста | bitte; gern geschehen
извини'те | entschuldigen Sie
да | ja
нет | nein
хорошо' | gut | n: unbetontes о klingt wie a: [charaschó]
Как дела'? | Wie geht's?
норма'льно | ganz gut; okay
отли'чно | ausgezeichnet
Меня' зову'т … | Ich heiße … | ex: Меня' зову'т А'нна. = Ich heiße Anna.
Как тебя' зову'т? | Wie heißt du?
Как вас зову'т? | Wie heißen Sie?
О'чень прия'тно. | Freut mich sehr.
Я не понима'ю. | Ich verstehe nicht.
Повтори'те, пожа'луйста. | Wiederholen Sie bitte.
Ме'дленнее, пожа'луйста. | Langsamer, bitte.
Я не зна'ю. | Ich weiß nicht.
` },
    { id: 'ya', title: 'Ich & du – ohne „sein“', grammar: 'byt', items: `
я | ich
ты | du
он | er
она' | sie (Singular)
оно' | es
мы | wir
вы | ihr; Sie
они' | sie (Plural)
Э'то … | Das ist … | ex: Э'то мой брат. = Das ist mein Bruder.
Кто э'то? | Wer ist das?
Что э'то? | Was ist das? | n: что spricht man [schto]
Я студе'нт. | Ich bin Student. | n: Im Präsens gibt es kein „sein“. Frau: Я студе'нтка.
Я из Герма'нии. | Ich komme aus Deutschland.
Отку'да ты? | Woher kommst du?
не'мец | Deutscher | g: m | n: не'мка = Deutsche
ру'сский | Russe; russisch | n: ру'сская = Russin
врач | Arzt / Ärztin | g: m
учи'тель | Lehrer | g: m | n: учи'тельница = Lehrerin
рабо'та | Arbeit | g: f
и | und
а | und (Gegensatz); aber | ex: Я студе'нт, а ты? = Ich bin Student, und du?
но | aber
` },
    { id: 'chisla', title: 'Zahlen 0–20', grp: 'zahlen', items: `
ноль | null | g: m
оди'н | eins
два | zwei
три | drei
четы'ре | vier
пять | fünf
шесть | sechs
семь | sieben
во'семь | acht
де'вять | neun
де'сять | zehn
оди'ннадцать | elf
двена'дцать | zwölf
трина'дцать | dreizehn
четы'рнадцать | vierzehn
пятна'дцать | fünfzehn
шестна'дцать | sechzehn
семна'дцать | siebzehn
восемна'дцать | achtzehn
девятна'дцать | neunzehn
два'дцать | zwanzig
` },
    { id: 'semya', title: 'Familie & Genus', grammar: 'rod', items: `
семья' | Familie | g: f
ма'ма | Mama | g: f
па'па | Papa | g: m | n: maskulin trotz -а (männliche Person)
мать | Mutter | g: f | n: feminin, obwohl auf -ь
оте'ц | Vater | g: m
брат | Bruder | g: m
сестра' | Schwester | g: f
сын | Sohn | g: m
дочь | Tochter | g: f | n: feminin, obwohl auf -ь
муж | Ehemann | g: m
жена' | Ehefrau | g: f
друг | Freund | g: m
подру'га | Freundin | g: f
мужчи'на | Mann | g: m | n: maskulin trotz -а
же'нщина | Frau | g: f
ребёнок | Kind | g: m | n: Plural: де'ти
де'ти | Kinder | g: pl
де'душка | Großvater | g: m | n: maskulin trotz -а
ба'бушка | Großmutter | g: f
дом | Haus | g: m
кварти'ра | Wohnung | g: f
окно' | Fenster | g: n
мой / моя' / моё | mein / meine / mein (neutrum) | n: мой дом, моя' ма'ма, моё окно'
твой / твоя' / твоё | dein / deine / dein (neutrum)
` },
    { id: 'gde', title: 'Wo? – Präpositiv', grammar: 'predl', items: `
где | wo | ex: Где ты? = Wo bist du?
здесь | hier
там | dort
до'ма | zu Hause | n: до'ма (zu Hause) ≠ дома' (Häuser)
в | in
на | auf; an; bei (Plätze, Arbeit, Veranstaltungen)
в Москве' | in Moskau | n: Москва' → в Москве': Ort mit -е
в Берли'не | in Berlin
на рабо'те | bei der Arbeit
в шко'ле | in der Schule
в магази'не | im Geschäft
на у'лице | auf der Straße; draußen
го'род | Stadt | g: m
у'лица | Straße | g: f
магази'н | Geschäft; Laden | g: m | ff | n: kein Magazin (= журна'л)
шко'ла | Schule | g: f
вокза'л | Bahnhof | g: m
апте'ка | Apotheke | g: f
туале'т | Toilette | g: m
Где туале'т? | Wo ist die Toilette?
сле'ва | links
спра'ва | rechts
пря'мо | geradeaus
ря'дом | nebenan; in der Nähe
` },
    { id: 'glagoly', title: 'Verben: machen, sprechen, wohnen', grammar: 'konj', items: `
де'лать | machen; tun
я де'лаю | ich mache
ты де'лаешь | du machst
Что ты де'лаешь? | Was machst du?
чита'ть | lesen
рабо'тать | arbeiten | ex: Я рабо'таю в о'фисе. = Ich arbeite im Büro.
знать | wissen; kennen
понима'ть | verstehen
говори'ть | sprechen; sagen
я говорю' | ich spreche
ты говори'шь | du sprichst
Вы говори'те по-англи'йски? | Sprechen Sie Englisch?
по-ру'сски | (auf) Russisch | ex: Я немно'го говорю' по-ру'сски. = Ich spreche ein bisschen Russisch.
по-неме'цки | (auf) Deutsch
немно'го | ein bisschen
люби'ть | lieben; mögen
я люблю' | ich liebe; ich mag
жить | leben; wohnen
я живу' | ich wohne
Где ты живёшь? | Wo wohnst du?
Я живу' в Берли'не. | Ich wohne in Berlin.
хоте'ть | wollen
я хочу' | ich will; ich möchte
ты хо'чешь | du willst
` },
    { id: 'kafe', title: 'Im Café – Akkusativ', grammar: 'vin', items: `
чай | Tee | g: m
вода' | Wasser | g: f
молоко' | Milch | g: n
сок | Saft | g: m
хлеб | Brot | g: m
сыр | Käse | g: m
мя'со | Fleisch | g: n
ры'ба | Fisch | g: f
я'блоко | Apfel | g: n
пи'во | Bier | g: n
вино' | Wein | g: n
Я бу'ду чай. | Ich nehme Tee. | n: So bestellt man – wörtlich: Ich werde Tee (haben).
Да'йте, пожа'луйста, … | Geben Sie mir bitte …
Ско'лько сто'ит? | Wie viel kostet das?
Счёт, пожа'луйста. | Die Rechnung, bitte.
вку'сно | lecker
за'втрак | Frühstück | g: m
обе'д | Mittagessen | g: m
у'жин | Abendessen | g: m
я ем | ich esse
я пью | ich trinke
ко'фе с молоко'м | Kaffee mit Milch | n: feste Wendung (с + Instrumental)
Я люблю' ры'бу. | Ich mag Fisch. | n: Akkusativ: ры'ба → ры'бу
Я пью во'ду. | Ich trinke Wasser. | n: вода' → во'ду – die Betonung wandert!
` },
    { id: 'kuda', title: 'Wohin? – Richtung & Zeit', grammar: 'kuda', items: `
куда' | wohin
идти' | gehen (gerade, zu Fuß)
я иду' | ich gehe
ты идёшь | du gehst
е'хать | fahren (gerade)
я е'ду | ich fahre
Куда' ты идёшь? | Wohin gehst du?
Я иду' в шко'лу. | Ich gehe zur Schule. | n: Richtung: в + Akkusativ (шко'ла → шко'лу)
Я е'ду в Москву'. | Ich fahre nach Moskau.
на рабо'ту | zur Arbeit
домо'й | nach Hause | n: до'ма = zu Hause (wo?), домо'й = nach Hause (wohin?)
сего'дня | heute | n: г spricht man hier wie w: [sewódnja]
за'втра | morgen
вчера' | gestern
у'тром | morgens
днём | tagsüber
ве'чером | abends
но'чью | nachts
всегда' | immer
иногда' | manchmal
ча'сто | oft
никогда' | nie | n: mit не: Я никогда' не пью ко'фе.
` },
    { id: 'umenya', title: 'Haben & Mögen', grammar: 'umenya', items: `
У меня' есть … | Ich habe … | ex: У меня' есть брат. = Ich habe einen Bruder. | n: wörtlich: Bei mir gibt es …
У тебя' есть …? | Hast du …?
У меня' нет … | Ich habe kein(e) … | n: danach Genitiv
У меня' нет вре'мени. | Ich habe keine Zeit.
маши'на | Auto | g: f
соба'ка | Hund | g: f
ко'шка | Katze | g: f
де'ньги | Geld | g: pl
вре'мя | Zeit | g: n | n: neutrum, obwohl auf -я
Мне три'дцать лет. | Ich bin dreißig Jahre alt. | n: wörtlich: Mir sind dreißig Jahre.
Ско'лько тебе' лет? | Wie alt bist du?
Мне нра'вится … | Mir gefällt … | ex: Мне нра'вится му'зыка. = Mir gefällt die Musik.
Тебе' нра'вится …? | Gefällt dir …?
кни'га | Buch | g: f
краси'вый | schön
большо'й | groß
ма'ленький | klein
но'вый | neu
ста'рый | alt
` },
    { id: 'proshloe', title: 'Vergangenheit & Wochentage', grammar: 'past', items: `
был / была' | war (er / sie) | n: бы'ло (es), бы'ли (Plural)
Я был в Москве'. / Я была' в Москве'. | Ich war in Moskau. (als Mann / als Frau)
Что ты де'лал вчера'? | Was hast du gestern gemacht? | n: zu einer Frau: де'лала
Я чита'л кни'гу. | Ich habe in einem Buch gelesen. | n: unvollendet: Vorgang, ohne Ergebnis
Я прочита'л кни'гу. | Ich habe das Buch (zu Ende) gelesen. | n: vollendet: Ergebnis
писа'ть / написа'ть | schreiben (Vorgang / fertig)
де'лать / сде'лать | machen (Vorgang / fertig)
смотре'ть / посмотре'ть | schauen (Vorgang / fertig)
понеде'льник | Montag | g: m | grp: tage
вто'рник | Dienstag | g: m | grp: tage
среда' | Mittwoch | g: f | grp: tage
четве'рг | Donnerstag | g: m | grp: tage
пя'тница | Freitag | g: f | grp: tage
суббо'та | Samstag | g: f | grp: tage
воскресе'нье | Sonntag | g: n | grp: tage
в понеде'льник | am Montag | n: Wochentag mit в + Akkusativ
` },
  ],

  grammar: {
    chtenie: {
      title: 'Lesen & Betonung', unit: 'privet',
      explain: `**Russisch wird fast so gelesen, wie es geschrieben wird** – mit zwei wichtigen Ausnahmen:

**1. Die Betonung ist frei** und nicht vorhersagbar. In Lernmaterial steht sie als Akzent: рабо́та. In normalen Texten fehlt er – darum lernst du jedes Wort mit seiner Betonung. ё ist immer betont.

**2. Unbetonte Vokale werden reduziert:**
- unbetontes **о** klingt wie **a**: хорошо́ [charaschó], молоко́ [malakó]
- unbetontes **е** und **я** klingen wie **i**: сестра́ [sistrá]

**Weitere Regeln:**
- Stimmhafte Konsonanten am Wortende werden stimmlos – wie im Deutschen: хлеб [chljep], друг [druk].
- **е, ё, ю, я, и** und **ь** machen den Konsonanten davor weich.
- **ы** gibt es im Deutschen nicht: ein dumpfes i mit der Zunge weit hinten.

| Wort | Aussprache | Bedeutung
| хорошо́ | charaschó | gut
| молоко́ | malakó | Milch
| спаси́бо | spassíba | danke
| сего́дня | siwódnja | heute`,
      examples: `
Приве'т! Как дела'? = Hallo! Wie geht's?
Хорошо', спаси'бо. = Gut, danke.
Меня' зову'т А'нна. = Ich heiße Anna.
`,
      ex: `
mc: Wie spricht man „хорошо́“ aus? | charaschó | opt: choroschó; charoscho | h: Unbetontes о klingt wie a, nur das betonte ó bleibt o.
mc: Welche Silbe ist in „спаси́бо“ betont? | die zweite (си) | opt: die erste (спа); die dritte (бо) | h: Der Akzent markiert die betonte Silbe.
mc: Wie endet „хлеб“ klanglich? | auf p | opt: auf b; auf w | h: Am Wortende wird b stimmlos – wie bei „Kalb“.
mc: Welcher Buchstabe ist immer betont? | ё | opt: е; я | h: ё trägt immer die Betonung.
mc: Wie spricht man „что“ aus? | schto | opt: tschto; tscho | h: Ausnahme: ч in что klingt wie sch.
`,
    },
    byt: {
      title: 'Kein „sein“ im Präsens – и, а, это', unit: 'ya',
      explain: `Im Präsens fällt „sein“ einfach weg:

- **Я студе́нт.** = Ich (bin) Student.
- **Он врач.** = Er (ist) Arzt.
- **Э́то мой брат.** = Das (ist) mein Bruder.

**Э́то** heißt „das (ist)“ und ändert sich nicht: Э́то кни́га. Э́то мои́ де́ти.

**Personalpronomen:**

| | Singular | Plural
| 1. | я (ich) | мы (wir)
| 2. | ты (du) | вы (ihr / Sie)
| 3. | он, она́, оно́ | они́

**вы** ist auch die Höflichkeitsform – wie „Sie“.

**и** = und (Aufzählung): брат и сестра́
**а** = und / aber im Gegensatz: Я студе́нт, **а** ты? (Ich bin Student, und du?)`,
      examples: `
Я не'мец. = Ich bin Deutscher.
Она' врач. = Sie ist Ärztin.
Кто э'то? – Э'то мой друг. = Wer ist das? – Das ist mein Freund.
Я студе'нт, а он учи'тель. = Ich bin Student, und er ist Lehrer.
`,
      ex: `
mc: Ich bin Student. | Я студе'нт. | opt: Я есть студе'нт.; Я быть студе'нт. | h: Im Präsens kein „sein“.
mc: Wer ist das? | Кто э'то? | opt: Что э'то?; Где э'то? | h: кто = wer, что = was
mc: Ich bin Student, und du? | Я студе'нт, а ты? | opt: Я студе'нт, и ты?; Я студе'нт, но ты? | h: Gegensatz/Vergleich → а
type: ___ мой брат. (Das ist) | э'то | de: Das ist mein Bruder. | h: das ist = э́то
type: ___ врач. (sie) | она' | de: Sie ist Ärztin. | h: sie (Singular) = она́
type: ___ студе'нты. (wir) | мы | de: Wir sind Studenten. | h: wir = мы
tiles: Er ist Arzt. | Он врач. | opt: она' есть
`,
    },
    rod: {
      title: 'Genus an der Endung erkennen', unit: 'semya',
      explain: `Russische Nomen haben drei Genera – und meist verrät die **Endung** das Genus:

| Genus | Endung | Beispiele
| maskulin | Konsonant, -й | дом, брат, музе́й
| feminin | -а, -я | ма́ма, сестра́, семья́
| neutrum | -о, -е, -ё | окно́, мо́ре
| ? | -ь | день (m), мать (f) – mitlernen!

**Ausnahmen:** Männliche Personen auf -а sind maskulin: па́па, мужчи́на, де́душка. Auf -мя sind neutrum: вре́мя, и́мя. ко́фе ist maskulin.

**Possessivpronomen** richten sich nach dem Genus:

| | mask. | fem. | neutr. | Plural
| mein | мой | моя́ | моё | мои́
| dein | твой | твоя́ | твоё | твои́

**Plural** meist auf **-ы** oder **-и**: брат → бра́тья (unregelmäßig), ма́ма → ма́мы, кни́га → кни́ги (nach к, г, х, ж, ш, ч, щ immer -и).`,
      examples: `
мой дом = mein Haus
моя' кварти'ра = meine Wohnung
моё окно' = mein Fenster
мой па'па = mein Papa
`,
      ex: `
mc: ___ сестра' | моя' | opt: мой; моё | de: meine Schwester | h: -а → feminin → моя́
mc: ___ брат | мой | opt: моя'; моё | de: mein Bruder | h: Konsonant → maskulin → мой
mc: ___ окно' | моё | opt: мой; моя' | de: mein Fenster | h: -о → neutrum → моё
mc: ___ па'па | мой | opt: моя'; моё | de: mein Papa | h: Männliche Person → maskulin, trotz -а
mc: Welches Genus hat „вре́мя“ (Zeit)? | neutrum | opt: feminin; maskulin | h: Wörter auf -мя sind neutrum.
type: ___ кварти'ра (mein) | моя' | de: meine Wohnung | h: кварти́ра endet auf -а → feminin
type: ___ дом (dein) | твой | de: dein Haus | h: дом → maskulin → твой
`,
    },
    predl: {
      title: 'Wo? – Präpositiv mit в und на', unit: 'gde',
      explain: `Auf die Frage **где?** (wo?) folgt **в** oder **на** + **Präpositiv**. Meist bekommt das Nomen die Endung **-е**:

| Nominativ | wo? | Regel
| Москва́ | в Москве́ | -а → -е
| шко́ла | в шко́ле | -а → -е
| Берли́н | в Берли́не | Konsonant + е
| магази́н | в магази́не | Konsonant + е
| у́лица | на у́лице | -а → -е
| Росси́я | в Росси́и | -ия → -ии

**в** = in (geschlossene Räume, Städte, Länder): в шко́ле, в Москве́
**на** = auf, an – und bei vielen Plätzen und Tätigkeiten: на рабо́те (bei der Arbeit), на у́лице (draußen), на вокза́ле (am Bahnhof)

Fertig gelernt: **до́ма** = zu Hause (ohne Präposition).`,
      examples: `
Я в Москве'. = Ich bin in Moskau.
Ма'ма на рабо'те. = Mama ist bei der Arbeit.
Где апте'ка? – Апте'ка ря'дом. = Wo ist die Apotheke? – Die Apotheke ist nebenan.
Де'ти в шко'ле. = Die Kinder sind in der Schule.
`,
      ex: `
type: Я живу' в ___. (Москва') | Москве' | de: Ich wohne in Moskau. | h: -а → -е | w: Москва -> Nach в (wo?) braucht es den Präpositiv: Москве́.
type: Он в ___. (шко'ла) | шко'ле | de: Er ist in der Schule. | h: -а → -е
type: Мы в ___. (магази'н) | магази'не | de: Wir sind im Geschäft. | h: Konsonant + е
type: Па'па на ___. (рабо'та) | рабо'те | de: Papa ist bei der Arbeit. | h: -а → -е
mc: Ich bin zu Hause. | Я до'ма. | opt: Я в до'ме.; Я на до'ма. | h: до́ма = zu Hause, ohne Präposition
mc: draußen / auf der Straße | на у'лице | opt: в у'лице; на у'лица | h: у́лица → на у́лице
tiles: Wo ist die Toilette? | Где туале'т? | opt: куда' э'то
`,
    },
    konj: {
      title: 'Verben: die zwei Konjugationen', unit: 'glagoly',
      explain: `Russische Verben haben im Präsens zwei Muster:

| | 1. Konjugation: де́лать | 2. Konjugation: говори́ть
| я | де́лаю | говорю́
| ты | де́лаешь | говори́шь
| он / она́ | де́лает | говори́т
| мы | де́лаем | говори́м
| вы | де́лаете | говори́те
| они́ | де́лают | говоря́т

**Faustregel:** Verben auf **-ать / -ять** gehören meist zur 1. Konjugation (Vokal **е**), Verben auf **-ить** zur 2. (Vokal **и**).

Einige wichtige sind unregelmäßig – am besten als Formen lernen:
- жить → я живу́, ты живёшь
- хоте́ть → я хочу́, ты хо́чешь, мы хоти́м
- люби́ть → я люблю́, ты лю́бишь

**по-ру́сски** = auf Russisch (nach говори́ть, понима́ть): Я говорю́ **по-ру́сски**.`,
      examples: `
Я чита'ю кни'гу. = Ich lese ein Buch.
Ты говори'шь по-неме'цки? = Sprichst du Deutsch?
Мы рабо'таем в Берли'не. = Wir arbeiten in Berlin.
Где вы живёте? = Wo wohnen Sie?
`,
      ex: `
type: Я ___ кни'гу. (чита'ть) | чита'ю | de: Ich lese ein Buch. | h: 1. Konjugation: я → -ю
type: Ты ___ по-ру'сски? (говори'ть) | говори'шь | de: Sprichst du Russisch? | h: 2. Konjugation: ты → -ишь
type: Мы ___ здесь. (рабо'тать) | рабо'таем | de: Wir arbeiten hier. | h: мы → -ем
type: Я ___ в Берли'не. (жить) | живу' | de: Ich wohne in Berlin. | h: жить → я живу́ (unregelmäßig)
type: Я ___ ко'фе. (хоте'ть) | хочу' | de: Ich möchte Kaffee. | h: хоте́ть → я хочу́
mc: Was machst du? | Что ты де'лаешь? | opt: Что ты де'лать?; Что ты де'лаю? | h: ты → -ешь
tiles: Ich spreche ein bisschen Russisch. | Я немно'го говорю' по-ру'сски. | opt: говори'т ру'сский
`,
    },
    vin: {
      title: 'Akkusativ: das Objekt', unit: 'kafe',
      explain: `Das direkte Objekt (wen? was?) steht im **Akkusativ**. Die gute Nachricht: Ändern muss man vor allem **feminine** Wörter.

| Genus | Nominativ | Akkusativ
| feminin -а | ры́ба | ры́б**у**
| feminin -я | семья́ | семь**ю́**
| maskulin (Dinge) | сок | сок (bleibt)
| neutrum | молоко́ | молоко́ (bleibt)
| feminin -ь | дочь | дочь (bleibt)

Maskuline **Lebewesen** bekommen -а: Я люблю́ бра́т**а**. (Das kommt später ausführlicher.)

Achtung: Bei manchen Wörtern wandert die Betonung: вода́ → во́ду.

**Bestellen:** Я бу́ду чай. / Да́йте, пожа́луйста, ры́бу.`,
      examples: `
Я люблю' му'зыку. = Ich mag Musik.
Я пью во'ду. = Ich trinke Wasser.
Я чита'ю кни'гу. = Ich lese ein Buch.
Я хочу' сок. = Ich möchte Saft.
`,
      ex: `
type: Я люблю' ___. (ры'ба) | ры'бу | de: Ich mag Fisch. | h: feminin -а → -у | w: ры'ба -> Objekt: feminin -а wird zu -у.
type: Я чита'ю ___. (кни'га) | кни'гу | de: Ich lese ein Buch. | h: feminin -а → -у
type: Я пью ___. (вода') | во'ду | de: Ich trinke Wasser. | h: вода́ → во́ду (Betonung wandert)
type: Я хочу' ___. (сок) | сок | de: Ich möchte Saft. | h: maskulines Ding bleibt gleich
mc: Ich trinke Milch. | Я пью молоко'. | opt: Я пью молоку'.; Я пью молока'. | h: Neutrum bleibt im Akkusativ gleich.
mc: Ich mag Musik. | Я люблю' му'зыку. | opt: Я люблю' му'зыка.; Я люблю' му'зыки. | h: му́зыка → му́зыку
tiles: Geben Sie mir bitte Wasser. | Да'йте, пожа'луйста, во'ду. | opt: вода' я
`,
    },
    kuda: {
      title: 'где? oder куда? – Ort und Richtung', unit: 'kuda',
      explain: `Wie im Deutschen bei „in der Schule“ / „in die Schule“ unterscheidet das Russische **Ort** und **Richtung** durch den Fall:

| Frage | Fall | Beispiel
| где? (wo?) | Präpositiv | Я **в шко́ле**.
| куда́? (wohin?) | Akkusativ | Я иду́ **в шко́лу**.

Das ist dieselbe Logik wie bei den deutschen Wechselpräpositionen (Dativ vs. Akkusativ)!

| wo? | wohin?
| в Москве́ | в Москву́
| на рабо́те | на рабо́ту
| до́ма | домо́й

**идти́ / е́хать:** идти́ = zu Fuß gehen, е́хать = fahren (beide: gerade jetzt, in eine Richtung).

| | идти́ | е́хать
| я | иду́ | е́ду
| ты | идёшь | е́дешь
| он / она́ | идёт | е́дет
| мы | идём | е́дем
| они́ | иду́т | е́дут`,
      examples: `
Куда' ты идёшь? – Я иду' домо'й. = Wohin gehst du? – Ich gehe nach Hause.
Я е'ду в Москву'. = Ich fahre nach Moskau.
Мы идём на рабо'ту. = Wir gehen zur Arbeit.
Где ты? – Я на рабо'те. = Wo bist du? – Ich bin bei der Arbeit.
`,
      ex: `
type: Я иду' в ___. (шко'ла) | шко'лу | de: Ich gehe in die Schule. | h: wohin? → Akkusativ: -у | w: шко'ле -> шко́ле ist „wo?“. Für „wohin?“ braucht es шко́лу.
type: Я е'ду в ___. (Москва') | Москву' | de: Ich fahre nach Moskau. | h: wohin? → -у
type: Я ___ домо'й. (gehe) | иду' | de: Ich gehe nach Hause. | h: идти́ → я иду́
mc: Ich bin zu Hause. | Я до'ма. | opt: Я домо'й.; Я в дом. | h: wo? → до́ма
mc: Ich gehe nach Hause. | Я иду' домо'й. | opt: Я иду' до'ма.; Я иду' в до'ме. | h: wohin? → домо́й
mc: Wohin fährst du? | Куда' ты е'дешь? | opt: Где ты е'дешь?; Куда' ты е'ду? | h: Richtung → куда́
tiles: Wir gehen zur Arbeit. | Мы идём на рабо'ту. | opt: рабо'те где
`,
    },
    umenya: {
      title: 'Haben & Mögen: у меня есть, мне нравится', unit: 'umenya',
      explain: `Russisch sagt „haben“ anders: **У меня́ есть …** = wörtlich „Bei mir gibt es …“

| Person | „ich habe“
| ich | у меня́ есть
| du | у тебя́ есть
| er | у него́ есть
| sie | у неё есть
| wir | у нас есть
| ihr / Sie | у вас есть

Das Besessene steht im **Nominativ**: У меня́ есть **соба́ка**.

**Verneinung:** У меня́ **нет** + **Genitiv**: У меня́ нет **вре́мени**, нет **маши́ны**. Für den Anfang reicht es, die häufigsten Wendungen als Ganzes zu lernen.

**Alter** mit Dativ: **Мне** три́дцать лет. – Ско́лько **тебе́** лет?

**Mögen** wie im Deutschen „gefallen“: **Мне** нра́вится му́зыка. = Mir gefällt Musik. Gefällt mehreres: Мне нра́в**ятся** кни́ги.`,
      examples: `
У меня' есть брат. = Ich habe einen Bruder.
У тебя' есть маши'на? = Hast du ein Auto?
У меня' нет вре'мени. = Ich habe keine Zeit.
Мне нра'вится Москва'. = Mir gefällt Moskau.
`,
      ex: `
mc: Ich habe einen Hund. | У меня' есть соба'ка. | opt: Я име'ю соба'ка.; Меня' есть соба'ка. | h: haben = у меня́ есть
mc: Hast du ein Auto? | У тебя' есть маши'на? | opt: У ты есть маши'на?; Ты есть маши'на? | h: du → у тебя́
mc: Ich bin 30. | Мне три'дцать лет. | opt: Я три'дцать лет.; У меня' три'дцать лет. | h: Alter: мне … лет
type: У меня' ___ вре'мени. | нет | de: Ich habe keine Zeit. | h: kein / nicht haben → нет
type: Мне ___ му'зыка. | нра'вится | de: Mir gefällt die Musik. | h: gefallen → нра́вится
tiles: Wie alt bist du? | Ско'лько тебе' лет? | opt: ты год
`,
    },
    past: {
      title: 'Vergangenheit & Aspekt', unit: 'proshloe',
      explain: `Die Vergangenheit ist einfach: Infinitiv ohne **-ть** + **-л** – und die Endung richtet sich nach dem **Geschlecht** des Subjekts, nicht nach der Person:

| Subjekt | Endung | чита́ть
| er / ich (Mann) | -л | чита́л
| sie / ich (Frau) | -ла | чита́ла
| es | -ло | чита́ло
| Plural / вы | -ли | чита́ли

„sein“ in der Vergangenheit: был, была́, бы́ло, бы́ли.

**Aspekt:** Fast jedes Verb hat ein Paar.
- **unvollendet** (Vorgang, Gewohnheit): Я **чита́л** кни́гу. = Ich habe (eine Weile) gelesen.
- **vollendet** (Ergebnis, einmal abgeschlossen): Я **прочита́л** кни́гу. = Ich habe das Buch zu Ende gelesen.

Vollendet wird oft mit einer Vorsilbe gebildet: чита́ть → **про**чита́ть, писа́ть → **на**писа́ть, де́лать → **с**де́лать, смотре́ть → **по**смотре́ть.`,
      examples: `
Вчера' я был в кафе'. = Gestern war ich im Café.
Она' была' в Москве'. = Sie war in Moskau.
Я написа'л письмо'. = Ich habe den Brief (fertig) geschrieben.
Что вы де'лали в суббо'ту? = Was habt ihr am Samstag gemacht?
`,
      ex: `
type: Вчера' он ___ до'ма. (быть) | был | de: Gestern war er zu Hause. | h: er → был
type: Вчера' она' ___ до'ма. (быть) | была' | de: Gestern war sie zu Hause. | h: sie → была́
type: Мы ___ фильм. (смотре'ть) | смотре'ли | de: Wir haben einen Film geschaut. | h: Plural → -ли
type: А'нна ___ кни'гу. (чита'ть) | чита'ла | de: Anna hat (in einem) Buch gelesen. | h: Frau → -ла
mc: Ich (Frau) war in Moskau. | Я была' в Москве'. | opt: Я был в Москве'.; Я бы'ло в Москве'. | h: Frau → была́
mc: Ich habe den Brief fertig geschrieben. | Я написа'л письмо'. | opt: Я писа'л письмо'.; Я пишу' письмо'. | h: Ergebnis → vollendet: написа́ть
tiles: Was hast du gestern gemacht? | Что ты де'лал вчера'? | opt: где де'лаю
`,
    },
  },

  texts: [
    { id: 't1', title: "Знако'мство", de: 'Kennenlernen', after: 'ya', lines: `
Приве'т! Меня' зову'т Ма'ша. = Hallo! Ich heiße Mascha.
Я из Москвы'. = Ich bin aus Moskau.
Я студе'нтка. = Ich bin Studentin.
Э'то мой друг Том. = Das ist mein Freund Tom.
Он не'мец. = Er ist Deutscher.
Он врач. = Er ist Arzt.
А ты? Отку'да ты? = Und du? Woher kommst du?
`, q: `
Отку'да Ма'ша? | из Москвы' | opt: из Берли'на; из Герма'нии
Кто Том? | врач | opt: студе'нт; учи'тель
Том ру'сский? | Нет, он не'мец. | opt: Да, он ру'сский.; Он студе'нт.
` },
    { id: 't2', title: "В кафе'", de: 'Im Café', after: 'kafe', lines: `
Официа'нт: Здра'вствуйте! Что вы бу'дете? = Kellner: Guten Tag! Was nehmen Sie?
А'нна: Я бу'ду ко'фе с молоко'м. = Anna: Ich nehme Kaffee mit Milch.
Ива'н: А я бу'ду чай. = Iwan: Und ich nehme Tee.
Официа'нт: Что ещё? = Kellner: Was noch?
А'нна: Да'йте, пожа'луйста, сыр и хлеб. = Anna: Geben Sie bitte Käse und Brot.
Ива'н: Счёт, пожа'луйста. Ско'лько сто'ит? = Iwan: Die Rechnung, bitte. Was kostet das?
Официа'нт: Пятьсо'т рубле'й. = Kellner: Fünfhundert Rubel.
`, q: `
Что пьёт А'нна? | ко'фе с молоко'м | opt: чай; во'ду
Что бу'дет Ива'н? | чай | opt: ко'фе; пи'во
Ско'лько сто'ит? | пятьсо'т рубле'й | opt: сто рубле'й; два'дцать рубле'й
` },
    { id: 't3', title: 'Мой день', de: 'Mein Tag', after: 'kuda', lines: `
У'тром я пью ко'фе. = Morgens trinke ich Kaffee.
Пото'м я иду' на рабо'ту. = Dann gehe ich zur Arbeit.
Я рабо'таю в о'фисе. = Ich arbeite im Büro.
Ве'чером я до'ма. = Abends bin ich zu Hause.
Я чита'ю кни'гу и'ли смотрю' фильм. = Ich lese ein Buch oder schaue einen Film.
За'втра я е'ду в Москву'. = Morgen fahre ich nach Moskau.
`, q: `
Что он пьёт у'тром? | ко'фе | opt: чай; сок
Где он рабо'тает? | в о'фисе | opt: в шко'ле; до'ма
Куда' он е'дет за'втра? | в Москву' | opt: в Берли'н; домо'й
` },
  ],
  gloss: {
    "и'ли": 'oder', "пото'м": 'dann; danach', "ещё": 'noch', "официа'нт": 'Kellner', "рубле'й": 'Rubel', "пятьсо'т": 'fünfhundert', 'из': 'aus',
    "Москвы'": 'Moskau (aus …)', "Ма'ша": 'Mascha (Name)', 'Том': 'Tom (Name)', "о'фисе": 'Büro (im …)', "пьёт": 'trinkt', "смотрю'": 'ich schaue',
    "бу'дете": 'werden Sie (nehmen)', "бу'дет": 'wird (nehmen)', 'что': 'was', 'кто': 'wer', "студе'нтка": 'Studentin', "А'нна": 'Anna (Name)', "Ива'н": 'Iwan (Name)',
    "рабо'тает": 'arbeitet', "е'дет": 'fährt', 'мой': 'mein', "сто": 'hundert', "Берли'на": 'Berlin (aus …)', "Герма'нии": 'Deutschland (aus …)',
  },

  pairs: `
был (war) | бил (schlug) | ы – и
мыл (wusch) | мил (lieb) | ы – и
быть (sein) | бить (schlagen) | ы – и
мат (Matt) | мать (Mutter) | hart – weich
брат (Bruder) | брать (nehmen) | hart – weich
ел (aß) | ель (Tanne) | hart – weich
шить (nähen) | жить (leben) | ш – ж
шар (Kugel) | жар (Hitze) | ш – ж
`,
};
