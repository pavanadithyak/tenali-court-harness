# Tenali Raman’s Court

*Every alert stands trial before a citizen has to act on it.*

A voice test harness for Indian-language alerts. Sarvam’s latest TTS model speaks a line, Saaras transcribes it, and numbers, dates and IDs that don’t match are marked `SUSPECT` for a human to check by ear. Built for the Sarvam Year-End Hackathon.

![The court: Tenali speaks, Shravan listens, Chitragupta records, Raya judges](docs/court.svg)

## Case files
- **RAIL-01, RAIL-02:** railway announcements (baseline)
- **BANK-01, BANK-02:** banking alerts (baseline)
- **GEN-…:** traps written by Sarvam 105B in English, and Hindi, Tamil, Telugu and Kannada code-mix

The four railway and banking cases are the fixed regression baseline.

## Findings so far

| Case | What happened | Heard by ear | Accused |
|---|---|---|---|
| RAIL-02 | `22:15` spoken as “das bajkar pandrah”, with no “raat” | Yes | Speaker |
| BANK-01 | “Alert” transcribed as “Allowed” (seen once) | Yes | Listener |
| GEN-1-01 | “12651 to which” transcribed as “126512 which” (seen once) | Yes | Listener |

Evidence is in [`runs/`](runs).

## The court in session

![Court, Trial and Ledger screens of the web mockup, showing sample data](docs/wireflow.png)

## Sarvam APIs called by the harness
- Sarvam’s latest TTS model (text to speech). Set `SARVAM_TTS_MODEL` and `SARVAM_TTS_SPEAKER` to change the model and voice
- Saaras (speech to text)
- Sarvam 105B (writes trap sentences, only with `--generate`)

## Run it
```bash
pip install -r requirements.txt
export SARVAM_API_KEY=your_key
python court_harness.py                          # four baseline cases
python court_harness.py --generate 6 --seed 1    # plus generated traps
```

Sarvam 105B writes each trap with placeholders, and Python fills in the numbers, so the model cannot change the right answer.

`web/index.html` is a mockup with sample data. It does not call Sarvam.

## To be built
- [ ] **UPI and OTP alerts:** PINs, transaction references, expiry times
- [ ] **Hospital and pharmacy alerts:** dosages, appointment slots, decimals
- [ ] **Delivery alerts:** order IDs, COD amounts, addresses, PIN codes
- [ ] **More languages:** Malayalam, Marathi, Bengali, Gujarati, Punjabi, Odia
- [ ] **Raya shuts his eyes:** type what you heard before seeing the text
- [ ] **Court drama:** Tenali smirks at a suspect, turbans fly on a confirmed bug
- [ ] **Installable web app (PWA):** replay recorded trials and give your verdict, no API key needed
