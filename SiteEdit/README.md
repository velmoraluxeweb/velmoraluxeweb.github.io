# SiteEdit: merchant content files

This folder contains the content that can be edited without touching the app machinery. The site loads these files when it opens and keeps its built-in content as a fallback.

## Files

- `Home.json` — home-page wording, hero/story images and text, collection heading, and contact copy.
- `Cart.json` — the cart page, checkout form and payment-result page.
- `Legal.json`, `terms.md`, `privacy.md` — the Terms and Conditions and Privacy Policy pages (see "Legal pages" below).
- `Categories/` — one folder per collection, such as `Categories/sprays/`. Each holds that collection's one JSON file (its home page card, its products list and its page style) and all of its product photos. `Categories/index.json` lists the collections.

The `Categories/index.json` file controls which collection cards appear on the home page and their order. Each entry names a collection's folder and its JSON file. To add a collection, make a new folder in `Categories/`, copy an existing collection's JSON file into it as a starting point, put the new collection's photos beside it, and add an entry to `index.json`; then update the file's `folder`, `slug`, `label`, `title`, `description`, `image` and `products`. To remove a collection, remove its entry from `index.json` (and its folder, if you no longer want it). Photo paths start with the collection's folder, such as `/SiteEdit/Categories/sprays/red_diamond.avif`. Keep `slug` stable after the page is published because it is part of the collection URL.

## Editing products

Inside each collection folder in `Categories/`, open the collection's JSON file and edit its `products` list, which comes right after the card details. To remove a product, delete its whole `{ ... }` entry. To add a product, copy an existing product entry and change its values. Keep `id` unique and use an image path beginning with `/SiteEdit/Categories/<folder>/`, with the photo saved in that same folder. For normal apparel sizes, use `"sizes": ["S","M","L","XL"]`; these appear as buttons. For footwear or any product that needs a menu, use `"dropsizes": ["35","36","37","38"]` instead; these appear in a dropdown. Do not use both fields on the same product. A product with neither field does not require a size before adding to cart.

The numeric `price` is stored in **kobo**. The site divides it by 100 and displays it as naira with two decimals, so `3000000` displays as `₦30,000.00`. You no longer need `priceLabel`; delete it if present. Use `"price": null` for a price-on-request item; it displays as `Price on request` on the product card and in the cart.

## Collection page colors

Each product collection file, such as `SiteEdit/Blouses/Blouses.json`, has its own `colors` object for that collection page. These colors affect the collection page only. Edit the six-digit CSS hex values for `background`, `foreground`, `primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `border`, `muted`, `mutedForeground`, `accent`, `accentForeground`, and `pageHero`. This is separate from `SiteEdit/Categories/<Category>/<Category>.json`, whose `titleColor` and `backgroundColor` control the homepage collection card.

## Editing categories

Change `label` to change the home-page card label, `description` to change the category-page introduction, and `image` to change the home-page card image. The `slug` should normally stay unchanged because it is part of the page URL.

## Formatting the homepage intro

All editable SiteEdit text values support a small set of safe formatting tags, including homepage text, category titles and descriptions, product names, story paragraphs, contact labels, and cart product names. The `hero.intro` value is one example. Supported tags: `<b>...</b>` or `<strong>...</strong>` for bold, `<u>...</u>` for underline, `<i>...</i>` or `<em>...</em>` for italics, and `<br>` for a line break. Do not use arbitrary HTML or attributes. For example: `"intro": "Soft <b>pieces</b><br>for every day."`

## Button colors and opacity

Each color-bearing SiteEdit file also accepts a `colors.buttons` object with `default`, `hover`, `pressed`, and `disabled` states. Each state has `background`, `foreground`, `border`, and `opacity` fields. The button states control the primary page buttons and the product-card Add to cart states. (The cart page and payment-result page buttons have their own settings in `SiteEdit/Cart.json`; see "Cart page and payment-result page styling" below.) Opacity values range from `0` (transparent) to `1` (fully opaque).

Every palette color may also have a matching opacity field, such as `backgroundOpacity`, `primaryOpacity`, or `borderOpacity`, with a value from `0` to `1`. These are optional and default to `1`, so existing color files continue to look the same. Category-card files additionally support `backgroundColorOpacity` and `titleColorOpacity`.

## Page colors

Edit the `colors` object in `Home.json` to change the main page palette. Use six-digit CSS hex colors. Available fields are `background`, `foreground`, `primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `border`, `muted`, `mutedForeground`, `accent`, and `accentForeground`. Omit a field to keep the built-in color. Collection-category card colors are controlled only by each category file's `titleColor` and `backgroundColor` in `SiteEdit/Categories/<Category>/<Category>.json`; do not use the homepage `colors` object for those cards.

