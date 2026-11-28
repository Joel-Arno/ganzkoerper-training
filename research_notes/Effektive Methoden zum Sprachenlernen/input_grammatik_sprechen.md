# SLA evidence on input, output, grammar, feedback, listening, pronunciation and speaking, and what a solo offline PWA can implement

Context: offline personal PWA (vanilla JS, no server, no paid APIs, no runtime LLM) on iPhone. German L1 learner; English B1–B2; Spanish, French, Russian A1.

Research note: these hosts were blocked by the session's network policy and could not be read directly: bugs.webkit.org, developer.mozilla.org, benjamins.com, weboutloud.io, textintoaudio.com. Several meta-analysis figures below therefore come from abstracts or secondary summaries, and this is marked where it applies. Claims I could not source are listed under "Gaps", not "Cited Findings".

---

## 1. Input (Krashen), output (Swain), interaction (Long), skill acquisition (DeKeyser): current consensus and what it means for a solo app learner

### Takeaway
No single hypothesis "won". Meta-analyses show that instruction and practice work: form-focused instruction has a large overall effect (g ≈ 1.06), explicit instruction does at least as well as implicit, and interaction with feedback has medium effects that last. That contradicts Krashen's strong claim that only comprehensible input matters, but input stays the necessary base. For a learner alone with an app, a workable model is: lots of comprehensible input (reading/listening) + short explicit grammar + many retrieval/production practice items with immediate feedback (skill acquisition), with interaction approximated by feedback loops. Interaction itself cannot be reproduced without a partner or LLM.

