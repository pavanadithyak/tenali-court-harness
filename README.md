# Tenali Raman’s Court

A voice test harness for Indian-language alerts — Bulbul speaks a line, Saaras transcribes it, and numbers, dates and IDs that don’t match are marked `SUSPECT` for a human to check by ear, with more traps and tooling to come. Built for the Sarvam Year-End Hackathon.

![Court, Trial and Ledger screens of the web mockup, showing sample data](docs/wireflow.png)

## Case files
- RAIL-01, RAIL-02: railway announcements
- BANK-01, BANK-02: banking alerts

The four cases above are the fixed regression baseline.

## Sarvam APIs called by the harness
- Bulbul (text to speech)
- Saaras (speech to text)
- Sarvam 105B (writes trap sentences, only with `--generate`)

## Generated traps
```bash
python court_harness.py --generate 6 --seed 1