## Contact information

Edit `contact.links` in `Home.json` to change the contact buttons. Each entry uses `type`, `label`, and `url`; use `type: "email"` for an email link, and use other types such as `whatsapp`, `tiktok`, or `facebook` for links that open in a new tab. You can add, remove, reorder, or rename entries.

## Editing safely

JSON is strict: use double quotes, do not add comments, and keep commas between entries but not after the last entry. After editing, check the file with a JSON validator before committing. Product image files belong in the matching category folder beside its JSON file. The `image` value should use the category folder path, such as `/SiteEdit/Blouses/green_blouse.webp`. The `dropsizes` menu stays open while the page is scrolled or a drag is in progress, and closes when blank space is clicked or tapped.
## Checkout settings

The public checkout settings are in `SiteEdit/Cart.json`. You may edit the backend base URL, provider label, currency display settings, checkout availability, test-mode indicator and store name at the top of that file. Button text, headings, the checkout note and all colours are edited inside the groups described in the next section. The frontend appends `/api/initialize-payment` to `backendUrl`. Product prices and the cart subtotal remain in kobo and are sent directly to the backend without conversion.

**Never put a Paystack secret key, public key, token, password, or other private credential in `SiteEdit/Cart.json` or anywhere in this repository.** The Paystack secret remains exclusively in Vercel as the `PAYSTACK_SECRET_KEY` environment variable. The `testMode` setting is informational only and does not select credentials. The cart is intentionally not cleared when checkout initialization begins; it remains available until payment is confirmed by the backend/payment flow.

## Checkout form fields (customer details, pickup and delivery)

The checkout form's wording and boxes are in `SiteEdit/Cart.json`. Each key that starts with `$comment` is a plain-English note to you: leave the notes in place, the site ignores them.

- `customerFields` and `addressFields` are lists of boxes. Each `{ ... }` is one box, shown in list order. To change a label, edit its `label`. To make a box optional, set `"required": false`. To add a box, copy an existing `{ ... }`, give it a **new** `key` made of letters only, and it will be saved with the order. To remove a box, delete its whole `{ ... }`. Do not delete or rename the `key` of these, because the server needs them: `name` and `phone` (customer), and `recipientName`, `recipientPhone`, `state`, `town` (delivery address). `neighbourhood`, `street`, `landmark` and `directions` may be made optional or removed from view, but keep their `key` spelling if you keep them.
- `"required": "local"` (used by `neighbourhood`) means required only for towns marked `"local": true`.
- `deliveryMethods` are the two big Pickup / Delivery choices. Change the `label` and `description` freely, but never the `key` values `pickup` and `delivery`.
- Everything else near them (`customerSectionTitle`, `sameAsCustomerLabel`, error messages and so on) is plain wording.

The **lists of states, towns and pickup sites are not in this repository**. They live in the private backend repository in `DeliveryEdit/areas.json`. Adding a GIG Logistics or Post Office pickup site, or a new town, is done there.

Phone numbers are checked by the server. The checkout form only shows hints. Personal details entered in this form are sent to the backend when the customer pays; they are never stored in the customer's browser and never sent to Paystack.

## Cart page and payment-result page styling

`SiteEdit/Cart.json` is organised as groups that follow the page from the top down: `basePalette`, `cartHeading`, `cartItems`, `orderSummary` (with `formColors` and `payButton` inside it), the checkout form wording block, `emptyCart`, and `paymentStatusPage`. Inside each group the words come first, then every colour with its opacity on the very next line, so `titleColor` is always followed by `titleOpacity`. Opacity runs from `0` (invisible) to `1` (solid). Colours are six-digit codes such as `#3f4d46`.

