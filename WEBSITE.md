# Hair by Maddy website

The static website is in `dist/`. To preview locally without publishing:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8000/`.

- The lookbook uses Maddy’s Instagram profile embed. The site has no sample client photos. Add approved public post and Reel links to `dist/config.js` to feature them individually.
- Online booking and checkout are disabled until Maddy’s verified public booking link is configured. Do not put credentials, API tokens, or customer information in this repository.
- This commit does not configure GitHub Pages, an automatic deployment, or a production domain.
- The Great Vibes font is included with its SIL Open Font License in `dist/fonts/`.
