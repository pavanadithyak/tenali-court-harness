# Tenali Raman’s Court

*The kingdom has gone digital. The mistakes came with it.*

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

## How it works
A voice test harness for Indian-language alerts. The TTS model speaks a line, Saaras transcribes it, and numbers, dates and IDs that don’t match are marked `SUSPECT` for a human to check by ear. Built for the Sarvam Year-End Hackathon.

## Case files
- **RAIL-01, RAIL-02:** railway announcements (baseline)
- **BANK-01, BANK-02:** banking alerts (baseline)
- **GEN-…:** traps written by Sarvam 105B in English, and Hindi, Tamil, Telugu and Kannada code-mix

The four baseline cases stay fixed, for regression. For generated traps, Sarvam 105B writes sentences with placeholders and Python fills in the numbers, so the model cannot change the right answer.

## Findings so far

| Case | What happened | Heard by ear | Accused |
|---|---|---|---|
| RAIL-02 | `22:15` spoken as “das bajkar pandrah”, with no “raat”, on both TTS models tested | Yes | Speaker |
| BANK-01 | “Alert” transcribed as “Allowed” (seen once) | Yes | Listener |
| GEN-1-01 | “12651 to which” transcribed as “126512 which” (seen once) | Yes | Listener |

Evidence is in [`runs/`](runs).

## The court in session

![Court, Trial and Ledger screens of the web mockup, showing sample data](docs/wireflow.png)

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

`web/index.html` is a mockup of the court with sample data. It does not call Sarvam.

## Limits of the court
- The check covers expected numbers and codes only. “Allowed” passed it; an ear and a reader caught it.
- A generated template could spell a number as a word, so read the templates.
- Not every clip has been ear-checked. Unchecked rows say `PENDING_EAR_CHECK`.

## Coming to court
- [ ] **UPI and OTP alerts:** PINs, transaction references, expiry times
- [ ] **Hospital and pharmacy alerts:** dosages, appointment slots, decimals
- [ ] **Delivery alerts:** order IDs, COD amounts, addresses, PIN codes
- [ ] **More languages:** Malayalam, Marathi, Bengali, Gujarati, Punjabi, Odia
- [ ] **Raya shuts his eyes:** type what you heard before seeing the text
- [ ] **Court drama:** Tenali smirks at a suspect, turbans fly on a confirmed bug
- [ ] **Installable web app (PWA):** replay recorded trials and give your verdict, no API key needed
