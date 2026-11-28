# Memory Science for Language Learning: Spaced Repetition, Retrieval Practice and Desirable Difficulties, and How to Implement Them in an Offline Flashcard/Quiz App

Scope: evidence on spacing, retrieval practice, feedback, interleaving, rating scales and sleep for L2 vocabulary and phrases, plus implementation details (formulas, default parameters, scheduling rules) for a client-only vanilla-JS PWA with localStorage, no server and no ML training. The learner is a German native speaker: English B1–B2; Spanish, French and Russian A1.

Research date: 2026-11-28. Network notes: Wiley, Cambridge Core, gwern.net and uwo.ca could not be fetched from this session, so several paper results come from abstracts or search snippets. Those are marked where it matters. The FSRS formulas and parameters were read directly from current source code and the official wiki on GitHub (py-fsrs 6.3.3, awesome-fsrs wiki, srs-benchmark README, Anki manual source).

---

## 1. Spacing effect for L2 vocabulary: evidence, best intervals, expanding vs. equal spacing

### Takeaway
Spacing is one of the best-supported effects in learning research. The ideal gap between study sessions grows with how long you need to remember: about 20–40% of the retention interval for a 1-week test, but only about 5–10% for a 1-year test. For L2 learning specifically, a 2022 meta-analysis found a medium-to-large spacing benefit, and longer spacing beat shorter spacing on delayed tests. Expanding and equal spacing show no reliable difference in L2 studies. Adaptive spaced-repetition (SRS) algorithms produce expanding intervals anyway, because each successful review makes memory more stable.

