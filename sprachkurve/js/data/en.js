/* Englisch B1 → B2 für Deutschsprachige.
   Schwerpunkte laut Recherche: falsche Freunde, Present Perfect / since–for, Verlaufsform,
   Phrasal Verbs (263 von 439 im English Vocabulary Profile sind B2), Kollokationen, Diskursmarker. */
export default {
  code: 'en', name: 'Englisch', native: 'English', level: 'B1–B2', tts: 'en-GB', ttsAlt: ['en-US', 'en-AU'],
  accents: '',
  newPerDay: 5,
  intro: 'Du kannst schon viel – hier geht es um die typischen Fallen für Deutsche und den Wortschatz für B2. Was du kennst, überspringst du mit „Kenne ich schon“.',
  units: [
    { id: 'ff', title: 'Falsche Freunde', items: `
become | werden | ff | n: bekommen = get / receive | ex: She wants to become a doctor. = Sie will Ärztin werden.
get | bekommen; holen; werden | ex: I got a letter. = Ich habe einen Brief bekommen.
eventually | schließlich; irgendwann | ff | n: eventuell = possibly / maybe | ex: He eventually found a job. = Schließlich fand er einen Job.
possibly | eventuell; möglicherweise
actually | eigentlich; tatsächlich | ff | n: aktuell = current / up to date
current | aktuell; derzeitig | ex: the current situation = die aktuelle Lage
sensible | vernünftig | ff | n: sensibel = sensitive
sensitive | sensibel; empfindlich
gift | Geschenk | ff | n: Gift = poison
poison | Gift
chef | Koch / Köchin | ff | n: Chef = boss
boss | Chef / Chefin
mobile phone | Handy | alt: mobile; cell phone; cellphone | n: amerikanisch: cell phone
handy | praktisch; griffbereit | ff | n: Handy = mobile phone
brave | mutig | ff | n: brav = well-behaved
well-behaved | brav | alt: well behaved
bald | glatzköpfig | ff | n: bald = soon
almost | fast; beinahe | n: fast (engl.) = schnell
meaning | Bedeutung | ff | n: Meinung = opinion
opinion | Meinung | ex: In my opinion, it's too expensive. = Meiner Meinung nach ist es zu teuer.
spend | (Geld) ausgeben; (Zeit) verbringen | ff | n: spenden = donate
donate | spenden
undertaker | Bestatter / Bestatterin | ff | n: Unternehmer = entrepreneur
entrepreneur | Unternehmer / Unternehmerin
also | auch | ff | n: also (dt.) = so / therefore
so | also; deshalb | alt: therefore
` },
    { id: 'tenses', title: 'Zeitformen – typische Fallen', grammar: 'perfect', items: `
I've lived here since 2010. | Ich wohne seit 2010 hier. | alt: I have lived here since 2010; I've been living here since 2010; I have been living here since 2010 | w: I live here since 2010 -> Andauernder Zustand bis jetzt: Present Perfect – I've lived here since 2010.
I've known her for years. | Ich kenne sie seit Jahren. | alt: I have known her for years | w: I know her for years -> „seit“ + bis heute: Present Perfect.
How long have you been waiting? | Wie lange wartest du schon? | w: How long are you waiting? -> „schon“ bis jetzt: Present Perfect Progressive.
I've just finished. | Ich bin gerade fertig geworden. | alt: I have just finished
Have you ever been to London? | Warst du schon einmal in London?
I haven't decided yet. | Ich habe mich noch nicht entschieden. | alt: I have not decided yet
I've already eaten. | Ich habe schon gegessen. | alt: I have already eaten
I went there last year. | Ich war letztes Jahr dort. | w: I have been there last year -> Abgeschlossener Zeitpunkt (last year): Simple Past.
When did you arrive? | Wann bist du angekommen? | w: When have you arrived? -> Frage mit „when“: Simple Past.
I used to play football. | Früher habe ich Fußball gespielt. | n: used to = früher (regelmäßig), heute nicht mehr
I'm going to call him. | Ich werde ihn anrufen (geplant). | alt: I am going to call him
I'll help you. | Ich helfe dir (spontan angeboten). | alt: I will help you
I'm meeting Tom tomorrow. | Ich treffe Tom morgen (fest verabredet). | alt: I am meeting Tom tomorrow
since | seit (Zeitpunkt) | ex: since Monday = seit Montag
for | seit (Zeitraum); für | ex: for three weeks = seit drei Wochen
ago | vor (zeitlich) | ex: two years ago = vor zwei Jahren
so far | bisher; bis jetzt
recently | kürzlich; in letzter Zeit
by the time | bis; bis zu dem Zeitpunkt, als | ex: By the time we arrived, the film had started. = Als wir ankamen, hatte der Film schon angefangen.
I know. | Ich weiß (es). | w: I'm knowing -> Zustandsverben wie know, like, want haben keine -ing-Form.
` },
    { id: 'pv1', title: 'Phrasal Verbs: up & out', grammar: 'phrasal', items: `
give up | aufgeben | ex: Don't give up! = Gib nicht auf!
take up | (ein Hobby) anfangen | ex: I've taken up yoga. = Ich habe mit Yoga angefangen.
set up | gründen; einrichten | ex: She set up her own company. = Sie hat ihre eigene Firma gegründet.
turn up | auftauchen; erscheinen
come up with | sich ausdenken | ex: We need to come up with a plan. = Wir müssen uns einen Plan ausdenken.
look up | nachschlagen
put up with | ertragen; sich gefallen lassen | ex: I can't put up with this noise. = Ich kann diesen Lärm nicht ertragen.
end up | am Ende (irgendwo) landen | ex: We ended up in a small bar. = Am Ende landeten wir in einer kleinen Bar.
pick up | abholen; (Sprache) aufschnappen
make up | erfinden; sich versöhnen
bring up | (Thema) ansprechen; großziehen
break up | Schluss machen; sich trennen
catch up | aufholen; sich auf den neuesten Stand bringen
figure out | herausfinden; verstehen
find out | erfahren; herausfinden
run out of | (Vorrat) ausgehen | ex: We've run out of milk. = Uns ist die Milch ausgegangen.
carry out | durchführen
point out | hinweisen auf
work out | trainieren; klappen; ausrechnen | ex: It all worked out in the end. = Am Ende hat alles geklappt.
sort out | klären; in Ordnung bringen
rule out | ausschließen
stand out | herausstechen; auffallen
` },
    { id: 'pv2', title: 'Phrasal Verbs: off, on, over …', items: `
call off | absagen | ex: They called off the meeting. = Sie haben das Treffen abgesagt.
put off | verschieben; aufschieben
take off | abheben; (Kleidung) ausziehen
turn down | ablehnen; leiser stellen | ex: She turned down the job offer. = Sie hat das Jobangebot abgelehnt.
cut down on | einschränken; weniger … | ex: I'm trying to cut down on sugar. = Ich versuche, weniger Zucker zu essen.
break down | eine Panne haben; zusammenbrechen
let down | enttäuschen; im Stich lassen
get over | hinwegkommen über
take over | übernehmen
look into | untersuchen; prüfen
go through | durchmachen; durchgehen
come across | stoßen auf; zufällig finden
look forward to | sich freuen auf | ex: I'm looking forward to seeing you. = Ich freue mich darauf, dich zu sehen. | w: I'm looking forward to see you -> Nach „to“ in look forward to kommt -ing: seeing.
get along with | gut auskommen mit
keep up with | Schritt halten mit
carry on | weitermachen
hold on | warten; festhalten | ex: Hold on a second. = Warte kurz.
run into | zufällig treffen
deal with | sich befassen mit; umgehen mit
look after | sich kümmern um; aufpassen auf
set off | aufbrechen; losfahren
show off | angeben
` },
    { id: 'colloc', title: 'Kollokationen: make, do, take, have', items: `
make a decision | eine Entscheidung treffen | w: do a decision -> Entscheidung: make a decision
make a mistake | einen Fehler machen | w: do a mistake -> Fehler: make a mistake
make progress | Fortschritte machen
make an effort | sich Mühe geben
make sense | Sinn ergeben | w: make a sense -> ohne Artikel: make sense
make a difference | einen Unterschied machen; etwas bewirken
make friends | Freunde finden
do homework | Hausaufgaben machen | alt: do your homework; do my homework
do research | recherchieren; forschen
do someone a favour | jemandem einen Gefallen tun | alt: do someone a favor
do your best | dein Bestes geben | alt: do my best; do one's best
take a photo | ein Foto machen | alt: take a picture | w: make a photo -> Foto: take a photo
take a break | eine Pause machen | w: make a break -> Pause: take a break
take a risk | ein Risiko eingehen
take part in | teilnehmen an
take place | stattfinden
take advantage of | ausnutzen; nutzen
have a look | einen Blick werfen
pay attention | aufpassen; beachten
keep in touch | in Kontakt bleiben
catch a cold | sich erkälten
save time | Zeit sparen
` },
    { id: 'opinion', title: 'Meinung & Diskussion', grammar: 'conditionals', items: `
In my opinion, … | Meiner Meinung nach … | w: In my meaning -> Meinung = opinion. meaning = Bedeutung.
As far as I'm concerned, … | Was mich betrifft, … | alt: as far as I am concerned
On the one hand … on the other hand … | Einerseits … andererseits …
Having said that, … | Trotzdem …; Dennoch …
I see what you mean, but … | Ich verstehe, was du meinst, aber …
It depends on … | Es kommt auf … an. | w: It depends of -> depend on
To be honest, … | Ehrlich gesagt, …
I couldn't agree more. | Da stimme ich voll zu. | alt: I could not agree more
I'm not so sure about that. | Da bin ich mir nicht so sicher. | alt: I am not so sure about that
It's worth it. | Es lohnt sich. | alt: it is worth it
There's no point in … | Es hat keinen Sinn, … zu … | alt: there is no point in
whereas | während (Gegensatz); wohingegen
although | obwohl
despite | trotz | ex: despite the rain = trotz des Regens | w: despite of -> despite ohne „of“ (aber: in spite of)
however | jedoch; allerdings
therefore | deshalb; daher
furthermore | außerdem; darüber hinaus
nevertheless | dennoch; trotzdem
as a result | infolgedessen
unless | es sei denn; wenn … nicht | ex: unless it rains = es sei denn, es regnet
otherwise | sonst; andernfalls
` },
    { id: 'b2', title: 'B2-Wortschatz', grammar: 'passive', items: `
achieve | erreichen; schaffen | ex: She achieved her goal. = Sie hat ihr Ziel erreicht.
attempt | Versuch; versuchen
avoid | vermeiden | n: + -ing: avoid making mistakes
claim | behaupten; Anspruch
consider | in Betracht ziehen; halten für
deny | bestreiten; leugnen
encourage | ermutigen; fördern
ensure | sicherstellen
estimate | schätzen; Schätzung
involve | beinhalten; mit sich bringen; beteiligen
maintain | aufrechterhalten; behaupten
occur | vorkommen; geschehen
prevent | verhindern
reduce | verringern; reduzieren
refuse | sich weigern; ablehnen
rely on | sich verlassen auf
require | erfordern; benötigen
suggest | vorschlagen | w: suggest you to -> suggest that you … / suggest doing
tend to | dazu neigen, … zu
apparently | anscheinend; offenbar
reliable | zuverlässig
significant | bedeutend; erheblich
sufficient | ausreichend
obvious | offensichtlich
awkward | unangenehm; peinlich; ungeschickt
reluctant | widerwillig; zögerlich
thorough | gründlich
approach | Ansatz; Herangehensweise
issue | Problem; Thema; Frage
outcome | Ergebnis; Ausgang
drawback | Nachteil
benefit | Vorteil; Nutzen
opportunity | Gelegenheit; Chance
challenge | Herausforderung
requirement | Anforderung; Voraussetzung
awareness | Bewusstsein
` },
    { id: 'patterns', title: 'Verb + -ing oder to? Präpositionen', grammar: 'gerund', items: `
enjoy doing | gern tun | ex: I enjoy cooking. = Ich koche gern. | w: enjoy to do -> enjoy + -ing
mind doing | etwas dagegen haben, zu tun | ex: Do you mind waiting? = Macht es dir etwas aus zu warten?
be used to doing | gewohnt sein, zu tun | ex: I'm used to getting up early. = Ich bin es gewohnt, früh aufzustehen.
decide to do | beschließen, zu tun
manage to do | es schaffen, zu tun
afford to do | sich leisten können, zu tun
stop doing | aufhören, zu tun | n: stop to do = anhalten, um zu tun
remember doing | sich erinnern, getan zu haben | n: remember to do = daran denken, etwas zu tun
interested in | interessiert an | w: interested for -> interested in
good at | gut in | w: good in -> good at
responsible for | verantwortlich für
afraid of | Angst vor
married to | verheiratet mit | w: married with -> married to
depend on | abhängen von
on time | pünktlich
in time | rechtzeitig
at the weekend | am Wochenende | alt: on the weekend | n: amerikanisch: on the weekend
by bus | mit dem Bus
` },
  ],

  grammar: {
    perfect: {
      title: 'Present Perfect oder Simple Past?', unit: 'tenses',
      explain: `Der häufigste Fehler Deutschsprachiger: „seit“ mit dem Präsens. Im Englischen braucht ein Zustand, der **bis jetzt andauert**, das **Present Perfect**:

- ~~I live here since 2010.~~ → **I've lived here since 2010.**
- ~~I know her for years.~~ → **I've known her for years.**

**since** + Zeitpunkt (since Monday, since 2010) – **for** + Zeitraum (for three weeks, for ages).

**Simple Past** steht bei einem abgeschlossenen Zeitpunkt in der Vergangenheit – Signalwörter: yesterday, last year, ago, in 2015, when …?
- I **went** there last year. (nicht: I have been there last year)

**Present Perfect** steht ohne festen Zeitpunkt oder mit Bezug zur Gegenwart – Signalwörter: ever, never, already, yet, just, so far, recently.

**Verlaufsform:** Deutsche verwenden sie oft zu viel. Zustandsverben (know, like, want, believe, need, own) stehen fast nie in der -ing-Form: I know (nicht: I'm knowing).`,
      examples: `
I've worked here for five years. = Ich arbeite seit fünf Jahren hier.
I started this job in 2021. = Ich habe den Job 2021 angefangen.
Have you ever eaten sushi? = Hast du schon mal Sushi gegessen?
She left two hours ago. = Sie ist vor zwei Stunden gegangen.
`,
      ex: `
type: I ___ here since 2019. (work) | have worked; 've worked; have been working; 've been working | de: Ich arbeite seit 2019 hier. | h: Andauernd bis jetzt + since → Present Perfect | w: work -> „seit“ + bis heute: Present Perfect (have worked).
type: We ___ to Rome last summer. (go) | went | de: Wir sind letzten Sommer nach Rom gefahren. | h: last summer = abgeschlossener Zeitpunkt → Simple Past | w: have gone -> „last summer“ verlangt Simple Past.
type: I've known him ___ ten years. | for | de: Ich kenne ihn seit zehn Jahren. | h: Zeitraum → for | w: since -> since + Zeitpunkt, for + Zeitraum.
type: She's lived in Berlin ___ 2015. | since | de: Sie wohnt seit 2015 in Berlin. | h: Zeitpunkt → since
mc: Wann bist du angekommen? | When did you arrive? | opt: When have you arrived?; When are you arrived? | h: Fragen mit „when“ → Simple Past
mc: Ich habe es dir schon gesagt. | I've already told you. | opt: I already told you yesterday ago.; I've told you yesterday. | h: already → Present Perfect
mc: Ich verstehe dich. | I understand you. | opt: I'm understanding you.; I am understand you. | h: understand ist ein Zustandsverb – keine -ing-Form.
tiles: Wie lange lernst du schon Englisch? | How long have you been learning English? | opt: are since
`,
    },
    phrasal: {
      title: 'Phrasal Verbs: Partikeln verstehen, Trennbarkeit', unit: 'pv1',
      explain: `Phrasal Verbs sind der größte Wortschatz-Sprung von B1 zu B2. Die Partikel trägt oft eine Grundbedeutung:

| Partikel | Grundidee | Beispiele
| up | fertig, vollständig, mehr | use up, eat up, speed up, grow up
| out | heraus, entdecken, zu Ende | find out, figure out, run out
| off | weg, Abbruch | call off, set off, take off
| down | weniger, ablehnen, kaputt | cut down, turn down, break down
| over | darüber hinweg, Kontrolle | get over, take over
| on | weiter | carry on, go on, hold on

**Trennbarkeit:** Viele Phrasal Verbs mit Objekt sind trennbar: turn **the music** down = turn down **the music**. Ist das Objekt ein **Pronomen**, muss es in die Mitte: turn **it** down (nicht: ~~turn down it~~).

Untrennbar sind z. B. look after, get over, deal with, come across: look after **her** (nicht: ~~look her after~~).

Dreiteilige wie put up with, look forward to, come up with, run out of trennt man nie.`,
      examples: `
Can you turn it down, please? = Kannst du es bitte leiser machen?
I picked her up from the station. = Ich habe sie vom Bahnhof abgeholt.
Who looks after the kids? = Wer kümmert sich um die Kinder?
We've run out of time. = Uns ist die Zeit ausgegangen.
`,
      ex: `
mc: Kannst du es (das Radio) leiser stellen? | Can you turn it down? | opt: Can you turn down it?; Can you down turn it? | h: Pronomen steht in der Mitte: turn it down.
mc: Ich kümmere mich um sie. | I look after her. | opt: I look her after.; I after look her. | h: look after ist untrennbar.
type: Don't give ___! | up | de: Gib nicht auf! | h: aufgeben = give up
type: They called ___ the meeting. | off | de: Sie haben das Treffen abgesagt. | h: absagen = call off
type: I can't put up ___ this noise. | with | de: Ich kann diesen Lärm nicht ertragen. | h: ertragen = put up with
type: We've run ___ of milk. | out | de: Uns ist die Milch ausgegangen. | h: run out of
type: She came ___ with a great idea. | up | de: Sie hatte eine tolle Idee. | h: sich ausdenken = come up with
tiles: Ich habe sie vom Bahnhof abgeholt. | I picked her up from the station. | opt: took off
`,
    },
    conditionals: {
      title: 'Bedingungssätze (if-Sätze)', unit: 'opinion',
      explain: `| Typ | if-Satz | Hauptsatz | Bedeutung
| 0 | Präsens | Präsens | immer wahr
| 1 | Präsens | will + Inf. | realistisch
| 2 | Simple Past | would + Inf. | unwahrscheinlich / irreal jetzt
| 3 | Past Perfect | would have + Partizip | irreal in der Vergangenheit

**Wichtig für Deutsche:** Im if-Satz steht **nie will oder would**:
- ~~If it will rain, …~~ → **If it rains**, we'll stay at home.
- ~~If I would have time, …~~ → **If I had time**, I would help you.

**If I were you, …** = An deiner Stelle … (were für alle Personen ist üblich).

**Gemischt:** If I had studied harder (damals), I would be a doctor now (heute).

**unless** = if … not: Unless you hurry, you'll miss the bus.`,
      examples: `
If you heat ice, it melts. = Wenn man Eis erhitzt, schmilzt es.
If it rains, we'll stay at home. = Wenn es regnet, bleiben wir zu Hause.
If I had more time, I would travel more. = Wenn ich mehr Zeit hätte, würde ich mehr reisen.
If I had known, I would have called you. = Hätte ich es gewusst, hätte ich dich angerufen.
`,
      ex: `
type: If it ___ tomorrow, we'll stay at home. (rain) | rains | de: Wenn es morgen regnet, bleiben wir zu Hause. | h: Typ 1: if + Präsens | w: will rain -> Kein „will“ im if-Satz.
type: If I ___ more money, I would buy a house. (have) | had | de: Wenn ich mehr Geld hätte, würde ich ein Haus kaufen. | h: Typ 2: if + Simple Past | w: would have -> Kein „would“ im if-Satz.
type: If I had known, I ___ you. (call) | would have called; 'd have called | de: Hätte ich es gewusst, hätte ich dich angerufen. | h: Typ 3: would have + Partizip
type: If I ___ you, I'd take the job. (be) | were; was | de: An deiner Stelle würde ich den Job annehmen. | h: If I were you …
mc: Wenn du dich nicht beeilst, verpasst du den Bus. | Unless you hurry, you'll miss the bus. | opt: Unless you don't hurry, you'll miss the bus.; If you will not hurry, you miss the bus. | h: unless = if not – ohne zusätzliches not.
mc: Wenn ich Zeit hätte, würde ich dir helfen. | If I had time, I would help you. | opt: If I would have time, I would help you.; If I have time, I would help you. | h: Typ 2: if + Simple Past, would im Hauptsatz
tiles: Was würdest du an meiner Stelle tun? | What would you do if you were me? | opt: will are
`,
    },
    passive: {
      title: 'Passiv & have something done', unit: 'b2',
      explain: `**Passiv** = be (in der passenden Zeit) + Partizip Perfekt:

| Zeit | Aktiv | Passiv
| Präsens | They build houses. | Houses **are built**.
| Simple Past | They built it. | It **was built**.
| Present Perfect | They have sold it. | It **has been sold**.
| Zukunft | They will repair it. | It **will be repaired**.
| Modal | You must do it. | It **must be done**.

Der Handelnde folgt mit **by**: The book was written **by** Orwell.

**have something done** = etwas machen lassen (von jemand anderem):
- I **had my hair cut**. (Ich habe mir die Haare schneiden lassen.)
- We're **having the kitchen renovated**.

Deutsch „man“ wird oft zum Passiv: Man spricht hier Englisch. = English **is spoken** here.`,
      examples: `
The bridge was built in 1890. = Die Brücke wurde 1890 gebaut.
The meeting has been cancelled. = Das Treffen ist abgesagt worden.
I had my car repaired. = Ich habe mein Auto reparieren lassen.
English is spoken here. = Hier wird Englisch gesprochen.
`,
      ex: `
type: The bridge ___ in 1890. (build) | was built | de: Die Brücke wurde 1890 gebaut. | h: Simple Past Passiv: was + Partizip
type: The meeting has ___ cancelled. | been | de: Das Treffen ist abgesagt worden. | h: Present Perfect Passiv: has been + Partizip
type: The results will ___ published next week. | be | de: Die Ergebnisse werden nächste Woche veröffentlicht. | h: will be + Partizip
type: I had my hair ___. (cut) | cut | de: Ich habe mir die Haare schneiden lassen. | h: have + Objekt + Partizip
mc: Hier wird Englisch gesprochen. | English is spoken here. | opt: English speaks here.; Here is speaking English. | h: man / wird → Passiv
mc: Ich lasse mein Auto reparieren. | I'm having my car repaired. | opt: I let my car repair.; I'm repairing my car by someone. | h: have something done
tiles: Das Buch wurde von Orwell geschrieben. | The book was written by Orwell. | opt: from wrote
`,
    },
    gerund: {
      title: '-ing oder to-Infinitiv?', unit: 'patterns',
      explain: `Nach manchen Verben folgt **-ing**, nach anderen **to + Infinitiv** – das muss man mit dem Verb lernen.

**+ -ing:** enjoy, avoid, mind, finish, suggest, keep, consider, can't help, look forward to, be used to
- I enjoy **reading**. I'm looking forward to **seeing** you.

**+ to:** want, decide, hope, manage, refuse, afford, plan, promise, would like
- I decided **to stay**. She managed **to finish**.

**Beides, mit Bedeutungsunterschied:**
- stop **doing** (aufhören) – stop **to do** (anhalten, um zu …)
- remember **doing** (sich erinnern, es getan zu haben) – remember **to do** (daran denken)
- try **doing** (ausprobieren) – try **to do** (versuchen)

Nach **Präpositionen** steht immer -ing: interested **in learning**, good **at cooking**, before **leaving**.`,
      examples: `
I enjoy cooking for friends. = Ich koche gern für Freunde.
I can't afford to buy a new car. = Ich kann mir kein neues Auto leisten.
He stopped smoking. = Er hat mit dem Rauchen aufgehört.
Remember to lock the door. = Denk daran, die Tür abzuschließen.
`,
      ex: `
type: I enjoy ___ for friends. (cook) | cooking | de: Ich koche gern für Freunde. | h: enjoy + -ing | w: to cook -> Nach enjoy folgt -ing.
type: We decided ___ at home. (stay) | to stay | de: Wir beschlossen, zu Hause zu bleiben. | h: decide + to | w: staying -> Nach decide folgt to + Infinitiv.
type: I'm looking forward to ___ you. (see) | seeing | de: Ich freue mich darauf, dich zu sehen. | h: look forward to + -ing | w: see -> Das „to“ ist hier eine Präposition → seeing.
type: He's interested in ___ Spanish. (learn) | learning | de: Er hat Interesse daran, Spanisch zu lernen. | h: Präposition + -ing
mc: Er hat mit dem Rauchen aufgehört. | He stopped smoking. | opt: He stopped to smoke.; He stopped smoke. | h: stop + -ing = aufhören. stop to = anhalten, um …
mc: Denk daran, die Tür abzuschließen! | Remember to lock the door! | opt: Remember locking the door!; Remember lock the door! | h: remember to = daran denken (Zukunft)
mc: Ich bin es gewohnt, früh aufzustehen. | I'm used to getting up early. | opt: I'm used to get up early.; I used to get up early. | h: be used to + -ing. (I used to = früher)
tiles: Ich kann mir keinen Urlaub leisten. | I can't afford to go on holiday. | opt: going for
`,
    },
    reported: {
      title: 'Indirekte Rede', unit: 'b2',
      explain: `In der indirekten Rede rückt die Zeit meist **eine Stufe zurück**, wenn das Einleitungsverb in der Vergangenheit steht:

| direkt | indirekt
| “I **am** tired.” | She said (that) she **was** tired.
| “I **work** here.” | He said he **worked** there.
| “I **have finished**.” | She said she **had finished**.
| “I **will** call.” | He said he **would** call.
| “I **can** help.” | She said she **could** help.

Auch Orts- und Zeitangaben ändern sich: here → there, today → that day, tomorrow → the next day, yesterday → the day before.

**say** ohne Person, **tell** mit Person: She **said** (that) … / She **told me** (that) …

**Fragen** werden zu Aussagesätzen: “Where do you live?” → He asked me where I **lived**. Ja/Nein-Fragen mit **if/whether**: She asked if I was hungry.`,
      examples: `
She said she was tired. = Sie sagte, sie sei müde.
He told me he would call. = Er sagte mir, er würde anrufen.
They asked where we lived. = Sie fragten, wo wir wohnten.
She asked if I was hungry. = Sie fragte, ob ich Hunger hätte.
`,
      ex: `
type: “I am tired.” → She said she ___ tired. | was | h: am → was | w: is -> Zeit eine Stufe zurück: was.
type: “I will call you.” → He said he ___ call me. | would | h: will → would
type: “I can help.” → She said she ___ help. | could | h: can → could
type: She ___ me she was tired. | told | h: tell + Person | w: said -> say ohne Person; mit Person: told me.
mc: „Wo wohnst du?“ → He asked me … | where I lived. | opt: where do I live.; where did I live. | h: indirekte Frage = Aussagesatz-Wortstellung
mc: „Hast du Hunger?“ → She asked … | if I was hungry. | opt: am I hungry.; that I was hungry? | h: Ja/Nein-Frage → if/whether
`,
    },
    modals: {
      title: 'Modalverben in der Vergangenheit', unit: 'patterns',
      explain: `Mit **Modalverb + have + Partizip** spricht man über Vermutungen und verpasste Möglichkeiten in der Vergangenheit:

| Form | Bedeutung | Beispiel
| should have done | hätte … sollen | You should have told me.
| shouldn't have done | hätte nicht … sollen | I shouldn't have eaten so much.
| could have done | hätte … können | We could have won.
| must have done | muss … haben (sicher) | She must have forgotten.
| can't have done | kann nicht … haben | He can't have seen us.
| might have done | könnte … haben | They might have missed the train.

Achtung Aussprache: should've klingt wie „should of“ – geschrieben wird aber immer **have**.`,
      examples: `
You should have told me! = Das hättest du mir sagen sollen!
She must have forgotten. = Sie muss es vergessen haben.
We could have won. = Wir hätten gewinnen können.
He can't have seen us. = Er kann uns nicht gesehen haben.
`,
      ex: `
type: You ___ have told me! (sollen) | should | de: Das hättest du mir sagen sollen! | h: should have = hätte … sollen
type: She must have ___. (forget) | forgotten | de: Sie muss es vergessen haben. | h: must have + Partizip | w: forgot -> Partizip: forgotten.
type: We could have ___. (win) | won | de: Wir hätten gewinnen können. | h: could have + Partizip
mc: Er kann uns nicht gesehen haben. | He can't have seen us. | opt: He mustn't have seen us.; He can't saw us. | h: sichere Verneinung → can't have
mc: Du hättest das nicht tun sollen. | You shouldn't have done that. | opt: You shouldn't of done that.; You mustn't have done that. | h: geschrieben immer „have“
`,
    },
  },

  texts: [
    { id: 't1', title: 'Working from home', de: 'Homeoffice – Segen oder Fluch?', after: 'opinion', lines: `
Since the pandemic, millions of people have been working from home. = Seit der Pandemie arbeiten Millionen Menschen von zu Hause.
On the one hand, they save time because they don't have to commute. = Einerseits sparen sie Zeit, weil sie nicht pendeln müssen.
On the other hand, many find it hard to switch off in the evening. = Andererseits fällt es vielen schwer, abends abzuschalten.
Some companies claim that productivity has increased. = Manche Firmen behaupten, die Produktivität sei gestiegen.
However, others are reluctant to give up their offices. = Andere wollen ihre Büros jedoch nur ungern aufgeben.
In my opinion, a mix of both is the most sensible approach. = Meiner Meinung nach ist eine Mischung aus beidem der vernünftigste Ansatz.
Having said that, it depends on the job and on the person. = Trotzdem kommt es auf den Job und auf die Person an.
`, q: `
What is one benefit mentioned? | People save time on commuting. | opt: Offices get bigger.; Salaries go up.
What do many people find difficult? | switching off in the evening | opt: getting up early; using computers
What does the author suggest? | a mix of both | opt: only working from home; only working in the office
` },
    { id: 't2', title: 'A trip that went wrong', de: 'Eine Reise, die schiefging', after: 'pv2', lines: `
Last summer, my friend and I set off on a road trip to Scotland. = Letzten Sommer brachen mein Freund und ich zu einem Roadtrip nach Schottland auf.
After two hours, our car broke down in the middle of nowhere. = Nach zwei Stunden hatte unser Auto mitten im Nirgendwo eine Panne.
We had run out of water, and our phones had no signal. = Uns war das Wasser ausgegangen, und unsere Handys hatten keinen Empfang.
Eventually, a farmer turned up and offered to help. = Schließlich tauchte ein Bauer auf und bot seine Hilfe an.
He looked after us and even put us up for the night. = Er kümmerte sich um uns und ließ uns sogar bei sich übernachten.
In the end, it all worked out. = Am Ende hat alles geklappt.
We still keep in touch with him. = Wir stehen immer noch in Kontakt mit ihm.
`, q: `
What happened to the car? | It broke down. | opt: It was stolen.; It ran out of petrol.
Who helped them? | a farmer | opt: the police; a mechanic
What does „put us up“ mean here? | let us stay overnight | opt: made us stand up; put us in his car
` },
    { id: 't3', title: 'Learning languages as an adult', de: 'Sprachen lernen als Erwachsener', after: 'b2', lines: `
Many adults believe that it is too late to learn a new language. = Viele Erwachsene glauben, es sei zu spät, eine neue Sprache zu lernen.
Research suggests otherwise. = Die Forschung legt etwas anderes nahe.
Adults tend to learn vocabulary and grammar faster than children. = Erwachsene lernen Wortschatz und Grammatik tendenziell schneller als Kinder.
The key is regular practice rather than long sessions. = Entscheidend ist regelmäßiges Üben statt langer Sitzungen.
Reviewing words just before you forget them is especially effective. = Wörter kurz vor dem Vergessen zu wiederholen, ist besonders wirksam.
Making mistakes is not a drawback – it is part of the process. = Fehler zu machen ist kein Nachteil – es gehört zum Prozess.
`, q: `
What do many adults believe? | that it is too late | opt: that it is easy; that children learn slower
What is especially effective? | reviewing words before you forget them | opt: long sessions; avoiding mistakes
How does the text see mistakes? | as part of the process | opt: as a big drawback; as something to avoid
` },
  ],
  gloss: { pandemic: 'Pandemie', millions: 'Millionen', commute: 'pendeln', productivity: 'Produktivität', increased: 'gestiegen', offices: 'Büros', mix: 'Mischung', trip: 'Reise', nowhere: 'nirgendwo', signal: 'Empfang', farmer: 'Bauer', offered: 'bot an', research: 'Forschung', vocabulary: 'Wortschatz', practice: 'Übung', especially: 'besonders', effective: 'wirksam', mistakes: 'Fehler', process: 'Prozess' },

  pairs: `
think (denken) | sink (sinken) | th – s
thin (dünn) | sin (Sünde) | th – s
thick (dick) | sick (krank) | th – s
mouth (Mund) | mouse (Maus) | th – s
path (Pfad) | pass (Pass) | th – s
west (Westen) | vest (Weste) | w – v
wine (Wein) | vine (Rebe) | w – v
wet (nass) | vet (Tierarzt) | w – v
worse (schlechter) | verse (Vers) | w – v
bed (Bett) | bet (Wette) | Auslaut d – t
bag (Tasche) | back (Rücken) | Auslaut g – k
dog (Hund) | dock (Dock) | Auslaut g – k
prize (Preis, Gewinn) | price (Preis, Kosten) | Auslaut z – s
eyes (Augen) | ice (Eis) | Auslaut z – s
bad (schlecht) | bed (Bett) | æ – e
man (Mann) | men (Männer) | æ – e
sad (traurig) | said (sagte) | æ – e
ship (Schiff) | sheep (Schaf) | i – iː
live (leben) | leave (verlassen) | i – iː
sit (sitzen) | seat (Sitz) | i – iː
`,
};
