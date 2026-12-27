# Tenali Raman’s Court

*The kingdom has gone digital. The mistakes came with it.*

**Live demo: https://pavanadithyak.github.io/tenali-court-harness/** (replays recorded trials; no API key needed)

![The court app: Raya at the bench, Tenali at the podium, and the case player below](docs/court-app.png)

## The story
Raya no longer rules from a throne. He has a phone, and it talks to him: his train is late, his EMI is due, his UPI mandate runs tonight.

One day Tenali bursts in. “Raya, your kingdom’s machines are speaking, and nobody is checking what they say!”

Raya, busy, replies: “They sound very confident.”

“So did the man who sold you a magic goat.”

So Raya opens a court. Every alert is put on trial before a citizen has to act on it.

| Court member | Job | In the code |
|---|---|---|
| **Tenali**, the troublemaker | Reads each alert aloud, and invents traps | Sarvam’s latest TTS model, Sarvam 105B |
| **Shravan**, the listener | Writes down what he heard | Saaras |
| **Chitragupta**, the clerk | Compares every number and writes the ledger | Python, never the LLM |
| **Raya**, the judge | Listens and gives the verdict | You |

One law of the court: **a mismatch is a suspect, not a culprit.** Only an ear can convict.

## Tales from the ledger
These come from real runs, and each was checked by ear.

**The Case of the Missing Night.** A Hindi railway alert said the new time was `22:15`. The voice said “das bajkar pandrah minute” with nothing to show it was night, so a passenger could turn up twelve hours early. It happened on both TTS models tested. *Accused: the speaker.*

**The Alert That Was Allowed.** The audio said “Alert”. Saaras wrote “Allowed”, on a debit notice. Seen once. *Accused: the listener.*

**The Train That Grew a Digit.** “Train 12651 to which…” became “126512 which…”. The word “to” slipped into the train number. Seen once. *Accused: the listener.*

**Chitragupta’s Own Blunder.** On Day 1 the clerk flagged a correct amount because it was written as “one lakh five thousand”, and coach B4 because it came back as “बी 4”. The checker was fixed on Day 2.

---

**The Night That Went Missing Again.** In the Bengali and Gujarati clips tested, `21:15` and `20:45` were also spoken as 12-hour times with no word for night. *Accused: the speaker.*

## How it works
A voice test harness for Indian-language alerts. The TTS model speaks a line, Saaras transcribes it, and numbers, dates and IDs that don’t match are marked `SUSPECT` for a human to check by ear. Built for the Sarvam Year-End Hackathon.

## Case files
- **RAIL-01, RAIL-02:** railway announcements (baseline)
- **BANK-01, BANK-02:** banking alerts (baseline)
- **GEN-…:** traps written by Sarvam 105B: railway, banking, UPI, pharmacy and delivery alerts

The runs in [`runs/`](runs) have transcripts in English and 10 Indian languages: Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi and Odia.

The four baseline cases stay fixed, for regression. For generated traps, Sarvam 105B writes sentences with placeholders and Python fills in the numbers, so the model cannot change the right answer.

## Findings so far

| Case | What happened | Heard by ear | Accused |
|---|---|---|---|
| RAIL-02 | `22:15` spoken as “das bajkar pandrah”, with no “raat”, on both TTS models tested | Yes | Speaker |
| BANK-01 | “Alert” transcribed as “Allowed” (seen once) | Yes | Listener |
| GEN-1-01 | “12651 to which” transcribed as “126512 which” (seen once) | Yes | Listener |
| GEN-3-02 (Marathi) | An extra “22” spoken inside the date 19/02 | Yes | Speaker |
| GEN-3-03 (Bengali) | `21:15` spoken as 9:15, with no word for night | Yes | Speaker |
| GEN-3-04 (Gujarati) | `20:45` spoken as 8:45, with no word for night | Yes | Speaker |
| GEN-3-06 (Odia) | A spoken “ra” written as 9, merging the train number and PNR | Yes | Listener |

These are small samples: they describe only the clips tested. Marathi and Bengali were judged by listening for specific number words, as the judge does not speak them.

Evidence is in [`runs/`](runs).

## The court in session

![The court: Tenali speaks, Shravan listens, Chitragupta records, Raya judges](docs/court.svg)

## Sarvam APIs called by the harness
- Sarvam’s latest TTS model (text to speech). Set `SARVAM_TTS_MODEL` and `SARVAM_TTS_SPEAKER` to change the model and voice
- Saaras (speech to text)
- Sarvam 105B (writes trap sentences, only with `--generate`)

## Hold your own trial
You need Python 3.9+ and a Sarvam API key.

```bash
pip install -r requirements.txt
export SARVAM_API_KEY=your_key
python court_harness.py                          # four baseline cases
python court_harness.py --generate 6 --seed 1    # plus six generated traps
```

In Colab, add the key under Secrets, load it into `os.environ`, then call `run_court()` or `run_court(generate=6)`.

Results land in `runs/day1/` by default, so copy old results elsewhere before a new run. Each run writes a ledger, a report and the audio. Generated runs also log every template in `trap_templates.jsonl`.

The Day 3 run used `run_court(out_dir=Path("runs/day3"), generate=6, seed=3, langs=["ml-IN", "mr-IN", "bn-IN", "gu-IN", "pa-IN", "od-IN"])`.

### The web app
`web/` replays recorded trials and does not call Sarvam. Play a clip, type what you heard, reveal the text and give your verdict. Verdicts stay in your browser.

```bash
python web/build_data.py runs/day3   # needs the run's WAV files
python -m http.server 8000 --directory web
```

## Limits of the court
- The check covers expected numbers and codes only. “Allowed” passed it; an ear and a reader caught it.
- A generated template could spell a number as a word, so read the templates.
- Not every clip has been ear-checked. Unchecked rows say `PENDING_EAR_CHECK`.

## Done so far
- [x] UPI, pharmacy and delivery alerts
- [x] Malayalam, Marathi, Bengali, Gujarati, Punjabi and Odia
- [x] Raya shuts his eyes: type what you heard before seeing the text
- [x] Court drama: Tenali tilts at a suspect, his turban flies on a confirmed bug
- [x] Web app with a manifest and offline cache (phone install and offline use not yet tested)
