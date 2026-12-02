# evoseed-ai.github.io

Official website of **EvoSeed AI · 智衍万物**: a static site served by GitHub Pages (no build step).

- `index.html`: page content (English, the default language)
- `assets/js/main.js`: Chinese translations (`ZH`), language toggle, animations
- `assets/css/style.css`: styles

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000  (Chinese: http://localhost:8000/?lang=zh)
```

## Edit copy

Every translatable element has a `data-i18n="key"`. Change the English text in `index.html` and the
matching key in the `ZH` object in `assets/js/main.js`.

## Custom domain

Add a `CNAME` file containing the domain (e.g. `www.example.com`), then point DNS at GitHub Pages:
a `CNAME` record to `evoseed-ai.github.io` for a subdomain, or `A` records to
185.199.108.153 / .109.153 / .110.153 / .111.153 for an apex domain.