### Cited Findings
- Kang, Sok & Han (2019), "Thirty-five years of ISLA on form-focused instruction: A meta-analysis": pooled effect of L2 instruction g = 1.06 (95% CI 0.84–1.29). Only a "minor difference" between explicit and implicit instruction. Significant moderators were outcome-measure mode, learners' starting proficiency, research setting, and intensity of instruction. — [Switchboard summary](https://www.switchboardta.org/evidence/thirty-five-years-of-isla-on-form-focused-instruction-a-meta-analysis/); [figshare data collection](https://figshare.com/collections/Thirty-five_years_of_ISLA_on_form-focused_instruction_A_meta-analysis/4163639)
- A methodological critique argues that meta-analyses comparing instruction against no instruction (it names Kang, Sok & Han 2019) cannot by themselves tell practitioners which kind of instruction is best. A large "instruction vs. nothing" effect does not rank methods. — [ERIC EJ1293322](https://files.eric.ed.gov/fulltext/EJ1293322.pdf)
- Interaction: the Mackey & Goo meta-analysis on interaction/feedback is reported (secondary source) to show medium effects for classroom studies, d = 0.57 on immediate posttests and d = 0.76 on long-delayed posttests, so effects persist. — [secondary report, McGill eScholarship (Lyster)](https://escholarship.mcgill.ca/downloads/6w924g64b)
- Skill acquisition theory (DeKeyser): L2 learning is treated like other skill learning, in stages. Declarative knowledge comes first, then proceduralization, then at least partial automatization through practice. The theory has roots in behaviorist, cognitivist and connectionist psychology. — [DeKeyser & Criado 2013, encyclopedia entry (PDF)](https://digitum.um.es/digitum/bitstream/10201/142072/1/DeKeyser%20and%20Criado_Automatization_Skill%20Acquisition%20and%20Practice%20in%20Second%20Language%20Acquisition_2013.pdf)
- In DeKeyser's 1997 SSLA study of morphosyntactic rules, automatization followed a power-function learning curve, as in other cognitive skills. Rival accounts are item-based, such as instance theory (race model), which links fluency to stored examples rather than proceduralized rules. — [Cambridge core reader on skill acquisition theory](https://www.cambridge.org/core/product/DF879921EDE594E795CBD8C18A87E86E/core-reader)
- A 2025 Language Teaching research timeline (Suzuki, Maie & Hui) reviews automatization research and links it to teaching methods, which shows the theory is current in mainstream SLA. — [Language Teaching, 2025](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S026144482500059X)
- Explicit instruction beat implicit in the large early meta-analyses (Norris & Ortega 2000; Spada & Tomita 2010; see section 2). That goes against Krashen's non-interface position that taught rules don't become acquired competence. — [Spada & Tomita 2010 abstract](https://www.eas.utoronto.ca/node/790)

### Inferences
- In practice the positions now complement each other rather than compete. Input supplies the data, explicit instruction speeds up noticing, output and practice build fluency (proceduralization/automatization), and interaction/feedback makes gaps visible. This matches what the meta-analyses show. It is my synthesis, not a quoted consensus statement.
- Solo app learner: the parts an app *can* deliver are input (graded texts/dialogues with audio), short explicit rule explanations, and high-volume practice with immediate feedback. The interaction-hypothesis mechanism (negotiation of meaning with a partner) can only be approximated: scripted dialogues where the learner chooses or types a turn and gets a reaction, or "prompt then reformulate" feedback loops (section 3).
- The power-law practice curve (fast gains early, then slower) supports many short, spaced practice sessions. Fluency gains need repeated retrieval of the *same* structures in varied sentences, not one exposure.
- Because the overall effect of instruction is moderated by intensity and outcome-measure type (Kang et al.), an app should check learning with both controlled items (fill-in, choice) and freer production (build or type a sentence). Otherwise it will overestimate progress.

### Gaps
- No primary source was fetched for Swain's output hypothesis (noticing, hypothesis testing, metalinguistic function) or for recent reviews stating a "consensus". Lightbown & Spada's *How Languages Are Learned* and Ellis's syntheses would be the standard references, but none could be read.
- Exact Mackey & Goo (2007) figures come from a secondary report and could not be checked against the original.
- I found no study on "interaction" with scripted, non-AI dialogue systems for solo learners.

---

## 2. Explicit vs. implicit grammar instruction; structure of short grammar lessons; processing instruction; inductive vs. deductive; how much grammar at A1

### Takeaway
Strong, repeated meta-analytic evidence: explicit instruction (rule explanation and/or metalinguistic information) gives effects as large as or larger than implicit exposure, and they are durable. Norris & Ortega reported d ≈ 1.13 explicit vs. 0.54 implicit. Spada & Tomita found explicit > implicit for both simple and complex features, including spontaneous use. Goo et al. (2015) confirmed this with 34 studies. Kang et al. (2019) found the gap smaller. For an app, the practical recipe is short explicit rule + examples + input-based (comprehension) practice + output practice with feedback. Whether deduction or guided induction is better is not settled by any meta-analysis I could find.

### Cited Findings
- Norris & Ortega (2000), synthesis of 49 samples: explicit instruction was more effective than implicit. A secondary source reports d = 1.13 for 69 explicit treatments and d = 0.54 for 29 implicit treatments ("large" vs. "medium" by Cohen). — [secondary source (Ellis chapter, issuu)](https://issuu.com/betifca/docs/libro_ingles/33); [Norris & Ortega 2001 follow-up, Language Learning](https://www.deepdyve.com/lp/wiley/does-type-of-instruction-make-a-difference-substantive-findings-from-a-9dzVAhpcHv/)
- Shin (2010) criticized Norris & Ortega's data quality, oversimplified coding scheme and effect-size statistics, arguing these weaken its conclusions. — [Studies in Applied Linguistics & TESOL, May 2010 (DOAJ)](https://doaj.org/article/01b7af7b486a479da9c615ae8cb7c9a7)
- Spada & Tomita (2010), English grammar features classified as simple vs. complex: larger effect sizes for explicit over implicit instruction for *both* simple and complex features. Explicit instruction helped controlled knowledge and spontaneous use. — [Spada & Tomita 2010, Language Learning (abstract)](https://www.eas.utoronto.ca/node/790)
- Goo, Granena, Yilmaz & Novella (2015) updated Norris & Ortega with 34 studies and again found explicit instruction more effective than implicit. — [Goo et al. 2015, chapter in *Implicit and explicit learning of languages* (De Gruyter/Benjamins)](https://www.degruyterbrill.com/document/doi/10.1075/sibil.48.18goo/html)
- Kang, Sok & Han (2019): only a minor explicit–implicit difference within a large overall instruction effect (g = 1.06). Proficiency, setting, intensity and outcome-measure type mattered more. — [Switchboard summary](https://www.switchboardta.org/evidence/thirty-five-years-of-isla-on-form-focused-instruction-a-meta-analysis/)
- Shintani, Li & Ellis meta-analysis of comparative studies on comprehension-based instruction (which includes VanPatten's processing instruction) vs. production-based instruction. The paper notes earlier meta-analyses had not made this comparison. — [Shintani, Li & Ellis (Curtin repository, as surfaced in search)](https://espace.curtin.edu.au/bitstream/20.500.11937/54469/2/253836.pdf)

### Inferences
- Lesson structure (evidence-consistent, not tested as one package):
  1. One-screen rule in German (L1), with a contrastive note on where German differs ("Spanish *ser/estar*: German has only *sein*").
  2. 3–5 short, natural example sentences with audio, target form highlighted.
  3. Input-processing items first (VanPatten-style "structured input"): the learner must *interpret* the form to get the meaning, e.g. hear or read "*Je suis allé*" and pick past vs. present, or pick who did the action from the verb ending. No production yet.
  4. Then controlled output (choose the form → build the sentence from tiles → type the form or the full sentence), with feedback.
  5. Spaced review of the same structure in later sessions. Fold grammar items into the existing flashcard SRS as "pattern cards".
- Deductive (rule first) is the simplest default for a solo adult learner, since nobody is there to guide induction. A cheap "guided induction" option: show 3–4 example pairs, ask "What's the rule?" as a multiple-choice question, then reveal the rule. This keeps the noticing benefit without leaving the learner stuck.
- Explicit > implicit held even for complex features (Spada & Tomita), so the app need not avoid explaining hard things such as Russian cases or French subjunctive. It should, however, split them into small sub-rules (e.g. Russian accusative of inanimate masculine nouns = nominative form, before animate forms).
- A1 dose (practitioner inference, no meta-analytic support found): grammar should serve the input/phrases the learner is meeting. Roughly one micro-rule per 1–2 units, prioritizing high-frequency, high-communicative-value forms: present tense of the top verbs, gender/articles, negation, questions, and for Russian the nominative/accusative/prepositional cases and verb conjugation patterns. Formulaic chunks ("*me llamo…*", "*я хочу…*") can come before their rules.
- For English B1–B2, use explicit micro-lessons on persistent German-learner errors (present perfect vs. simple past, progressive aspect, word order in questions, false friends) rather than systematic grammar coverage.

### Gaps
- Exact Goo et al. (2015) effect sizes (my recall: explicit g ≈ 1.29 vs. implicit g ≈ 0.77) could not be verified because benjamins.com was blocked. Treat this as unverified.
- Exact Spada & Tomita effect sizes per feature type were not found.
- No processing-instruction-specific effect size was found. The Shintani, Li & Ellis results (my recall: comprehension- and production-based instruction were similarly effective on production measures, with comprehension-based slightly better on comprehension) are unverified.
- No meta-analysis of deductive vs. guided inductive instruction was found. The search pointed to a 2024 *Foreign Language Annals* meta-analysis on forms of explicit instruction, but its findings could not be read.
- No empirical source on "how much grammar at A1".

---

## 3. Corrective feedback: types, effectiveness, and how an app should respond to a wrong typed answer

### Takeaway
Corrective feedback works, with medium overall effects that last (Li 2010). In classrooms, prompts (making the learner self-correct: metalinguistic clues, elicitation, repetition, clarification) worked better than recasts (Lyster & Saito 2010). Li found implicit feedback better maintained over time, but in an app an implicit recast is easy to miss. The best app pattern is: (1) flag the error and give a short metalinguistic hint, (2) let the learner retry once, (3) then show the full correct answer with the difference highlighted, and (4) re-queue the item.

### Cited Findings
- Li (2010), *Language Learning* 60(2), 309–365: medium overall CF effect, maintained over time. Implicit feedback was better maintained than explicit. Lab studies showed larger effects than classroom studies. Shorter treatments outperformed longer ones. — [Li 2010 record, University of Auckland ResearchSpace](https://researchspace.auckland.ac.nz/handle/2292/24985?show=full)
- Lyster & Saito (2010), SSLA 32, 265–302; 15 classroom studies, N = 827: CF effects larger for prompts than recasts, most apparent on measures needing free constructed responses. Younger learners benefited more than older ones. — [Lyster & Saito 2010, SSLA (Cambridge)](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/oral-feedback-in-classroom-sla/4999EE1C8379B2BF026B148EAF373CA1); [author manuscript, UCL](https://discovery-pp.ucl.ac.uk/10066737/1/Saito%20AAM%20LIA-Lyster%20%26%20Saito-2010.pdf)
- A later review summarizes Lyster & Saito as medium effects for recasts and large effects for prompts, with prompts significantly better in within-group contrasts. — [Asian-Pacific Journal of Second and Foreign Language Education, 2020 (Springer)](https://link.springer.com/article/10.1186/s40862-020-00097-9)
- Lyster, Saito & Sato (2013) review: "reformulations" (recasts and explicit correction) supply the target form, while prompts push learners to produce it themselves. — [Language Teaching 2013 (Cambridge)](https://www.cambridge.org/core/journals/language-teaching/article/abs/oral-corrective-feedback-in-second-language-classrooms/B33FC71C12A1317DCA0CE704B7B0BC00)
- In the ASR-pronunciation meta-analysis, ASR with *explicit* corrective feedback was largely effective, and indirect feedback (e.g. dictation-style transcript only) was moderately effective. This is digital evidence favoring explicit feedback in software. — [Ngo, Chen & Lai 2024, ReCALL](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)

### Inferences
- Recommended feedback flow for typed answers (offline, rule-based):
  1. **Normalize and tolerate**: trim, case-fold, unify apostrophes, and optionally accept missing accents/ё with a gentle note ("richtig – achte auf den Akzent: *está*"). Accept listed alternative answers, and use Levenshtein distance ≤ 1–2 to classify "typo" vs. "wrong form".
  2. **First wrong attempt → prompt, not answer**: highlight the wrong token (diff), add a metalinguistic hint attached to the item or derived from the error type, e.g. "Verbendung prüfen: 1. Person Plural", "Genus: *la* (feminin)", "Akkusativ nach *в* + Richtung". Allow one retry. This copies the "prompt" category that did best in Lyster & Saito.
  3. **Second wrong attempt → explicit correction**: show the correct form with a char-level diff and a one-line rule link, and play TTS of the correct sentence.
  4. **Re-queue** the item within the session and in SRS (shorter interval). Let the learner self-grade near-misses.
- Implicit recasts ("just show the right answer") are the least noticeable in an app. Li's finding that implicit feedback is better maintained comes mostly from interactive oral settings, and making the learner find the error is the more defensible choice for typed input.
- Li's "shorter treatments > longer" and "lab > classroom" suggest that focused feedback on one target structure per session (lab-like) may be more effective than diffuse correction of everything.
- Error-type hints can be pre-authored per exercise (a small "common wrong answers → hint" map per item). This is the realistic no-LLM substitute for generative feedback.

### Gaps
- Exact per-type effect sizes (Li 2010 by type; Lyster & Saito for explicit correction) were not retrieved.
- I found no meta-analysis specifically on computer-delivered feedback for typed grammar answers (e.g. Heift's ICALL work) in this session. That is a gap for the "app" case specifically.

---

## 4. Extensive reading/listening, graded readers, short dialogues/stories; tap-to-translate integration

### Takeaway
Extensive reading has meta-analytic support for reading proficiency, including vocabulary. Jeon & Day (2016) report small-to-medium advantages, larger for adults and when ER is built into the curriculum. The ER vs. intensive/traditional reading effect is about 0.57 per a companion summary. For an app, graded short texts at the right level with audio and tap-to-gloss are well supported in principle. Specific evidence for reading-while-listening and for glosses was not retrieved here.

### Cited Findings
- Jeon & Day (2016), *Reading in a Foreign Language* 28(2), 246–265: meta-analysis of ER effects on reading proficiency (comprehension, rate, vocabulary) in ESL/EFL. Larger effect for adults than for children/adolescents. ER as part of the curriculum had the highest mean effect among ER program types. — [NFLRC / RFL item 354](https://nflrc.hawaii.edu/rfl/item/354); [ScholarSpace record](https://scholarspace.manoa.hawaii.edu/items/b52a5591-ec04-4026-816f-434361a4e899)
- A companion discussion reports a small-to-medium advantage of ER groups over intensive/traditional reading groups on immediate posttests (effect size 0.57). The search summary could not confirm whether this is the overall or the vocabulary estimate. — [ScholarSpace companion PDF](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/eebea128-afb4-47cd-8a16-453a7eff6ca1/content)
- Shadowing research argues that bottom-up listening (perceiving and recognizing words in the stream) is a trainable bottleneck. That supports listening input with transcript support at low levels. — [Hamada, RELC Journal (shadowing review)](https://journals.sagepub.com/doi/10.1177/0033688218771380)

### Inferences
- App design: a "Lesen & Hören" module of very short graded texts (A1: 50–150 words; dialogues of 6–10 lines; B1–B2 English: 300–800 word stories/articles). Each text reuses vocabulary already in the flashcard deck, at roughly 95–98% known-word coverage. That coverage threshold is commonly cited in vocabulary research (Nation, Hu & Nation) but is not sourced in this session.
- Tap-to-translate: tap a word to see the lemma + German gloss + TTS, long-press a sentence for its German translation. Offer "add to deck" from the tap, so reading feeds the SRS. Store glosses in the text's JSON (pre-authored), since there is no runtime translation API.
- Reading-while-listening: play the text with `speechSynthesis` and sentence-level highlighting (split into utterances, highlight on `onstart`/`onend`). Offer rate control (e.g. 0.7× / 0.85× / 1×). Then a "listen without text" mode for a second pass.
- Quick comprehension checks (2–3 multiple-choice or true/false questions per text) give a sense of progress without making reading feel like a test. ER works through volume and enjoyment, so heavy testing would undercut it.
- Adults benefit more (Jeon & Day), which fits this learner. "ER as part of the curriculum" suggests making reading a scheduled daily item (e.g. "1 Text pro Tag" in the plan) rather than an optional extra.

### Gaps
- No effect size was retrieved for reading-while-listening (e.g. Webb & Chang; Chang & Millett), for incidental vocabulary uptake rates from graded readers, or for computer-mediated glosses (Abraham 2008; Yanguas 2009 are the likely sources). All need checking.
- The "95–98% coverage" figure is from general knowledge, not sourced here.
- No evidence was retrieved on extensive *listening* specifically, as opposed to reading.

---

## 5. Pronunciation and speaking: HVPT, minimal pairs, shadowing, listen-and-repeat, ASR feedback; what works with Web Speech API

### Takeaway
The best-evidenced, app-friendly technique is perceptual High Variability Phonetic Training: identify minimal-pair sounds spoken by many talkers in many words, with feedback. It has medium-to-large effects on perception (79-study meta-analysis, 2025), and gains transfer partly to production. Shadowing has promising but weaker, mostly small-study evidence, mainly for prosody, fluency and comprehensibility. ASR-based training has a medium overall effect (g = 0.69), but small effects when practicing alone and on suprasegmentals. Browser TTS lets an app do listen-and-repeat, shadowing and slow playback. Real HVPT needs *multiple real or synthetic voices*, which limits what can be done with the few on-device iOS voices.

### Cited Findings
- Thomson (2018), critical synthesis of 32 HVPT studies: effectiveness for L2 sound perception and pronunciation is well documented, but HVPT is little used because studies sit in technical phonetics journals and the name puts teachers off. "Canonical" HVPT = variability in talkers + variability in phonetic contexts/words + corrective feedback. — [Uchihara, Karas & Thomson 2025, SSLA (describes Thomson 2018 and canonical HVPT)](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/high-variability-phonetic-training-hvpt-a-metaanalysis-of-l2-perceptual-training-studies/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader); [Language Log on the HVPT review](https://languagelog.ldc.upenn.edu/nll/?p=44382)
- Uchihara, Karas & Thomson (2025), meta-analysis of 79 HVPT studies: overall medium-to-large effects on L2 speech perception. — [SSLA 2025 (Cambridge)](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/high-variability-phonetic-training-hvpt-a-metaanalysis-of-l2-perceptual-training-studies/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader)
- Uchihara (2024), meta-analysis of 31 studies on whether perceptual HVPT improves production: production gains depended on learner profile (age, learning context) and training features. Transfer to production happens but varies. — [Applied Psycholinguistics 2024 (Cambridge)](https://www.cambridge.org/core/product/E38D8F5CE65DC708137B0E95F97C6BC7)
- Shadowing: a RELC Journal review stated there was no summative review of shadowing at the time. It argues shadowing improves bottom-up listening (word perception/recognition), with classroom evidence mostly from case studies in Japan. — [Hamada, RELC Journal](https://journals.sagepub.com/doi/10.1177/0033688218771380)
- 2024 Oxford systematic review on shadowing and pronunciation: shadowing can improve comprehensibility, intelligibility, accentedness, and some suprasegmentals (fluency, prosody). Evidence on segmentals was inconclusive, and the research relies too much on controlled speaking tasks. — [Oxford ORA, 2024 MSc systematic review](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
- Ngo, Chen & Lai (2024), ReCALL, ASR for ESL/EFL pronunciation: 15 studies / 38 effect sizes (2008–2021), overall g = 0.69 (medium). Explicit CF via ASR was largely effective, indirect feedback (dictation-like transcript) moderately effective. Large effect on segmentals, small on suprasegmentals. Practicing with peers gave a large effect, **practicing alone a small one**. — [ReCALL 2024 (Cambridge)](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)
- Broader CAPT meta-analysis (Almusharraf et al. 2024, *Journal of Computer Assisted Learning*): 31 experimental–control studies, 42 effect sizes, overall medium effect, with classroom use showing a large effect. — [JCAL 2024 record](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_3082509477)
- Earlier CAPT meta-analysis (Mahdi & Al Khateeb 2019, *Review of Education*): d = 0.68 across 20 studies (N = 1,014), equally effective for young and adult learners. — [Review of Education 2019](https://zendy.io/title/10.1002/rev3.3165)

### Inferences
- **Minimal-pair perception trainer (HVPT-lite)**, the highest-value pronunciation feature:
  - Two-alternative forced choice: play a word, learner taps which one they heard (e.g. EN *ship/sheep*, *bed/bad*, *thin/sin*, *west/vest*; ES *pero/perro*; FR *dessus/dessous* (y/u), *vin/vent* (nasals), *le/les*; RU *был/бил*, hard/soft consonants *мат/мать*, stress pairs *за́мок/замо́к*). Immediate right/wrong feedback, replay both.
  - Variability: rotate all `speechSynthesis` voices available for that language (iOS often offers several per language, e.g. en-US/en-GB/en-AU/en-IE/en-ZA, es-ES/es-MX, fr-FR/fr-CA), use many different words per contrast, and vary rate slightly (0.9–1.1). Caveat: synthetic voices are fewer and less variable than the 5–10 human talkers in canonical HVPT. Bundling a small set of recorded human audio files (public-domain/CC sources such as Wiktionary/Lingua Libre/Forvo-like CC recordings, if licensing permits) would come closer to canonical HVPT and would work offline. Not verified which recordings exist for each pair.
  - Short sessions (5–10 min, ~50–100 trials), tracked per contrast with accuracy charts. Retire a contrast after sustained >90% accuracy.
  - For German speakers, the obvious English targets are /æ/–/ɛ/, /θ ð/–/s z/, /w/–/v/, final voicing (*bed/bet*, since German devoices finally), and /ɪ/–/iː/. These are well-known L1-German difficulties from general knowledge, not sourced here.
- **Listen-and-repeat / shadowing with TTS**: play a sentence (option at 0.75×), pause for a gap about 1.2–1.5× the utterance length, learner repeats aloud. Then "shadow" mode: replay at normal rate and speak along. No scoring is needed, so it works offline everywhere. Evidence suggests benefits mainly for prosody/fluency/comprehensibility, so it suits sentence-level, not single-word, material.
- **Self-recording comparison**: use `MediaRecorder`/`getUserMedia` (not speech recognition) to record the learner's attempt, then play model and attempt back to back. This works offline and avoids ASR unreliability. Compatibility of `MediaRecorder` in iOS standalone mode was not verified in this session.
- **ASR-as-check** (`webkitSpeechRecognition`): use it at most as an optional "Did the machine understand you?" intelligibility check (compare transcript to the target with fuzzy matching), with explicit word-level highlighting of what didn't match. That matches the "explicit CF works best" moderator. Expectations should stay modest: solo practice showed only small effects, browser ASR on iOS is fragile (section 6), and general-purpose ASR tends to "autocorrect" toward plausible words, so it is weak for detecting segmental errors. Feature-detect it and hide it when unavailable.
- TTS cannot judge the learner. Every *production* feature beyond self-comparison depends on ASR, which is unreliable offline.

### Gaps
- No meta-analysis of shadowing was found. Kadota's work (largely Japanese-language publications) was not retrieved.
- No study was found that tests HVPT with *synthetic TTS voices* instead of human talkers. Whether TTS-based HVPT gives comparable gains is unknown.
- The 2025 Applied Psycholinguistics study comparing lower- vs. higher-variability multi-talker training was surfaced but not read ([link](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2755FEDEFB74EC4A3DD83011015BCB97/S0142716425000141a.pdf/comparing-lower-and-higher-variability-multi-talker-perceptual-training.pdf)). It could show how many talkers are really needed, which matters for a TTS-voice approach.
- No evidence was retrieved on HVPT for Russian/Spanish/French contrasts specifically. Most studies are English-L2.

---

## 6. Technical reality check (late 2026): Web Speech API on iOS Safari and home-screen PWAs

### Takeaway
`speechSynthesis` (TTS) works in iOS Safari and is the dependable building block. It exposes on-device Apple voices, but not every downloaded voice (open WebKit bugs), and the voice list should be loaded defensively. `webkitSpeechRecognition` has existed since Safari 14.1 but long did **not** work in home-screen (standalone) web apps (WebKit bug 225298). 2026 reports say it returns results in standalone mode on iOS 26.6–27.2, but it remains buggy, especially after audio playback. Build speech recognition as an optional, feature-detected extra, and treat TTS + perception drills + self-recording as the core.

### Cited Findings
- iOS 14.5 / Safari 14.1 added the Speech Recognition API. In a 2021 test it was detectable in home-screen web apps but "nothing happens" in standalone mode. — [firt.dev, iOS 14.5 review](https://firt.dev/ios-14.5/)
- WebKit bug 225298 states that Speech Recognition is not available in web apps added to the Home Screen "for now". At least one 2026 project hides its mic button in standalone mode (detected via `navigator.standalone`) for that reason, and also in iOS in-app webviews, where the API exists but doesn't work. — [practice-journal PR #338 (GitHub), citing WebKit bug 225298](https://github.com/megulus/practice-journal/pull/338)
- A caniuse pull request (on "undocumented Safari 26+ features") states that `webkitSpeechRecognition` returns results in standalone Home Screen web apps on iOS 26.6 through 27.2, citing WebKit bugs 321436, 326069 and 331739. It notes none of these reports cover SFSafariViewController, and it does not say whether recognition is on-device or server-based. — [Fyrd/caniuse PR #7609](https://github.com/Fyrd/caniuse/pull/7609)
- Known iOS recognition bugs (W3C web-speech-api issue #96 thread):
  - Since 2021, `onresult` can stop after the first phrase in continuous mode, with no `onerror`/`onend`.
  - Jan 2026: on iOS/iPadOS 18.7.3 and 26.2, recognition silently fails after an `HTMLAudioElement` has played audio, and sometimes recovers after 10–15 s.
  - A Safari engineer attributed this to the AudioSession being deactivated during recognition (WebKit bug 317741).
  - Switching playback to the Web Audio API fixed it for one reporter.
  - Aug 2026: WebKit bug 321436 reports recognition breaking on the next `start()` after an `<audio>` element finishes, on iOS 26.6, in both Safari and an installed standalone PWA.
  - The spec maintainer closed the issue as an implementation bug.
  
  — [WebAudio/web-speech-api issue #96](https://github.com/WebAudio/web-speech-api/issues/96)
- `speechSynthesis` voices: as of Nov 2026, Safari/WebKit still does not expose every iOS-downloaded voice via `getVoices()`. WebKit only wraps the platform-provided list, and bugs 290497 and 250665 remain open ("NEW"). The workaround is to refresh the voice list on `voiceschanged`, `pageshow` and `visibilitychange`, and to test on a physical iPhone. — [english-mastery-mobile PR #34 (GitHub), Nov 2026](https://github.com/jajagood777-sys/english-mastery-mobile/pull/34)
- Developer reports disagree on whether Safari returns the voice list synchronously on first call or only after `voiceschanged`. Careful guidance is: call `getVoices()`, listen for `voiceschanged`, and stop waiting after a few seconds. Older reports also say iOS speech synthesis stops when Safari is backgrounded. — summary of developer sources: [The State of Speech Synthesis in Safari (weboutloud)](https://weboutloud.io/bulletin/speech_synthesis_in_safari/), [talkrapp lessons learned](https://talkrapp.com/speechSynthesis.html), [addpipe deep dive](https://blog.addpipe.com/a-deep-dive-into-the-web-speech-api/) (snippets only; pages not fully read)
- Home-screen PWAs in the EU: removal of standalone PWAs around iOS 17.4 was reversed, per 2026 PWA-limitation guides. — [MagicBell 2026 guide](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide); [tappwa 2026](https://tappwa.com/blog/ios-pwa-limitations-2026)

### Inferences
- **TTS (core feature, works offline with on-device voices)**:
  - Choose a voice per target language by `lang` prefix (`en`, `es`, `fr`, `ru`), prefer `localService === true` voices for offline use, and let the learner pick in settings (store the `voiceURI`).
  - Make the first `speak()` happen directly in a tap handler. Developer guides commonly report that iOS blocks speech started outside a user gesture (e.g. after an `await`).
  - Russian TTS voices exist on iOS (e.g. "Milena") from general knowledge. Their presence on the user's device needs checking at runtime, and the app should show "keine russische Stimme gefunden → in iOS-Einstellungen > Bedienungshilfen > Gesprochene Inhalte > Stimmen laden" if none is found. Downloaded voices may still be invisible to Safari (bugs 290497/250665).
- **Rate (slow playback)**: offer 0.6–1.0 steps. `SpeechSynthesisUtterance.rate` is a multiplier (1 = normal). Very low values may sound unnatural, so for beginners a mix works well: normal speed with pauses inserted between chunks (split the sentence into phrases and queue utterances) alongside a moderately reduced rate (~0.75–0.85).
- **Speech recognition (optional)**:
  - Feature-detect `window.SpeechRecognition || window.webkitSpeechRecognition`. Treat it as available only if a test `start()` produces `onstart`.
  - Allow a "use in Safari tab" fallback message if standalone fails on older iOS.
  - Never play TTS through an `<audio>` element right before recognition. `speechSynthesis` itself may also trigger AudioSession issues (not verified), so add a short delay or a `stop()`/re-create of the recognizer after TTS ends.
  - Set `interimResults` false and `continuous` false (single-utterance mode), and restart for each attempt.
  - Expect a microphone permission prompt and possibly a speech-recognition permission prompt. Expect that recognition may need a network connection (unverified, see Gaps), so the "offline" promise cannot cover ASR.
- **Robust offline core** that needs no ASR: TTS playback, minimal-pair listening, listen-and-repeat/shadowing, self-recording via `MediaRecorder` with playback, and typed or tile-based production.

### Gaps
- **Network/on-device for Safari speech recognition**: not confirmed. Safari's implementation is commonly said to rely on Apple's Siri/Dictation speech services, which may require "Siri & Dictation" to be enabled and may send audio to Apple unless on-device dictation is supported for the language. None of the retrieved sources state this, and MDN/WebKit pages were blocked. Test on device in airplane mode for each of en/es/fr/ru.
- **Permission prompts**: the exact iOS prompts (microphone + "Speech Recognition" privacy prompt; per-site vs. per-app in standalone mode; whether they repeat every session in standalone PWAs) were not documented in the sources retrieved.
- **Chrome's on-device recognition** (`processLocally` / `SpeechRecognition.available()` / `install()` in recent Chromium) was not verified because MDN was blocked. In any case it is irrelevant on iPhone, where every browser uses WebKit.
- **Rate parameter specifics**: spec range (0.1–10, default 1, from general knowledge) and iOS behavior at low rates were not verified. MDN was blocked.
- **Exact list of iOS voices per language** in iOS 26/27 and which are exposed to Safari was not retrieved.
- Primary WebKit bug pages (225298, 317741, 321436, 326069, 331739, 290497, 250665) could not be read directly (bugs.webkit.org blocked). Their status is taken from GitHub threads.

---

## 7. Writing/output practice: sentence production, translation, sentence building (word tiles) for beginners

### Takeaway
Output practice is supported by skill acquisition theory (practice → proceduralization → automatization) and by the finding that instruction effects are larger and corrective feedback differences show up most clearly on free constructed-response measures. Comprehension-based and production-based instruction have been compared meta-analytically (Shintani, Li & Ellis), which supports a mix of both rather than input alone. No direct evidence was found specifically on word-tile ordering or translation exercises in apps. A sensible progression for A1 is recognition → tile ordering → typing with a hint → free typing/translation from German, with feedback at each step.

### Cited Findings
- Skill acquisition theory: declarative knowledge must be proceduralized and partly automatized through practice. Practice is the mechanism, not just exposure. — [DeKeyser & Criado 2013 (PDF)](https://digitum.um.es/digitum/bitstream/10201/142072/1/DeKeyser%20and%20Criado_Automatization_Skill%20Acquisition%20and%20Practice%20in%20Second%20Language%20Acquisition_2013.pdf)
- Automatization follows a power-law curve (DeKeyser 1997): large early gains, then diminishing returns, which needs repeated practice over time. — [Cambridge core reader on SAT](https://www.cambridge.org/core/product/DF879921EDE594E795CBD8C18A87E86E/core-reader)
- CF effects (prompts > recasts) were most apparent on free constructed-response measures, which shows that output tasks reveal and drive learning that multiple-choice items can miss. — [Lyster & Saito 2010, SSLA](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/oral-feedback-in-classroom-sla/4999EE1C8379B2BF026B148EAF373CA1)
- In Kang, Sok & Han (2019), outcome-measure mode significantly moderated instruction effects, so how learning is tested (e.g. selected vs. constructed response) changes measured gains. — [Switchboard summary](https://www.switchboardta.org/evidence/thirty-five-years-of-isla-on-form-focused-instruction-a-meta-analysis/)
- Spada & Tomita (2010): explicit instruction improved spontaneous use as well as controlled knowledge. — [Spada & Tomita 2010](https://www.eas.utoronto.ca/node/790)
- Shintani, Li & Ellis compared comprehension-based vs. production-based grammar instruction meta-analytically. — [Shintani, Li & Ellis](https://espace.curtin.edu.au/bitstream/20.500.11937/54469/2/253836.pdf)

### Inferences
- Production ladder per structure/sentence (all offline, rule-checkable):
  1. **Recognize**: choose the correct sentence or form (low load).
  2. **Word-tile ordering**: German prompt → arrange L2 tiles, with 1–3 distractor tiles that target typical errors (wrong gender article, wrong case ending, German-like word order). This adds a decision beyond pure ordering. Tiles make A1 production possible without spelling burden, especially for Cyrillic. Tiles alone limit retrieval, so the app should move on to typing once accuracy is high.
  3. **Cloze typing**: type only the target form in a sentence (e.g. the verb ending, the case ending).
  4. **Full translation from German**: type the whole sentence, accepting multiple pre-authored correct variants with tolerant matching. Feedback as in section 3.
  5. **Spoken production (optional)**: say the sentence; compare via ASR where it works, otherwise self-check against TTS.
- Translation L1→L2 fits a German learner without a teacher. It creates a clear target that a rule-based checker can grade. The main engineering cost is authoring answer variants. Keep sentences short and formulaic at A1 to keep the variant space small.
- Cyrillic input: offer an on-screen Russian keyboard hint, or accept phonetic Latin transliteration in early levels. The learner may not have the iOS Russian keyboard enabled. This is an inference, untested.
- English B1–B2 output: sentence-transformation tasks (rewrite in present perfect/passive/reported speech), and "write one sentence about your day using X" with self-assessment against a model answer. Free writing can't be graded without an LLM, so a model answer and a checklist are the realistic substitute.
- The power law argues for re-practicing the same structures across many lexicalizations (substitution drills that vary nouns/verbs) spread over days, rather than one massed block.

### Gaps
- I found no experimental studies or meta-analyses on word-tile/sentence-scramble exercises, or on L1→L2 translation exercises in apps (Duolingo-style), in this session. Duolingo's own efficacy reports exist but were not retrieved, and they are not independent evidence.
- Swain's output-hypothesis studies (noticing via output, pushed output) were not retrieved.
- Recalled Shintani, Li & Ellis findings (both types effective; comprehension-based competitive for production) remain unverified.
