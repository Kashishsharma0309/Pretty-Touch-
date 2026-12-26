# Pretty-Touch-

The finishing touch for pretty women: jewellery, hair, heels, shoes and bags. Every piece has a four-digit code that matches the one shown in the video.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` makes the finished site in `dist`.

## Change the pieces

Everything on sale is in `src/data/products.js`. These are placeholders: the names, prices and codes are examples and the photos are free Unsplash stock.

| Field | What it is |
| --- | --- |
| `code` | The number shown in the video |
| `photo` | `src` is the picture, `pos` is the part to keep in view |
| `storeUrl`, `storeName` | The affiliate link and shop. While empty, the page says the link is coming |
| `cutout` | Optional. Puts the piece on the velvet stand. With a transparent picture use `{ src, ready: true }` |

Each category has one star piece, listed in `src/data/scenes.js`. It appears on the turning stand in Explore, and it needs a `cutout`.

## The pages

- Home: the heading, the code search, the categories, then every piece.
- Explore: the turning stand, a full look for each plan, and all pieces with filters.

## Connecting Firebase later

`loadCatalog()` in `src/lib/catalog.js` is the only place that reads the pieces. Return the same fields from Firestore there and the rest of the site keeps working.

When hosting, send every address to `index.html` so links such as `/piece/5001` open directly.