Buttons sit inside the group of the section they belong to (the Continue shopping button inside `cartHeading`, the Pay button inside `orderSummary`, and the payment-result page's own Continue shopping button inside `paymentStatusPage`). Each button has a `text` and then colour sets: `normal` (resting), `hover` (mouse over), and for the Pay button also `pressed` (while checkout starts) and `disabled` (not ready to pay). Every set has `backgroundColor`, `textColor` and `borderColor`, each followed by its opacity.

`emptyCart` (shown when the cart is empty): `markText` is the letters in the gold circle (built-in `VG`, up to 4), coloured by `markColor` on `markBackgroundColor`. An arched dark card (`cardBackgroundColor`, `"default"` = the Contact panel colour in Home.json; `cardOpacity` `0` removes it) rises above the circle and holds the heading and message. Its rounded corners and shadow come from Home.json `darkCards`. `cartHeading.cardBackgroundColor` / `cardOpacity` do the same for a card behind the small label and "Your cart." title.

The quantity (+ / -) and Remove buttons on each cart item are not styled here; they use `basePalette`. The colour behind the whole page comes from `Home.json`. The space above and below the payment-result page's Continue shopping button is fixed at 3rem in the site style sheet and is not a SiteEdit setting.

## Fonts and font sizes (Home.json, Cart.json and category files)

Under every text setting there are two lines: `...Font` and `...FontSize`, followed by that text's colour and opacity. `"default"` keeps the site's current look exactly as it is.

To change a font, type its name exactly as it appears on fonts.google.com (for example `Playfair Display` or `Great Vibes`). These 14 load fastest because they are fetched together: Instrument Serif, DM Sans, Inter, Playfair Display, Cormorant Garamond, Lora, Libre Baskerville, DM Serif Display, Poppins, Montserrat, Raleway, Nunito, Great Vibes, Dancing Script. Any other Google font is fetched on its own, in its regular weight (bold text in it is thickened by the browser). If Google does not have a font by that name (a typo, for example), that text keeps its normal font and the Vercel logs say which file named which font.

A font size is a number with a unit such as `1.5rem` or `24px` (rem, em, px, vw, vh and % work); it then applies at every screen width. Anything that is not a valid size is ignored.


## Home.json

Groups run from the top of the page down, after two site-wide groups: `errors`, `floatingHeader`, `basePalette`, `quiltPattern`, `darkCards`, `otherButtons`, `goldBars`, `topBar`, `navigation`, `hero`, `marquee`, `topPicks`, `collection`, `categoryPages`, `about`, `contact`, `footer`, `notifications`. The top bar, navigation and footer appear on every page, so their words and colours here apply to all pages. The order of groups and lines does not matter to the site (it finds each setting by name); it is only kept tidy so things are easy to find.

- `errors`: the error picture, the "Temporarily Unavailable" words, and their font, size, colour and opacity. These are used everywhere the words appear: home page cards, category pages and product cards. `homeTilePanelColor` and its opacity are the pale panel behind the words on a home page card.
- `floatingHeader`: `"enabled": true` keeps the dark top bar and the white logo/links bar at the top of the screen while scrolling; `false` lets them scroll away. If the line is missing or not true/false, the header does not float and the mistake is written to the Vercel logs.
- `quiltPattern`: a quilted, buttoned-cushion pattern with gold buttons laid over the green page colour, under the words and cards. `enabled` true/false; `opacity` 0 to 1; `size` is one diamond's width (such as `110px`) and `cushionShade` 0 (flat) to 1 (deep). Screens 700px wide or less use `phoneSize`, `phoneCushionShade` and `phoneOpacity` (`"default"` = `opacity`). `lineColor`/`lineOpacity` colour the gold piping; `buttonColor`, `buttonHighlightColor` (shine) and `buttonShadowColor` (dark edge) colour the buttons, and `buttonOpacity` (`"default"` = `opacity`) can keep them brighter than the cushions. `areas` switches each place on or off: `picks`, `collection` (the roses band, off to start), `about`, `contact`, `categoryPages`, `legalPages` (Terms and Privacy), `cartPages` (cart and payment result) and `notFound`.
- `darkCards`: the dark green cards behind words (About words, Contact panel, cart page heading, empty-cart card). `cornerRadius` rounds each corner (such as `14px`; `0px` for square) and `shadowOpacity` sets how dark the drop shadow under each card is (`0` none to `1`; built-in `0.45`; it grows slightly on bigger screens).
- `otherButtons`: colours, font and size for buttons that have no settings of their own (for example the page-not-found button).
- `goldBars`: the gold bar borders on every page. `lightColor`, `middleColor` and `darkColor` are the three golds (light on the top and left of each bar, dark on the bottom and right). `large`, `medium` and `small` are the three thicknesses, each with a `Size` (such as `0.375rem`, which grows with the shopper's text size, or `6px`) and a `MinSize` and `MaxSize` that keep it between two pixel sizes. Large: navigation bar, footer, page openings, product and category cards, the rose picture's arch, the top of the cart, Terms/Privacy panels. Medium: buttons, scrolling banner, phone menu. Small: divider lines, size buttons and lists, form boxes, table lines. Corners are square, except pill-shaped buttons, where the bar follows the curve. The colour circles keep thin lines; the thin lines in the cart's item list and Order summary take their colour from Cart.json.
- `navigation.floatingCartButton`: the round cart button near the top right of every page except the cart. It shows the cart subtotal in naira (₦0.00 when empty), so it has no `text` line; `font` and `fontSize` as usual; `normal` (resting) and `hover` (mouse over) each have a background and text colour; `countBadge` is the small circle with the number of items. Its gold ring comes from `goldBars`.
- `notifications`: the brief box that pops up in the middle of the screen on every page. Its words: `addedText` (Add to cart), `maxInCartText` (the most available is already in the cart), `removedText` (Remove on the cart page), `cartClearedText` (Clear cart) and `paymentConfirmedText` (the payment page, when a successful payment empties the cart). `{item}` becomes the product's name. A message set to `""` shows no box for that event. Then `font`, `fontSize`, text and background colours with opacities, and `showSeconds` (how long it stays, 0.8 to 15; built-in 2.4). Its gold border comes from `goldBars`.
- `topPicks` (Grace's Picks): a sliding row of products under the scrolling banner, 6 across on the widest screens, then 5, 4, 3 and 2 on phones. `items` is a list of product ids in square brackets, in the order to show, such as `["fragrances-001", "body-wash-002"]` (the same ids as the category files). Unknown or Temporarily Unavailable ids are skipped, and an empty list `[]` hides the section. `titleText` is the centred heading (empty `""` hides it), with its font, size, colour and the short gold line under it (`titleLineColor`). `titleFrame` is an optional picture behind the heading (such as `"assets/vgc_picks_plaque.png"`); the words sit in its middle and scale with it, and the gold line is hidden. `""` means none. `arrowButtons` and `dots` colour the controls under the row, which only show when there are more picks than fit across. The cards themselves look like category-page cards (`categoryPages`).
- `hero.heroImage`: the picture that fills the opening section, such as `"/assets/vgc_hero.png"`; `""` keeps the plain background colours. It is pinned to the bottom right corner, where the picture's main graphic goes (the right 50% of the width and the bottom 45% of the height); the words never enter that corner. Wider screens: the words stay in the left half, and the section is between half and all of the picture's height, so no more than the top 50% of the picture is cut off and nothing from the left. Phones: the words stay in the top 55%; the section is at least the picture's height and grows to fit longer words, cutting no more than the left 45%. If the words still do not fit, they shrink a little.
- `about`: the gold-bar arch window on the left holds `image` (the rose), with the small note card (`noteText`, `noteSmallText`, their fonts and colours) and `portraitFrameBackgroundColor` behind the picture. Leave both note words `""` to hide the card. `textCardBackgroundColor` and `textCardOpacity` are the card behind the About words (title, paragraphs and signature) so they read clearly over the quilt; `"default"` uses the Contact panel colour (`contact.panelBackgroundColor`), and opacity `0` removes the card.
- `basePalette.backgroundImage`: a picture behind every page, such as `"vgc_background.webp"` (a bare name is looked for in `assets/`; `"assets/…"`, `"SiteEdit/…"` or a path starting with `/` also work). It fills the screen and stays put while the page scrolls. It is scaled down to cover the screen but never drawn larger than its own pixel size and never stretched; on a screen bigger than the picture it repeats, centred. It sits on top of `pageBackgroundColor`, which shows only while it loads or where the picture is see-through. `""` or `"default"` turns it off.
- `backgroundColor` / `backgroundOpacity` in `topPicks`, `collection`, `about` and `contact`: each section's own colour band across the full screen width, laid over the background picture. `"default"` uses `basePalette.pageBackgroundColor`; opacity `1` hides the picture, `0` shows it untouched. Grace's Picks, About and Contact start at the page colour with opacity 1; Collection starts at opacity 0 so the picture shows there. The Collection band has gold bars (medium thickness, from `goldBars`) along its top and bottom.
- `collection.cards`: the title and background colours (with opacities) shared by every category card on the home page. A card file that says `"default"` for one of them uses the value here.
- `categoryPages`: the shared look of every category page. It has the same groups and settings as the `categoryPageStyle` block in each category file (see "Category files" below).
- `marquee.bannerHeight` is `"default"` (today's height) or a height such as `3.5rem`.
- `footer.legalText` is the line under the store name. Words written as `[Terms and Conditions](terms)` become a link to that legal page; see "Legal pages" below.

Each category card's words and picture are edited in the `Categories` folder; their shared colours are in `collection.cards`.

Where the buttons go: a home page category card opens that category at the top of its page. All collections (category pages) and Continue shopping (cart) return to the Collection section of the home page. The payment-complete page's Continue shopping goes to the top of the home page. The Collection, About and Contact links go to those sections, stopping just below the floating header, and Home goes to the very top. The browser's Back button returns to where you were.


## Category files

Each category has one folder and one JSON file, named in `Categories/index.json`:

- `"folder"` names the folder `SiteEdit/Categories/<folder>/`, which holds the JSON file and the category's photos. Lowercased, it is also the name the site asks the backend for, so its spelling must match the first word of that category's `loadCategory(...)` line in the backend's `lib/catalog-data.js`. Capitals may differ.
- `"file"` names the JSON file: `SiteEdit/Categories/<folder>/<file>`. If you rename the file, change `"file"` to match. If `"file"` is missing, that category shows Temporarily Unavailable and the Vercel logs say so.

The file has three parts, in this order. First come the category's words and home page card: `slug` (the page address), `label`, `title`, `description`, `image`, and the card's title and background colours (`titleColor`, `titleColorOpacity`, `backgroundColor`, `backgroundColorOpacity`). Each of these four says `"default"` to use `Home.json` → `collection` → `cards`, or holds the card's own value.

Then comes the `products` list, and last a block called `categoryPageStyle`. Each product's `"id"` must match an `"id"` in the backend's CatalogEdit file exactly. Every setting in `categoryPageStyle` says `"default"`, which means it uses the same setting in `Home.json` → `categoryPages`; change that block to restyle every category page at once. To give one category its own look for a setting, replace `"default"` with a value in that category's file; only that setting, on that page, changes, and putting `"default"` back undoes it. A setting that is missing counts as `"default"`. A setting that says `"default"` in `Home.json` too keeps the site's built-in look. This applies to colours, opacities, fonts, sizes and words alike.


## Subcategories (groups inside a category page)

A category page can split its products into groups, each with its own heading. Hair Care & Colour is set up this way, with one subcategory, Hair Coloring. Two small additions do it, and a category without them looks exactly as before.

1. In the category's card file, `SiteEdit/Categories/<folder>/<file>`, list the subcategories in the order they should appear on the page:

```json
"subcategories": [
  { "key": "hair-coloring", "label": "Hair Coloring" },
  { "key": "hair-care", "label": "Hair Care" }
],
```

2. In the same file's `products` list, give each product the `key` of its subcategory, right under its `id`:

```json
{
  "id": "hair-001",
  "subcategory": "hair-coloring",
  "variants": [ ... ]
}
```

- `label` is the heading shoppers see. Change it whenever you like; the formatting tags (`<b>`, `<i>`...) work in it.
- `key` is small letters, numbers and dashes only. It is also the end of that subcategory's **shareable link**, such as `velmoragraceful.com.ng/category/hair-care#hair-coloring`, which opens the page at that heading. Once you have shared a link, keep its `key` the same. A link whose `key` no longer exists simply opens the page at the top.
- A product with no `subcategory` goes in a last group headed **More**. A product whose `subcategory` is not in the list also goes there, and the Vercel logs say which product.
- A product that is Temporarily Unavailable (a mistake in its CatalogEdit entry) goes in its own group at the very bottom, under More, headed by `unavailableHeadingText`. It has no jump button, and it moves back into its subcategory as soon as the mistake is fixed.
- A subcategory with no products is not shown, so you can list one before its products arrive.
- With two or more groups, a row of buttons above the first heading jumps to each group. Each button is that group's shareable link, and the browser's Back button returns to where you were.
- Colours, fonts and the word "More" are in `categoryPageStyle` → `subcategories` (heading, the thin line under it, and the jump buttons' `normal` and `hover` looks). Every category file has this group; like the rest of `categoryPageStyle` it says `"default"` and follows `Home.json` → `categoryPages`.
- A centred **Back to Top** button sits under each group's cards (on a category without subcategories, under all the cards). It glides back to the top of the page and takes any `#hair-coloring` off the address. A button that is already on the first screen when the page opens is hidden, so short pages don't show one. Its words, font and `normal`/`hover` colours are in `Home.json` → `categoryPages` → `backToTopButton`; a colour left as `"default"` copies the jump buttons.
- Subcategories are a SiteEdit setting only. The backend's CatalogEdit files and the admin stock page are not affected.


## Stock wording on product cards and in the cart

The product card and cart show live stock from the backend. All of this wording has a built-in default, so nothing below has to be added. To change a word, add the line to the matching group.

- **Product cards** (add inside a collection file's `productCards` group): `stockSelectSizeText` ("In Stock: Select a size"), `stockCountText` ("In Stock: {n}", where `{n}` becomes the number), `stockNotTrackedText` ("In Stock", shown instead of a number for items with `"requireStock": false` in the backend's CatalogEdit), `soldOutText` ("Sold out"), and under `addButton`: `maxInCartText` ("Maximum in cart").
- **Cart items** (`Cart.json`, `cartItems` group): `stockLimitText`, `maxPerItemText`, `contactLinkText`, `cartUpdatedPrefixText`, `stockChangedText`, `cartUpdatedText`.
- **Order summary** (`Cart.json`, `orderSummary` group): `deliveryLabelText` (Delivery Fee), `deliveryPromptText`, `noDeliveryFeeText`, `taxLabelText`, `taxIncludedText`, `vatIncludedText` (`{percent}` becomes the rate) and `totalLabelText`.

The most of one item a customer can order (default 10) is set in the BACKEND file `CatalogEdit/limits.json`, not here. Sizes with no stock cannot be picked. Items with `"requireStock": false` in CatalogEdit (whole file, product, colour or shade) are never sold out: they skip the stock check and are limited only by that maximum. Delivery fees and tax rates are set in the backend file `DeliveryEdit/areas.json`. Prices already include VAT, so the cart's Tax row only says Included.

## Products in several colours

A product sold in colours shows as ONE card with colour circles under the price. The colours themselves (their names, ids, prices and sizes) are set in the backend's `CatalogEdit` file; see `CatalogEdit/variantTemplate` there for every way to write one. Here, in the category's products list, each colour gets its photo and the colour of its circle, under the same colour id:

```json
{
  "id": "shoes-002",
  "variants": [
    { "id": "shoes-002-green", "image": "/SiteEdit/Shoes/leaf-lace-heels-green.jpg", "swatch": "#2f6b45" },
    { "id": "shoes-002-gold", "image": "/SiteEdit/Shoes/leaf-lace-heels-gold.jpg", "swatch": "#c9a54a" }
  ]
}
```

- `swatch` is a six-digit colour code. A colour with no swatch (or a mistyped one) shows a striped, dashed circle so it is easy to spot.
- The card opens on the first colour that has stock. Tapping a circle changes the photo, the title ("Leaf & Lace Heels — Gold"), the price, the sizes and the stock line. A colour sold out in every size shows faded with a line through it, but can still be tapped to see its photo.
- When some sizes cost more (`sizePrices` in CatalogEdit), the card shows "From ₦…" (the lowest price) until a size is picked, then that size's price. The words are `fromPriceText` in `categoryPageStyle` ({price} is replaced by the amount).
- Circle size, gap, border, the ring around the chosen colour and the sold-out line are in `categoryPageStyle` → `productCards` → `colorSwatches`. Phones fit 4 circles in one row at the default size, tablets about 6, computers about 8; more wrap onto a centred second row.

### Shades of a colour

A colour can have shades, for example Red → Red, Wine, Crimson. The shades (names, ids, prices, sizes) are set in the backend's `CatalogEdit` file inside their colour; see example 4 in `CatalogEdit/variantTemplate`. A colour with shades is not sold itself, so to sell plain Red too, list it as a shade called Red. Here, each shade gets its photo and circle colour inside its colour, under the shade's id:

```json
{ "id": "test-002-red", "image": "/SiteEdit/Categories/test/red.jpg", "swatch": "#ff0000", "shades": [
  { "id": "test-002-red-red", "image": "/SiteEdit/Categories/test/red.jpg", "swatch": "#ff0000" },
  { "id": "test-002-red-wine", "image": "/SiteEdit/Categories/test/wine.jpg", "swatch": "#722f37" }
] }
```

- The colour keeps its own `image` and `swatch`: they are shown until a shade is picked, with Add to cart reading "Choose a shade".
- A colour with shades has a small ▾ on its circle. Tapping it opens a menu of its shades (a shade sold out in every size is crossed out and can't be picked). After a shade is picked, the circle takes the shade's colour and the photo, title ("Always in stock — Red - Wine"), price, sizes and stock switch to that shade. The choice is remembered while the page is open.
- "Select color for shade" shows above the circles on any product that has a colour with shades.
- The note's words, font, size and colour, the ▾ colour and the "Choose a shade" wording are in `categoryPageStyle` → `productCards` → `colorSwatches` → `shades`. The shade menu uses the `sizeDropdown` menu colours.
- The product's description is shared by every colour and shade.

## Product photo galleries (the lightbox)

Tapping a product photo opens a large view (a "lightbox") over the page. It works on every category page, with or without extra photos. It shows:

- the card's photo, followed by any photos in the product's `gallery` list. Use the left/right arrows, the dots, or swipe sideways to move between photos. The arrows and dots only appear when there is more than one photo.
- the product name, price, colour circles, the **description** from CatalogEdit, the size choice, the stock line and Add to cart. These are the same controls as on the card, so choosing a size or adding to the cart in one shows in the other. The description is the most specific one written in CatalogEdit: a shade's own, else its colour's, else the product's.
- the size and shade lists open upward inside the lightbox, so a long list never pushes the box past the bottom of the screen (on tablets too).

A card whose product (or chosen colour) has a gallery also gets left/right arrows on its photo, without dots. Tapping the photo itself opens the lightbox on the photo the card is showing.

Close it with the X in the corner, a tap on the dark area outside it, the phone's Back button, or the Esc key.

Extra photos go in a `gallery` list next to `image` in the category's products list. The `image` stays the card's photo and comes first in the lightbox. For a product sold in colours, each colour has its own gallery, so tapping a colour circle in the lightbox switches to that colour's photos:

```json
{ "id": "body-wash-002-chamomile",
  "image": "/SiteEdit/Categories/body-care/body_wash_example2.webp",
  "gallery": ["/SiteEdit/Categories/body-care/body_wash_example3.jpg", "/SiteEdit/Categories/body-care/body_wash_example4.jpg"],
  "swatch": "#c6c500" }
```

A product with no colours puts `gallery` right next to its own `image`.

- `gallery` is optional. Without it, the lightbox shows just the one photo.
- A gallery photo that can't be found shows the error picture and is reported to the Vercel logs, like any other photo. A `gallery` that isn't a list in square brackets `[ ]` is reported as well.
- Only the photo being viewed and its neighbours are downloaded, and only once the lightbox is opened; a card's arrows load the next photo only when tapped. Opening a category page costs no more data than before. Keep photos around 1200 pixels on the long side (roughly 200–300 KB each) so they stay quick on mobile data.
- The arrow buttons (cards and lightbox) and the dots are set in Home.json → `categoryPages` → `productCards` → `gallery`: `arrowButtons` (background, arrow and ring colour, plus `lightboxSize` and `cardSize`) and `dots` (dot, current dot and ring colour, plus `size`). Sizes are written like `"1.8rem"`; however small the arrows and dots look, the area a finger can tap stays at least 2.25rem. Every category uses these through `"default"`; a category can override one value in its own `categoryPageStyle`. The ring's width stays in the style sheet.

## When something can't be shown ("Temporarily Unavailable")

A mistake in one file no longer takes down the whole site:

- A category file with a mistake (a missing comma, for example) makes only that category show **Temporarily Unavailable**, on its home-page tile and its page. Every other category works.
- A product listed here whose id isn't in CatalogEdit (or has a mistake there) shows as a Temporarily Unavailable card with the error picture. The rest of the category works.
- A photo that can't be found shows the error picture instead.
- `Home.json`, `Cart.json` and `Categories/index.json` are used by every page, so a mistake in one of them still shows the site's older built-in content, as before. It is now reported, though.

Visitors only see the words and picture set in `Home.json` → `errors` (`unavailableText` and `image`; the picture lives in the `assets` folder next to the roses). The details (which file, which line and column, or which product id) are written to the **Vercel logs** of the backend: Vercel dashboard → the backend project → Logs, and look for lines starting `SiteEdit error:` or `CatalogEdit error:`. Vercel keeps these logs for a short time only, so look soon after an edit; opening the broken page again sends the report again (at most once every 10 minutes for the same mistake).

Text from these files now keeps every space typed in it, so several spaces in a row show as several. A stray space at the start or end of a value will show too, which makes it easy to find. The scrolling banner keeps its spaces but never wraps.


## Legal pages (Terms and Conditions, Privacy Policy)

Each legal document is its own file in this folder, so it can be updated on its own when the law or the business changes:

- `terms.md` — Terms and Conditions, shown at velmoragraceful.com.ng/terms
- `privacy.md` — Privacy Policy, shown at velmoragraceful.com.ng/privacy
- `Legal.json` — names those files, holds each page's title and dates, and the colours, fonts and sizes shared by both pages.

**Writing in the .md files** (GitHub shows the formatting when you open the file there):

- `## 1. Products and Availability` — a numbered section heading. Every `##` line also appears in the Contents list.
- `### A. Customer and Contact Information` — a smaller heading inside a section (not in the Contents list).
- `**Doorstep Delivery:**` — bold. Underline is not used, because underlined words look like links on the web.
- `- ` at the start of a line — a bullet point. `1. ` at the start of a line — a numbered list (so only use `1.` at the start of a line for lists or after `## `).
- A blank line starts a new paragraph. A single line break stays a line break.
- Web addresses and email addresses become links by themselves. `[Privacy Policy](privacy)` links to another legal page.
- A table is written with `|` between the columns and a `| --- | --- |` line under the first row (see section 4 of `privacy.md`).

The title and the Effective Date are **not** written in the .md file; they are in `Legal.json` (`titleText`, `effectiveDateText`, `lastUpdatedText`). When a document changes, edit the .md file and update its date in `Legal.json`.

**Links to the legal pages** are written the same way in any sentence: `[Words](terms)` or `[Words](privacy)`. They are used in `Home.json` (`footer.legalText`) and in `Cart.json` (`orderSummary.agreementText`, the line under the Paystack note). The cart's links, and the footer's links while on the cart page, open in a new tab so a half-filled checkout form is not lost.

**Adding another page** (for example a returns policy): add a new `.md` file here, copy a `{ ... }` entry inside `Legal.json` → `pages`, give it a new name (small letters and dashes: that name becomes the web address) and its `file`, then link to it with `[Returns Policy](returns)`.

If a `.md` file is missing or misnamed, that page shows the Temporarily Unavailable words from `Home.json` and the Vercel logs say which file. A mistake in `Legal.json` only affects the legal pages; the shop keeps working.