### Cited Findings
- **Cepeda et al. 2006 meta-analysis** (Psychological Bulletin 132(3), 354–380): 839 assessments of distributed practice in 317 experiments from 184 articles. The gap between sessions (inter-study interval, ISI) and the retention interval jointly determine final retention, and "the ISI producing maximal retention increased as retention interval increased." The review covered massed vs. spaced practice, lag (shorter vs. longer gaps) and expanding-ISI effects — [PubMed 16719566](https://pubmed.ncbi.nlm.nih.gov/16719566/); full text via [eScholarship](https://escholarship.org/uc/item/3rr6q10c)
- For verbal material, more than 80% of studies in Cepeda et al. 2006 showed a benefit from distributed practice. This comes from a search summary of the full text and was not verified directly — [Cepeda et al. 2006 PDF (evullab)](https://www.evullab.org/pdf/CepedaPashlerVulWixtedRohrer-PB-2006.pdf)
- **Cepeda, Vul, Rohrer, Wixted & Pashler 2008 ("temporal ridgeline")** (Psychological Science 19(11), 1095–1102): more than 1,350 participants learned facts, reviewed them after a gap of up to 3.5 months, and took a final test up to 1 year later. For any fixed test delay, performance first rose and then slowly fell as the gap grew (an inverted U). Measured as a share of the test delay, the best gap fell from about 20–40% of a 1-week delay to about 5–10% of a 1-year delay. The authors concluded that many educational practices are "highly inefficient" — [PubMed 19076480](https://pubmed.ncbi.nlm.nih.gov/19076480/); [PDF](https://www.evullab.org/pdf/CepedaVulRohrerWixtedPashler-PS-2008.pdf). (The in-press manuscript gives about 5% for the 1-year optimum; the published abstract gives 5–10% — [eScholarship](https://escholarship.org/uc/item/0kp5q19x).)
- **Kim & Webb 2022 meta-analysis** ("The Effects of Spaced Practice on Second Language Learning: A Meta-Analysis," Language Learning 72(1), 269–319): 98 effect sizes from 48 experiments (N = 3,411). Spacing had a medium-to-large effect on L2 learning. Shorter and longer spacing were equally effective on immediate posttests, but longer spacing was more effective on delayed posttests — [British Library record](https://eld.bl.uk/catalog/100152978253_0x000001) (abstract read via search snippet; Wiley was not reachable). Secondary papers describe the effect size differently: one calls it "small to medium" and one cites 37 studies. Treat the 48-experiment abstract figures as authoritative — [SSLLT article citing it](https://pressto.amu.edu.pl/index.php/ssllt/article/view/35602)
- **Nakata 2015** (SSLA 37, 677–711; doi:10.1017/S0272263114000825): 128 Japanese university students learned 20 English–Japanese word pairs. The study crossed spacing type (expanding vs. equal) with amount of spacing (massed, short, medium, long). It found a "limited, yet statistically significant" advantage for expanding spacing and is described as the first L2 study to show one — [Cambridge Core](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-expanding-and-equal-spacing-on-second-language-vocabulary-learning/D1D796306985C52F9BE7A1200AC50DB9)
- Other expanding-vs-equal findings are mixed. Secondary summaries report that Schuetze (2015) found expanding spacing better short-term but equal spacing better long-term, that Kang et al. (2014) found no delayed-test difference, and that a later Nakata review found no L2 vocabulary study showing reliable benefits of expanding spacing. These come from search-snippet summaries of the SSLLT literature and could not be checked against the originals — [SSLLT (pressto.amu.edu.pl)](https://pressto.amu.edu.pl/index.php/ssllt/article/view/49487)
- **Bahrick, Bahrick, Bahrick & Bahrick 1993** (Psychological Science 4(5), 316–321): four adults learned and relearned 300 English–foreign word pairs over 9 years, with 13 or 26 relearning sessions at 14-, 28- or 56-day intervals. Thirteen sessions at 56-day spacing gave retention comparable to 26 sessions at 14-day spacing. Longer gaps slowed learning slightly during training (about twice as many trials to reach the criterion at the second session), but retention was "substantially higher" — [FIU Digital Commons](https://digitalcommons.fiu.edu/psychology_fac/50)
- **Kornell 2009** (Applied Cognitive Psychology 23, 1297–1317): across three experiments with GRE-type word pairs on flashcards, studying one large stack (more spacing between repetitions of each card) beat four small stacks studied separately (massing). Spacing also beat cramming the day before the test. Spacing was better for 90% of participants, yet after the first session 72% believed massing had worked better — [CiNii record](https://cir.nii.ac.jp/crid/1361699994055985152)
- **Dunlosky et al. 2013** (Psychological Science in the Public Interest 14(1), 4–58): of 10 techniques reviewed, only practice testing and distributed practice received the "high utility" rating. Interleaved practice was rated moderate, and rereading, highlighting and the keyword mnemonic were rated low — [APS press release](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html)

### Inferences
- For an SRS app the "expanding vs. equal" question is mostly settled by design. Lab studies compare fixed schedules before a single test. In FSRS, stability grows multiplicatively after each success, so intervals expand automatically, and the size of each expansion depends on the evidence (see Q2).
- The Cepeda ridgeline supports a retention-interval-relative rule: the longer you want to keep a word, the longer the gaps should become. FSRS-type schedulers implement this implicitly, because the interval is set by the predicted forgetting curve.
- Kornell 2009 and the metacognition finding argue against letting users fall back to small, massed "re-drill until perfect" stacks as the main mode. Keep one mixed queue of due cards; if a cram mode exists, label it as such.
- Learners misjudge what works (72% preferred massing). The app should show actual retention statistics so learners trust the schedule.

### Gaps
- The full Kim & Webb 2022 moderator results (expanding vs. equal, ISI bands, receptive vs. productive outcomes, intentional vs. incidental learning) could not be retrieved because Wiley was blocked. I recall from memory, unverified, that their abstract reports no significant expanding-vs-equal difference. Check against the original.
- Cepeda 2006's conclusion on expanding vs. fixed ISI could not be confirmed in this session.
- No source found giving a specific optimal first gap (for example "1 day vs. 3 days") for L2 words in adult A1 learners beyond the ridgeline ratios.

---

## 2. Spaced-repetition algorithms compared (SM-2, FSRS, HLR, Leitner) and exact FSRS formulas

### Takeaway
On the largest public benchmark (about 10k Anki users, 350M evaluated reviews), FSRS-6 and FSRS-7 predict recall far better than Duolingo's half-life regression (HLR) and other simple models. SM-2 and Leitner are not in the current results table. FSRS-6 (21 parameters, closed-form intervals) is the best fit for a vanilla-JS offline app: the formulas below take about 100 lines of code, and the published default parameters work without any training. FSRS-7 (34 parameters, intervals found by an iterative solver, two stabilities) is newer and somewhat more accurate. It is now the default in ts-fsrs v6, but it is much harder to hand-implement, and Anki itself still appeared to be on FSRS-6 in mid-2026. The desired-retention default is 0.9 everywhere.

### Cited Findings

**Benchmark (open-spaced-repetition/srs-benchmark, current README)**
- Dataset: anki-revlogs-10k, about 10,000 Anki users and about 727M reviews. 9,999 collections and 349,923,850 reviews were used for evaluation without same-day reviews. Data are split by time (sklearn `TimeSeriesSplit`, train on older reviews, test on newer ones). Metrics are Log Loss and RMSE(bins), which measure calibration (lower is better), and AUC, which measures discrimination (higher is better) — [srs-benchmark README](https://github.com/open-spaced-repetition/srs-benchmark)
- Selected results without same-day reviews (Log Loss / RMSE(bins) / AUC):

  | Algorithm | Parameters | Log Loss↓ | RMSE(bins)↓ | AUC↑ |
  | --- | --- | --- | --- | --- |
  | GRU | 503 | 0.3328 | 0.0549 | 0.7324 |
  | FSRS-7 | 34 | 0.3401 | 0.0634 | 0.7167 |
  | FSRS-6 | 21 | 0.3460 | 0.0653 | 0.7034 |
  | FSRS-5 | 19 | 0.3561 | 0.0742 | 0.7010 |
  | FSRS-7, default parameters (no per-user training) | 0 | 0.3620 | 0.0910 | 0.7029 |
  | FSRS-4.5 | 17 | 0.3625 | 0.0764 | 0.6891 |
  | AVG (constant) | 0 | 0.3945 | 0.1034 | 0.4997 |
  | ACT-R | 5 | 0.4033 | 0.1074 | 0.5225 |
  | HLR (Duolingo) | 3 | 0.4694 | 0.1275 | 0.6369 |
  | Ebisu v2 | 0 | 0.4989 | 0.1627 | 0.6051 |

  The best model, RWKV-Instant (2.76M parameters, log loss 0.2773, AUC 0.8329), also uses review duration, daily counts, sibling and deck information, and is trained across users. MOVING-AVG, a baseline with no parameters, reaches log loss 0.3369 but AUC only 0.7001 — [srs-benchmark README](https://github.com/open-spaced-repetition/srs-benchmark)
- SM-2 and Leitner do not appear in the current results table. The README only mentions an older "Benchmark FSRS-5/FSRSv4/FSRSv3/HLR/LSTM/SM2" command and points to separate repositories for comparisons with SuperMemo 15/16/17 (fsrs-vs-sm15 and fsrs-vs-sm17) — [srs-benchmark README](https://github.com/open-spaced-repetition/srs-benchmark)
- FSRS-7 "should be shipped" in Anki with recency weighting and scheduling penalties. The penalties exist to prevent extremely short same-day intervals at 97–99% retention and large interval jumps at low retention — [srs-benchmark README](https://github.com/open-spaced-repetition/srs-benchmark)
- A third-party guide (Jiten) says Anki still runs FSRS-6, with 21 parameters vs. FSRS-7's 34. An AnkiWeb forum index from mid-2026 has a thread titled "When will Anki integrate FSRS-7?". No official release note confirming FSRS-7 in Anki was found — [Jiten FSRS guide](https://jiten.moe/guides/tuning-fsrs)
- ts-fsrs (the official TypeScript library, MIT licence, package version 6.0.1) supports FSRS 3/4/4.5/5/6/7. Its README says `DefaultScheduler()` in ts-fsrs v6 "defaults to FSRS-7" and that ts-fsrs v6 requires Node.js >= 24. A separate `@open-spaced-repetition/binding` package handles parameter training (FSRS-6/7) — [ts-fsrs README](https://github.com/open-spaced-repetition/ts-fsrs)

**FSRS-6 exact formulas (verbatim logic from py-fsrs 6.3.3 `fsrs/scheduler.py` and the official wiki)**
- Symbols: R = retrievability (probability of recall); S = stability in days, defined as the interval at which R = 90%; D = difficulty in [1, 10]; grade G: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy — [FSRS wiki "The Algorithm"](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)
- **FSRS-6 default parameters w[0..20]:** `[0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542]` — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm); identical in [py-fsrs scheduler.py](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Forgetting curve:** `DECAY = -w[20]`, `FACTOR = 0.9^(1/DECAY) - 1`, `R(t,S) = (1 + FACTOR * t / S)^DECAY`. FACTOR is chosen so that R(S,S) = 0.9. With w20 = 0.1542, FACTOR ≈ 0.98035. In py-fsrs, t is whole elapsed days (`(now - last_review).days`, floored, min 0); a card never reviewed has R = 0 — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Interval:** `I = (S / FACTOR) * (desired_retention^(1/DECAY) - 1)`, then `round()`, minimum 1 day, maximum `maximum_interval` (default 36500). At r = 0.9, I = S — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Initial stability:** `S0(G) = w[G-1]` (Again 0.212 d, Hard 1.2931 d, Good 2.3065 d, Easy 8.2956 d), clamped to at least 0.001 — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Initial difficulty:** `D0(G) = w[4] - e^(w[5]*(G-1)) + 1`, clamped to [1, 10] for the card's first difficulty — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Difficulty update:** `ΔD = -w[6]*(G-3)`; linear damping `D' = D + ΔD*(10-D)/9`; mean reversion `D'' = w[7]*D0(4) + (1-w[7])*D'`; clamp to [1, 10]. In py-fsrs the mean-reversion target D0(4) is computed **unclamped**, which is about −4.77 with the defaults, but w7 = 0.001 makes the pull tiny. D0(4) replaced D0(3) as the mean-reversion target from FSRS-5 onward — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py); [FSRS wiki, FSRS-5 section](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)
- **Stability after successful recall (G = 2, 3 or 4), review at least 1 day after the last one:** `S'r = S * (1 + e^(w[8]) * (11-D) * S^(-w[9]) * (e^((1-R)*w[10]) - 1) * hardPenalty * easyBonus)`, where hardPenalty = w[15] (0.6014) if G = 2, else 1, and easyBonus = w[16] (1.8729) if G = 4, else 1 — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Stability after a lapse (G = 1):** `S'f = min( w[11] * D^(-w[12]) * ((S+1)^(w[13]) - 1) * e^((1-R)*w[14]),  S / e^(w[17]*w[18]) )`, so post-lapse stability can never exceed the pre-lapse value — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Same-day (short-term) stability, review less than 1 day after the last one:** `S' = S * e^(w[17]*(G-3+w[18])) * S^(-w[19])`. For G >= 2 the increase factor is clamped to at least 1. S still converges as it grows — [FSRS wiki, FSRS-6](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm); [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Update order:** every review computes the new S first (using the current R and the old D), then the new D. On the very first rating, S0 and D0 are used instead — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **What the formulas imply (wiki):** a higher D gives a smaller stability increase; a higher S gives a smaller increase (stability saturates); a lower R at review gives a larger increase, so "the best time to review is when you almost forgot it" (if recall succeeds). Hard counts as a success, so Hard must never be used as a failing grade — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)
- **Scheduler defaults and state machine (py-fsrs):**
  - Defaults: `desired_retention = 0.9`; `learning_steps = [1 min, 10 min]`; `relearning_steps = [10 min]`; `maximum_interval = 36500`; `enable_fuzzing = true`.
  - Learning state: Again resets to step 0. Hard on step 0 gives the average of the first two steps (or 1.5× the step if there is only one), and on later steps repeats the current step. Good advances one step, or graduates to Review after the last step with interval I(S). Easy graduates immediately.
  - Review state: Again moves the card to Relearning (or, with no relearning steps, straight to interval I(S)); Hard, Good and Easy give interval I(S).

  — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Fuzz:** applied only to Review intervals of at least 2.5 days. `delta = 1 + 0.15*overlap(2.5–7 d) + 0.10*overlap(7–20 d) + 0.05*overlap(>20 d)`; the interval is drawn uniformly from the integers `[max(2, round(I-delta)), min(round(I+delta), max_ivl)]` — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Parameter bounds** (useful for validating stored or edited parameters): lower `[0.001×4, 1.0, 0.001, 0.001, 0.001, 0, 0, 0.001, 0.001, 0.001, 0.001, 0, 0, 1.0, 0, 0, 0, 0.1]`; upper `[100×4, 10, 4, 4, 0.75, 4.5, 0.8, 3.5, 5, 0.25, 0.9, 4, 1, 6, 2, 2, 0.8, 0.8]` — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)

**Earlier FSRS versions (for reference)**
- FSRS-5 (19 parameters): `[0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621]`; same-day formula `S' = S*e^(w17*(G-3+w18))`, with no S^-w19 term — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)
- FSRS-4.5 (17 parameters): `[0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755]`; fixed `DECAY = -0.5`, `FACTOR = 19/81`. FSRS v4 used `DECAY = -1`, `FACTOR = 1/9` — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)

**FSRS-7 (newest; summary of structure)**
- The memory state is (S_long, S_short, D), with 34 parameters, 11 of which shape the forgetting curve. R is a weighted average of a short-term and a long-term power curve; the weights depend on S_short, S_long and D. FSRS-7 works with fractional days, so it can model same-day reviews. The interval **cannot be computed in closed form** and has to be solved iteratively. Successful reviews use `S_Inc = 1 + e^(w_a - 1.5)*(11-D)*S^(-w_{a+1})*(e^((1-R)*w_{a+2}) - 1)*H*E` (a = 7 for long-term, a = 15 for short-term). The lapse formula no longer uses D. The difficulty update is `D' = clamp(0.01*D_init(4) + 0.99*(D + ΔD), 1, 10)` with `ΔD = -w6*(G-3)*(10-D)/9*L`, where L = R + 0.1 for Again and 1 otherwise. Initially S_short,0 = 0.8 × S_long,0 — [FSRS wiki, FSRS-7](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)
- **Conflict:** the wiki lists FSRS-7 defaults (`init_w` from fsrs_v7.py) starting `[0.1104, 2.2395, 3.9221, 11.7841, ...]`, while the srs-benchmark README "Default Parameters" section lists FSRS-7 values starting `[0.041, 2.4175, 4.1283, 11.9709, ...]`. These are probably different vintages (initialization values vs. median optimized values). Use the library's shipped values if you implement FSRS-7 — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm) vs. [srs-benchmark README](https://github.com/open-spaced-repetition/srs-benchmark)

**SM-2 (SuperMemo 1987; basis of Anki's legacy scheduler)**
- Original SM-2: I(1) = 1 day, I(2) = 6 days, I(n) = I(n−1) × EF; initial EF = 2.5; after each repetition `EF' = EF + (0.1 - (5-q)*(0.08 + (5-q)*0.02))` with grade q from 0 to 5. SM-2 is the algorithm of SuperMemo versions 1.0–3.0 — [Wikipedia: SuperMemo](https://en.wikipedia.org/wiki/SuperMemo); [SuperMemo original text (gwern mirror)](https://www.gwern.net/docs/www/www.supermemo.com/89c4aa4e8e1fada3b52b9f6ceccda5a327f56037.html)
- **Conflict on the EF floor:** a search summary says the original text gives an EF range of 1.1–2.5 and that the 1.3 floor (`max(1.3, …)`) comes from later implementations. Many implementations and my recollection place "if EF < 1.3 then EF = 1.3" in the original SM-2 steps. I could not open the original page to settle this — [search sources: Wikipedia](https://en.wikipedia.org/wiki/SuperMemo), [AnkiWeb forum SM-2 pseudo-code](https://forums.ankiweb.net/t/sm-2-algorithm-pseudo-code/8350)
- **Anki SM-2 variant defaults** (Anki manual):
  - Starting ease 2.50 (Good multiplies the interval by about 2.5); Easy bonus 1.30; Interval modifier 1.00; Hard interval 1.20 × the previous interval; New interval 0.00 (a lapse resets the interval, then the 1-day minimum applies); Minimum interval 1 day; Maximum interval 100 years.
  - Anki forces each new interval to be at least 1 day longer than the previous one.
  - To change retention, the manual gives the SuperMemo-derived interval-modifier formula `log(desired retention)/log(current retention)`; for example, going from 85% to 90% means a modifier of 0.65, about 35% more frequent study for +5 percentage points.

  — [Anki manual, Deck Options](https://docs.ankiweb.net/deck-options.html) (source: [anki-manual deck-options.md](https://github.com/ankitects/anki-manual/blob/main/src/deck-options.md))
- The Anki manual warns that SM-2 (re)learning steps of 1 day or longer were popular because repeated failures could permanently lower a card's ease, which users called "ease hell." It says FSRS does not have this problem — [Anki manual, FSRS section](https://docs.ankiweb.net/deck-options.html)

**Duolingo half-life regression (Settles & Meeder 2016, ACL) and Leitner baseline**
- Model: `p = 2^(-Δ/h)`, `h = 2^(Θ·x)`. The features x are `sqrt(1 + history_correct)`, `sqrt(1 + history_wrong)`, a bias term and (optionally) one indicator feature per lexeme. Half-life is clipped to [15 min, 274 days]. Θ is trained by SGD on a loss over both p and h (lrate 0.001, half-life loss weight 0.01, L2 weight 0.1). The paper's dataset contains 13M Duolingo learning traces — [duolingo/halflife-regression (README + experiment.py)](https://github.com/duolingo/halflife-regression); paper: [ACL Anthology P16-1174](http://www.aclweb.org/anthology/P16-1174)
- Baselines in the same code: **Leitner** `h = 2^(right − wrong)` days, and **Pimsleur** `h = 2^(2.35·(right+wrong) − 16.46)`, both with `p = 2^(-Δ/h)` — [experiment.py](https://github.com/duolingo/halflife-regression)
- On the Anki-based benchmark HLR is far behind FSRS (log loss 0.4694 vs. 0.3460 for FSRS-6) — [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark)

**Desired retention**
- Anki: desired retention is "the most important setting in FSRS." The default is 90%. Above 90% workload rises very quickly, and above 97% it "can be overwhelming." The "Compute minimum recommended retention" (CMRR) feature was removed in Anki 25.07; a workload simulator remains — [Anki manual](https://docs.ankiweb.net/deck-options.html)

### Inferences
- **Recommendation for this app: hand-implement FSRS-6 with the default parameters above.** It is closed-form, needs no training, and is roughly 100 lines of JS, so it is easy to test against py-fsrs or ts-fsrs outputs. FSRS-7 is more accurate, but it needs two stabilities, an iterative interval solver and 34 parameters, and its published defaults conflict. Untrained FSRS-7 (log loss 0.3620) is roughly at the level of trained FSRS-4.5, so an untrained FSRS-6 is probably in a similar range. That is still far better than HLR or Ebisu. FSRS-6 with default parameters is not in the README table, which is a gap.
- Alternative: vendor ts-fsrs as a single ES-module file into the PWA. Pin the FSRS-6 model explicitly if you want reproducible behaviour, because v6 defaults to FSRS-7. The "Node >= 24" requirement applies to the npm package tooling; browser use without a bundler would need checking.
- **Intervals produced by the FSRS-6 defaults**, computed by me from the cited formulas with r = 0.9 and no fuzz (verify in code):
  - First rating Again 1 d, Hard 1 d, Good 2 d, Easy 8 d (D0 = 6.41, 5.11, 2.12, 1.00).
  - New card Good → Good (same day) → then Good at every due date: intervals about 2, 11, 46, 163, 498 days.
  - New card Again → Good → Good same day → then Good at every due date: about 1, 2, 7, 19, 48, 111 days.
  - A lapse on a card with S = 30, D = 5 at R = 0.9 drops S to about 2.3 days.
  - Interval ÷ S multipliers with the default decay: r = 0.80 → 3.32×; 0.85 → 1.91×; 0.90 → 1.00×; 0.95 → 0.40×; 0.97 → 0.22×. So r = 0.95 means roughly 2.5× as many reviews as r = 0.9.
- The default growth after Good is aggressive for easy cards (D near 2). Without optimization, consider capping the maximum interval (for example 365 days for A1 languages) or using desired retention 0.90–0.92 for the A1 languages, and 0.85–0.9 for English (B1–B2, where many items are partly known). This is a judgment call, not evidence-based.
- Minimal JS skeleton (follows py-fsrs exactly; dates in ms):
  ```js
  const W=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
  const DECAY=-W[20], FACTOR=Math.pow(0.9,1/DECAY)-1, DAY=864e5;
  const clampD=d=>Math.min(10,Math.max(1,d)), clampS=s=>Math.max(0.001,s);
  const R=(t,S)=>Math.pow(1+FACTOR*t/S,DECAY);
  const ivl=(S,r=0.9,max=36500)=>Math.min(max,Math.max(1,Math.round(S/FACTOR*(Math.pow(r,1/DECAY)-1))));
  const D0=(G)=>W[4]-Math.exp(W[5]*(G-1))+1;           // clamp when used as card's first D
  const nextD=(D,G)=>{const dp=D+(-W[6]*(G-3))*(10-D)/9; return clampD(W[7]*D0(4)+(1-W[7])*dp);};
  const sRecall=(D,S,r,G)=>S*(1+Math.exp(W[8])*(11-D)*Math.pow(S,-W[9])*(Math.exp((1-r)*W[10])-1)*(G===2?W[15]:1)*(G===4?W[16]:1));
  const sForget=(D,S,r)=>Math.min(W[11]*Math.pow(D,-W[12])*(Math.pow(S+1,W[13])-1)*Math.exp((1-r)*W[14]), S/Math.exp(W[17]*W[18]));
  const sShort=(S,G)=>{let inc=Math.exp(W[17]*(G-3+W[18]))*Math.pow(S,-W[19]); if(G>=2) inc=Math.max(inc,1); return S*inc;};
  // review: if first rating -> S=W[G-1], D=clampD(D0(G)); else elapsedDays=floor((now-last)/DAY);
  // if elapsedDays<1 -> S=sShort(S,G) else { r=R(elapsedDays,S); S = G===1? sForget(D,S,r) : sRecall(D,S,r,G); }
  // D=nextD(D,G); S=clampS(S); then learning/relearning steps state machine as in py-fsrs; due = now + ivl(S)*DAY (+fuzz)
  ```
  Note that in py-fsrs's Review and Relearning states D is updated after S on every review, including same-day reviews; in the Learning state D is updated in both branches too.
- Store per card: `{state: New|Learning|Review|Relearning, step, S, D, due, lastReview, reps, lapses}` plus an append-only review log `{cardId, ts, grade, elapsedDays, durationMs, typedAnswer?}` in localStorage. The log costs a few bytes per review and allows later re-scheduling or offline optimization, for example by exporting to the FSRS optimizer.

### Gaps
- No current head-to-head numbers for SM-2 or Leitner were found in the srs-benchmark README. Older benchmark versions reportedly included SM-2, but the figures could not be retrieved.
- The benchmark does not list "FSRS-6 with default parameters" (only FSRS-7 default), so the exact accuracy cost of running FSRS-6 untrained is unknown.
- Settles & Meeder's headline results (error reduction vs. Leitner and Pimsleur, and the reported engagement gain in Duolingo's A/B test) were not verified in this session.
- Whether Anki has shipped FSRS-7 as of November 2026 could not be confirmed from an official source.
- The benchmark data come from Anki users of all subjects, not only language learners; no language-only benchmark was found.

---

## 3. Retrieval practice: recall vs. recognition, L1→L2 vs. L2→L1, typing vs. self-grading, feedback

### Takeaway
Testing beats restudy, with a medium effect (about g = 0.50–0.70 across meta-analyses), and items should keep being tested even after the first correct answer. Recall formats build productive spelling knowledge better than recognition (multiple choice). Recognition can be efficient for early form–meaning mapping. Practice in one direction transfers only partly to the other, so both directions need practice. Productive (L1→L2) retrieval reliably improves productive knowledge and does not appear to hurt receptive knowledge. Covert ("think it, then flip") retrieval works almost as well as overt answers for simple word pairs. Overt or typed answers help with complex material and give objective grading. Showing the correct answer after an error is essential; feedback after correct answers adds little.

### Cited Findings
- **Karpicke & Roediger 2008** (Science 319, 966–968): 40 undergraduates learned 40 Swahili–English word pairs over alternating study and test periods. Once a pair was recalled, dropping it from *testing* hurt final recall badly, while dropping it from *studying* did not. Conditions that kept testing every item recalled about 80% at the final test. Students were unaware of the benefit — [Supporting material (Purdue)](https://learninglab.psych.purdue.edu/downloads/2008/2008_Karpicke_Roediger_ScienceSupportingMaterial.pdf); [APA Monitor summary](https://www.apa.org/monitor/2008/06/testing)
- Soderstrom, Kerr and Bjork: once information can be recalled, repeated testing still improves learning while restudying does not — [Soderstrom, Kerr & Bjork (UCLA Bjork lab)](https://sites.lifesci.ucla.edu/psych-bjorklab/wp-content/uploads/sites/13/2016/11/soderstorm_kerr.pdf)
- **Meta-analyses:**
  - Rowland 2014: testing vs. restudy, Hedges' g = 0.50 (61 studies).
  - Adesope et al. 2017 (Review of Educational Research): 118 articles, 272 effect sizes, 15,472 participants; practice tests vs. all non-testing conditions, g of about 0.70 (the 0.70 figure was confirmed only via a secondary source).
  - Feedback on practice tests gave only a slight extra benefit, and results were mixed.

  — [Adesope et al. PDF (WSU)](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/); [Learning Scientists summary](https://www.learningscientists.org/blog/2017/2/9-1)
- **Recall vs. recognition, Nakata 2016** (IRAL 54(3), 257–289): compared recognition, recall, hybrid and productive-recall-only formats. Recall formats are more effective for productive knowledge of orthography (spelling). Recognition formats are "more desirable" for other goals, such as when spelling knowledge is not required. Nakata's 2013 dissertation reports recognition as more desirable for acquiring form–meaning connections — [De Gruyter, doi:10.1515/iral-2015-0022](https://www.degruyterbrill.com/document/doi/10.1515/iral-2015-0022/html?lang=en); [dissertation listing (LINGUIST List)](https://linguistlist.org/issues/24/3797)
- **Direction transfer (Bernardi, Vaughn, Dunlosky & Rawson):** retrieval practice in one direction transferred only partly to the other, so it did not remove the need to practise the other direction. Transfer happened whichever direction was practised first — [record (BVS/MEDLINE 39222444)](https://busqueda.bvsalud.org/portal/resource/es/mdl-39222444)
- **Productive vs. receptive retrieval:** a 2016 study in Japan found productive retrieval significantly more effective on a productive test. On the receptive test, receptive retrieval beat the control and matched productive retrieval — [KATE journal 2016, vol. 30](https://www.jstage.jst.go.jp/article/katejournal/30/0/30_11/_article). Barcroft-cited work: productive learning tends to produce more productive knowledge than receptive learning (transfer-appropriate processing) — [UWE repository, "Re-examining the effects of word writing"](https://uwe-repository.worktribe.com/OutputFile/869189)
- **Covert vs. overt retrieval:**
  - Smith, Roediger & Karpicke 2013 (JEP:LMC): covert retrieval improved retention as much as overt retrieval (categorized word lists). Putnam & Roediger 2013 also found no significant difference for paired associates.
  - Sundqvist et al. 2017 meta-analysis: a small overt advantage (d = 0.07).
  - Tauber et al. 2018: overt retrieval beat covert retrieval for key-term definitions.
  - A 2025 "retrieval dynamics" paper argues overt retrieval matters most for demanding material.

  — [Smith et al. 2013 PDF](https://pcllab.github.io/downloads/2013/2013_Smith_Roediger_Karpicke_JEPLMC.pdf); [Tauber et al. (WUSTL)](https://profiles.wustl.edu/en/publications/does-covert-retrieval-benefit-learning-of-key-term-definitions/); [Educational Psychology Review 2025](https://link.springer.com/article/10.1007/s10648-025-10040-4)
- **Feedback, Pashler, Cepeda, Wixted & Rohrer 2005** (JEP:LMC 31(1), 3–8): 258 participants learned Luganda–English pairs. Showing the correct answer after an *error* increased final retention by 494% (a relative increase). Feedback after correct answers did not help, and right/wrong-only feedback was no better than no feedback — [PDF (York University)](https://www.yorku.ca/ncepeda/publications/PCWR2005.pdf)
- **Number of retrievals within a session, Nakata 2017** (SSLA 39(4), 653–679): 98 Japanese learners, 16 English–Japanese pairs, 1, 3, 5 or 7 retrievals per session. Five and seven retrievals gave higher scores than one and three at all posttest timings (delay more than 2 weeks). Per unit of time on task, however, one retrieval gave the largest gain — [CiNii record](https://cir.nii.ac.jp/crid/1360004233071377408) (results via search snippet)

### Inferences
- **Card design for this learner:**
  - Make two card types per note, L2→L1 (receptive) and L1(German)→L2 (productive), scheduled independently (separate S and D).
  - Introduce a new word receptively first (shown with audio and an example), then add the productive card after a short delay, for example the next day or after the receptive card's first successful review. Bernardi et al. found transfer regardless of order, so order is a design choice for motivation and load, not a strong evidence result.
  - Spread sibling cards across days (like Anki's sibling burying) so one direction does not give away the other.
- **Answer modes:**
  - Russian (Cyrillic) at A1: start with recognition (multiple choice or self-graded), because typing Cyrillic is a hurdle. Move to typed recall once the alphabet is known.
  - Spanish and French: typed productive recall helps spelling and accents (Nakata 2016). Use accent-tolerant comparison with explicit feedback on the accent error.
  - English B1–B2: favour productive typed or cloze recall, since receptive knowledge is often already present.
- Use multiple choice mainly for the first exposure or new scripts, not as the main review format. Multiple-choice success inflates recall, so either map it to weaker grades or keep it out of FSRS updates (see Q5).
- **Feedback:** always show the correct form after an error, and for typed answers highlight the differing characters. Make the learner retype the correct answer once after an error; this follows from Pashler 2005's error-feedback effect and is a design choice, not tested. Minimal feedback is fine after correct answers.
- Re-test failed items later in the same session, after a few other cards rather than immediately, so the second retrieval is effortful. This matches the learning/relearning steps idea.

### Gaps
- No L2-specific meta-analysis on typed vs. spoken vs. covert retrieval for vocabulary was found.
- The full numeric results of Nakata 2016 (recall vs. recognition effect sizes) and the Bernardi et al. publication details (journal, year) could not be confirmed.
- Karpicke & Roediger's exact recall rate for the "dropped from testing" conditions (I recall about 33–36%, unverified) was not confirmed in this session.

---

## 4. Interleaving vs. blocking, session length, new items per day, review load, learning steps, lapses and leeches

### Takeaway
Mix due cards rather than drilling one small set to mastery: one big shuffled queue beats several small stacks. Avoid introducing semantically similar words together (colours, antonyms, near-synonyms), because they can interfere; thematic groups are fine. The evidence here is mixed. Keep learning steps short and few (all under 1 day): same-day repetitions add little long-term value under FSRS, and five retrievals per session improve scores but one retrieval is the most time-efficient. New cards drive review load; Anki's heuristic is that 20 new cards per day leads to about 200 reviews per day. Cards with 8 lapses are leeches: suspend and rewrite them rather than drilling.

### Cited Findings
- **Interleaving** was rated "moderate utility" by Dunlosky et al. 2013, below practice testing and distributed practice — [APS release](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html)
- **One large stack vs. small stacks** (Kornell 2009): one large stack (more within-session spacing) beat four small stacks — [CiNii record](https://cir.nii.ac.jp/crid/1361699994055985152)
- **Semantic clustering:**
  - Interference theory predicts that learning semantically related L2 words together (for example, all colour terms) slows learning. Tinkham (1993, 1997), Waring (1997) and Erten & Tekin (2008) reported negative effects; Ishii (2015) found no difference.
  - Tinkham proposed thematic clustering (words sharing a scene, e.g. "beach") as an interference-free alternative.
  - A study on massing vs. spacing suggests introducing a related word only after the first one is mostly known.
  - A 2022 Frontiers study found unclustered words recalled and recognized better, with the gap widening at higher repetition frequency, but it calls the overall evidence inconclusive.

  — [SSLA, "Effects of massing and spacing on the learning of semantically related and unrelated words"](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-massing-and-spacing-on-the-learning-of-semantically-related-and-unrelated-words/F58BA8D70385603B9C42E408BFCB8A10); [Frontiers in Psychology 2022](https://frontiersin.org/articles/10.3389/fpsyg.2022.997951/full); [Illinois IDEALS, semantic vs. thematic clustering](https://ideals.illinois.edu/items/19069)
- **Within-session repetitions:** 5 and 7 retrievals beat 1 and 3 in absolute terms, but one retrieval was most efficient per minute (Nakata 2017) — [CiNii](https://cir.nii.ac.jp/crid/1360004233071377408). Nakata & Webb 2016 (SSLA 38(3), 523–552) examined part vs. whole learning (set size) for L2 vocabulary; results not retrieved — [Cambridge (resolve)](https://resolve-he.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-studying-vocabulary-in-smaller-sets-increase-learning/E17B75ABAE1300734AF014C363D59FBC)
- **Learning steps (Anki manual):**
  - Default learning steps are `1m 10m`. Good moves a card to the next step and Again resets it to step 1. Hard on the first step gives the average of the first two steps (6 min); with only one step it gives 1.5× that step, at most 1 day longer. On later steps Hard repeats the current step. Easy graduates the card immediately.
  - Steps that cross the day boundary are converted to days. Anki shows learning cards up to 20 minutes early when nothing else is due.

  — [Anki manual, Deck Options](https://docs.ankiweb.net/deck-options.html)
- With FSRS, (re)learning steps of 1 day or more are not recommended; keep all steps under 1 day and complete them the same day (for example 10m or 30m). The manual also advises keeping the number of steps to a minimum: "Evidence shows that repeating a card multiple times in a single day does not significantly contribute to long-term memory." Steps can also be left empty so FSRS handles short-term scheduling; this is marked experimental — [Anki manual, FSRS](https://docs.ankiweb.net/deck-options.html)
- **New cards and review load:** "If you are consistently learning 20 new cards a day, you can expect your daily reviews to be roughly about 200 cards/day." Users who add hundreds of cards in their first days get overwhelmed. Missed days do not accumulate new-card allowance. A Maximum reviews/day cap smooths peaks, for example after a week off — [Anki manual, Daily Limits](https://docs.ankiweb.net/deck-options.html)
- **Lapses:** relearning steps work like learning steps for failed review cards. With no relearning steps, a failed card gets a 1-day interval by default. The minimum interval after relearning is 1 day by default. SuperMemo found that keeping part of the old interval after a lapse can be counter-productive, which is why Anki's default "New interval" is 0 — [Anki manual, Lapses](https://docs.ankiweb.net/deck-options.html)
- **Leeches:** each lapse of a review card increments a counter. At 8 lapses Anki tags the note "leech" and suspends it (threshold and action are configurable), then warns again every half-threshold (12, 16, …). The recommended fix is to **edit** the card (less information per card, add a mnemonic or related cards, follow the "20 rules of formulating knowledge") or delete it if it is not important — [Anki manual, Leeches](https://docs.ankiweb.net/leeches.html)
- **FSRS-7** can now model same-day reviews with fractional intervals, which no earlier FSRS version could do well. The benchmark notes scheduling penalties are needed to avoid "extremely short intervals for same-day reviews" at very high retention — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm); [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark)

### Inferences
- **Session design for the app:**
  1. Do due reviews first, in shuffled order across all of the learner's languages or per language; there is no evidence on mixing languages, see Gaps. Order by lowest R first if the review cap cuts the queue.
  2. Then add new cards up to a daily cap.
  3. Re-show failed or learning cards after about 5–10 other cards or after about 10 minutes, rather than immediately.
- **Defaults for the learner:**
  - A1 languages (ES, FR, RU): 5–10 new cards per day per language. English: 5–10 per day.
  - Total new cards per day across all languages about 20–30. By Anki's rule of thumb (about 10× new cards in daily reviews), that means about 200–300 reviews per day, which is probably too many for a personal habit. Start with 10–15 new cards per day in total and raise the cap only while daily review time stays under the chosen budget.
  - Show a projected-load indicator: about 10× new cards per day.
- Learning steps: use `[1m, 10m]` (py-fsrs and Anki default) or a single `[10m]`; relearning `[10m]`. Never use day-long steps with FSRS.
- **Leech handling:** at 8 lapses (or 6 for a stricter app), stop drilling, suspend the card and show it in an "improve this card" list. Suggest adding an example sentence, an image or a mnemonic, or splitting the card. For German speakers, a note on false friends (e.g. EN "become" ≠ DE "bekommen", ES "embarazada" ≠ "embarrassed") can fix specific leeches. That is a practitioner idea, not tested here.
- **Avoid semantic sets:** when introducing new words, do not pull several items from the same tight semantic set (all colours, numbers 1–10, days of the week) on the same day. Interleave across themes, or introduce a related word only after its neighbour is known (for example S above about 7 days). Thematic phrase sets ("im Restaurant") are acceptable.
- The cap on reviews per day should never silently drop overdue cards; FSRS handles overdue cards correctly through low R, which gives a larger stability gain on success. After a break, offer a "catch-up mode" that spreads the backlog over several days.

### Gaps
- No direct evidence was found on an optimal session length (minutes) for L2 vocabulary SRS; practitioner advice only.
- No evidence was found on interleaving several *languages* (Spanish, French, Russian) in one session. Cross-language interference between Spanish and French is plausible but was not researched here.
- The Nakata & Webb 2016 set-size results could not be retrieved. I recall, unverified, that set size mattered little once spacing was equated.

---

## 5. Self-rating (Again/Hard/Good/Easy) vs. binary, and mapping automatic quiz results to grades

### Takeaway
FSRS works with only two buttons (Again or Good) and its main failure mode is grading errors as "Hard." Hard means a correct answer with hesitation, never a failure. For automatically graded typed answers, map wrong → Again, correct but slow or with a tolerable typo → Hard, correct → Good. Use Easy sparingly or only on explicit user request. Response time does carry memory-strength information: the SlimStampen/ACT-R adaptive model uses it, and the top benchmark model uses review duration. Standard FSRS ignores time, though, so any time-based rule is a heuristic.

### Cited Findings
- **Anki's grade definitions:** Again = incorrect or couldn't recall; be strict, and if it would count as a fail in real life it counts as a fail (typically 5–20% of answers). Hard = correct but with doubts or a long recall time. Good = correct with some effort, which should be the most common grade (about 80–95%). Easy = correct with no effort. Users who find four buttons hard can use only Again and Good — [Anki manual, Studying](https://docs.ankiweb.net/studying.html)
- "FSRS can adapt to almost any habit, except for one: pressing 'Hard' instead of 'Again' when you forget the information… If you press 'Hard' when you have failed to recall the information, all intervals will be unreasonably high" — [Anki manual, FSRS](https://docs.ankiweb.net/deck-options.html). The FSRS wiki likewise says Hard is a success, so Hard should be used only as a passing grade — [FSRS wiki](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm)
- **Grade effects in FSRS-6 defaults:**
  - Hard multiplies the stability gain term by w15 = 0.6014; Easy multiplies it by w16 = 1.8729.
  - Initial stability by first grade: Again 0.212 d, Hard 1.29 d, Good 2.31 d, Easy 8.30 d.
  - Difficulty changes by −w6·(G−3) = ±3.02 per grade step, damped by (10−D)/9.

  — [py-fsrs](https://github.com/open-spaced-repetition/py-fsrs/blob/main/fsrs/scheduler.py)
- **Response time:**
  - The SlimStampen adaptive fact-learning system (van Rijn lab, Groningen; ACT-R declarative memory) updates each item's "rate of forgetting" after every response using both accuracy and response time. A fast correct answer means high activation and a low forgetting rate; long hesitation means a weak trace.
  - An individual's rate of forgetting is fairly stable over time but differs across materials (Sense et al. 2016, Topics in Cognitive Science).

  — [PubMed 26748838](https://pubmed.ncbi.nlm.nih.gov/26748838/); [Frontiers in Education 2018 (Sense, Meijer, van Rijn)](https://www.frontiersin.org/article/10.3389/feduc.2018.00112/full)
- Cold start in SlimStampen: starting rates of forgetting predicted from other users' earlier performance on the same facts gave higher accuracy than a single default starting rate (Groningen master's thesis, weaker evidence) — [Bosch 2021 thesis (RUG)](https://fse.studenttheses.ub.rug.nl/26367/1/mHMC_2021_BoschJRA.pdf)
- FSRS's inputs in the benchmark are interval lengths, grades and same-day reviews only (no response time). The best model, RWKV, additionally uses "duration of the review" and other features and has the lowest log loss (0.2773 vs. 0.3460 for FSRS-6). This shows extra features help, but not how much duration alone contributes — [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark)
- Learners' self-judgments are unreliable: 72% believed massing worked better after the first session, even though spacing was better for 90% (Kornell 2009) — [CiNii](https://cir.nii.ac.jp/crid/1361699994055985152). Karpicke & Roediger 2008 likewise found students unaware of the testing effect — [APA Monitor](https://www.apa.org/monitor/2008/06/testing)

### Inferences
- **Automatic grade mapping for typed answers** (heuristic, not empirically validated; tune it with the app's own review log):

  | Quiz outcome | FSRS grade | Notes |
  | --- | --- | --- |
  | Wrong, blank, "show answer", or Levenshtein distance > max(1, 20% of length) | 1 Again | Always show the correct form and ask for a retype |
  | Correct except accents, capitalization, article or gender, or 1 typo (distance 1 on words of at least 5 letters) | 2 Hard, or 3 Good if the learning goal is receptive | For ES/FR productive cards, an accent or gender error = Hard; for Russian, a wrong case ending = Hard; a wrong stem = Again |
  | Correct, response time ≤ about the learner's running median for that card type, or under about 1.5× their median | 3 Good | |
  | Correct but very slow (over about 2–2.5× the learner's median for this card type, or over 15–20 s) | 2 Hard | Normalise by answer length or typing speed, because typing Cyrillic is slower |
  | Correct and very fast (under about 0.5× median) on a card already in Review state | 3 Good by default; 4 Easy only if the user opts in | Easy multiplies stability gain by about 1.87; automatic Easy risks overshooting |
  | Multiple-choice or recognition correct | 3 Good for a receptive card; never use it to update the productive sibling | Guessing inflates it; optionally downgrade fast-and-correct multiple choice to Hard if R was low |
- Keep a two-button mode (Again / Good) for self-graded flip cards. Fewer decisions mean less inconsistent grading, and Anki explicitly sanctions it.
- For self-graded cards, show the typed or spoken attempt next to the answer before the learner grades, and phrase the button labels as outcomes ("Falsch / Mit Mühe / Richtig") rather than feelings.
- Log `durationMs` on every review even if it is not used yet. It enables later personalization, such as per-user thresholds, and FSRS-7 or optimizer training.
- **Lightweight personalization without ML:** track actual retention on Review-state cards (share of Good, Hard or Easy grades) over the last N reviews. If it is well below the desired retention (for example 0.82 measured vs. 0.90 target), scale intervals down. The SuperMemo/Anki interval-modifier formula `log(desired)/log(actual)` is a ready-made rule: for example log(0.9)/log(0.82) ≈ 0.53. It is cited in the Anki manual, but its validity for FSRS has not been tested. A more FSRS-native option is a small grid search over w20 (decay) or a global stability multiplier, chosen to minimize log loss on the user's own log. That is a few lines of JS and needs no ML framework.

### Gaps
- No peer-reviewed study was found that validates a specific mapping from typing correctness or response time to SRS grades.
- No evidence was found on whether binary grading leads to better long-term outcomes than 4-point self-rating for learners; the only support for binary grading is practitioner guidance (Anki manual).
- How much a typo-tolerant "Hard" grade should differ from Good for spelling acquisition is untested.

---

## 6. Sleep, distributed daily practice and minimum effective daily dose

### Takeaway
Sleep between study sessions roughly halves the practice needed to relearn and greatly improves long-term retention of foreign word pairs. This argues for daily, spread-out sessions and a first review after a night's sleep. Spacing also makes practice more efficient: 13 sessions at 56-day gaps matched 26 sessions at 14-day gaps. No rigorous evidence defines a "minimum effective daily dose" in minutes. The practical rule is to practise a little every day, keep new-card intake proportional to available review time, and never cram.

### Cited Findings
- **Mazza et al. 2016** (Psychological Science, doi:10.1177/0956797616659930): participants learned 16 French–Swahili word pairs and relearned them 12 hours later. One group learned in the morning and relearned in the evening (wake); the other learned in the evening, slept, and relearned in the morning (sleep). The groups did not differ in initial learning. Sleep halved the practice needed to relearn, and at 1 week the sleep group recalled about 15 of 16 pairs vs. about 11 for the wake group. The benefit was still visible at 6 months — [APS press release](https://www.psychologicalscience.org/news/releases/sleep-makes-relearning-faster-and-longer-lasting.html); [Psychological Science page](https://www.psychologicalscience.org/journals/psychological-science/0956797616659930/)
- Sources disagree on Mazza's sample: 40 participants in two groups per most summaries vs. 60 in three conditions per the BPS Research Digest — [BPS Research Digest](https://www.bps.org.uk/research-digest/faster-learning-and-longer-retention-interleave-study-sessions-sleep)
- A later replication with a less demanding relearning criterion again found faster relearning when nocturnal sleep fell within the 12-hour interval — [HAL: "The Influence of Sleep on Relearning and Long-term Retention of Verbal Items"](https://hal.archives-ouvertes.fr/hal-02487151)
- Bahrick et al. 1993: 13 sessions at 56-day spacing ≈ 26 sessions at 14-day spacing for retention over years, so spacing roughly halves the number of sessions needed for a given long-term retention — [FIU Digital Commons](https://digitalcommons.fiu.edu/psychology_fac/50)
- Cepeda et al. 2008: the optimal gap is about 20–40% of the retention interval for 1-week retention and about 5–10% for 1-year retention — [PubMed](https://pubmed.ncbi.nlm.nih.gov/19076480/)
- Kornell 2009: spacing across days beat cramming on the last day before the test — [CiNii](https://cir.nii.ac.jp/crid/1361699994055985152)
- Anki: missed days do not accumulate new-card allowance; the review cap smooths backlogs after breaks; consistent daily intake determines steady-state load (20 new/day ≈ 200 reviews/day) — [Anki manual](https://docs.ankiweb.net/deck-options.html)

### Inferences
- **Scheduling around sleep:** the first inter-day review should come after a night's sleep. FSRS-6 defaults already give 1–2 days for Again, Hard or Good on new cards. Put the day boundary at about 04:00 local time, as Anki does with its "next day starts at" setting, so late-night sessions count toward the previous day.
- Encourage evening intake of new words with a review the next morning (Mazza 2016). This could be an optional "learn new words in the evening" hint. The evidence comes from one lab paradigm plus one replication.
- **Minimum daily dose (practitioner-level, not evidence-based):**
  - A short daily session (for example 10–20 minutes) that clears all due reviews beats long irregular sessions. Spacing and sleep both favour frequency over duration.
  - Make "clear today's due cards" the daily goal and new cards optional.
  - A streak or "due today: 0" indicator rewards consistency without encouraging cramming.
- With 4 languages, a fixed daily time budget should be split by priority. English is B1–B2, so it mainly needs productive and collocation cards and fewer new single words. The A1 languages need steady intake of high-frequency words. Per-language caps on new cards per day plus one global review-time budget keep the total load bounded.
- **After breaks:** FSRS handles overdue cards correctly. A long-overdue card recalled successfully gets a large stability increase, because S_Inc grows as R falls. So "catch-up" sessions should simply process overdue cards ordered by lowest R first, under a daily cap.

### Gaps
- No rigorous study was found defining a minimum effective daily dose (minutes per day or reviews per day) for adult L2 vocabulary learning with SRS.
- Effects of time-of-day and pre-sleep study beyond the Mazza paradigm (for example, how many hours before sleep) were not researched.
- Napping vs. overnight sleep and effects of sleep deprivation on L2 vocabulary were not covered.
