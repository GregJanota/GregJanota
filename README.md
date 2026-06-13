# University Course Compass

A simple, modern static web app to help compare English-taught undergraduate options in Mathematics, Computer Science, Statistics, and Mathematics + Finance combinations for a Polish IB applicant.

## Run locally

```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

## Current scope

The first version includes a sourced shortlist for:

- University of Bath
- University of Warwick
- Imperial College London
- LSE
- Bocconi University
- Trinity College Dublin
- TU Delft
- École Polytechnique

Each card is structured around modules, annual cost, scholarships, course/location information, employment-statistics sources, rankings, requirements and acceptance-rate notes.

## Important research decisions still needed

- Confirm the target intake year before locking fees, requirements and deadlines.
- Confirm whether UK universities should be modelled as international-fee options for a Polish resident/national.
- Choose a single comparison currency or keep native currencies with optional conversion.
- Decide whether offer rate is acceptable when true acceptance/admit rate is unavailable.
- Choose the ranking sources to standardise across all countries.
