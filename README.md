# Tenali Raman’s Court

A voice test harness for Indian-language alerts. Bulbul speaks a line, Saaras transcribes it, and numbers, dates and IDs that don’t match are marked `SUSPECT` for a human to check by ear. Built for the Sarvam Year-End Hackathon.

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
    python court_harness.py --generate 6 --seed 1

Sarvam 105B writes a sentence with placeholders. Python picks the amounts, dates, PNRs and references and fills them in. A template with a missing placeholder or its own digits is rejected (up to 3 tries). Every attempt is logged in `runs/day1/trap_templates.jsonl`. The check does not catch numbers written as words, so read the templates. The seed repeats the values, not the model’s wording.

## Run
    pip install -r requirements.txt
    export SARVAM_API_KEY=your_key
    python court_harness.py

In Colab, add `SARVAM_API_KEY` under Secrets, load it into `os.environ`, then call `run_court()` or `run_court(generate=6)`.

Results are written to `runs/day1/` as `chitragupta_ledger.csv` and `chitragupta_report.md`.

## Status
The harness is a command-line script. `web/index.html` is a single-file UI mockup with sample data. It does not call Sarvam yet; open it in a browser to try it.
