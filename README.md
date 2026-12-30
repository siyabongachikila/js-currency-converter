# Currency Converter

A small browser-based ZAR/USD converter that fetches the latest available reference rate from the public Frankfurter API. The API requires no key; the page reports network/API failures instead of silently showing a bad result.

Rates are reference data and are generally updated on business days. They are not live trading quotes.

## Run locally

Open `index.html` in a modern browser. The conversion request needs an internet connection.

## Demo checks

- Validate positive numeric input and both conversion directions.
- Same-currency conversion does not need a network request.
- Show a clear message if the rate request fails.

GitHub Pages is not configured for this repository at the moment, so the existing public Pages URL remains unavailable until Pages is enabled for the default branch.
