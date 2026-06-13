# University Course Compass

A simple, modern static web app to help compare 2027-entry English-taught undergraduate options in Mathematics, Computer Science, Statistics, and Mathematics + Finance combinations for a Polish IB applicant. UK universities are modelled with international/overseas fee status, costs are shown in local currency, and global ranking notes use QS.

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

- Continue refreshing 2027/28 fees where universities have not published final overseas/EU rates yet.
- Decide whether offer rate is acceptable when true acceptance/admit rate is unavailable.
- Add exact QS subject-area ranks for Mathematics, Computer Science, Statistics and Finance once the preferred subject taxonomy is final.
- Add living-cost assumptions for Bath, Coventry, London, Milan, Dublin, Delft and the Paris area.
