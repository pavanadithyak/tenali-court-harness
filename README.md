# Tenali Raman’s Court

A voice test harness for Indian-language alerts — Sarvam’s latest TTS model speaks a line, Saaras transcribes it, and numbers, dates and IDs that don’t match are marked `SUSPECT` for a human to check by ear, with more scenarios and tooling to come through Day 5. Built for the Sarvam Year-End Hackathon.

![Court, Trial and Ledger screens of the web mockup, showing sample data](docs/wireflow.png)

## Case files
- **RAIL-01, RAIL-02:** railway announcements (baseline)
- **BANK-01, BANK-02:** banking alerts (baseline)
- **More scenarios (Day 2–Day 5):** *(to be built)*
  - **UPI & OTP alerts:** spoken PINs, transaction refs, and time-sensitive expiries *(to be built)*
  - **Hospital & pharmacy alerts:** dosages, appointment slots, and decimal units *(to be built)*
  - **Delivery & e-commerce:** order IDs, COD amounts, addresses, and pin codes *(to be built)*
  - **Multi-language & code-mix packs:** expanding trap coverage across Telugu, Kannada, Malayalam, and Marathi *(to be built)*

The four railway and banking cases above are the fixed regression baseline.

## Sarvam APIs called by the harness
- Sarvam’s latest TTS model (text to speech, configured via env var)
- Saaras (speech to text)
- Sarvam 105B (writes trap sentences, only with `--generate`)

## Generated traps
```bash
python court_harness.py --generate 6 --seed 1
