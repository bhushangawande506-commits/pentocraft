# Text changes and text audit

`docs/content.md` is the untouched source record (exactly as supplied). Every change made to it on the site is listed here.

## 1. Grammar, spelling and capitalisation fixes (nothing reworded)

Applied in `src/lib/services.ts` and `src/lib/site.ts`.

1. "With 30+ years experience in paint" -> "With 30+ years **of** experience in paint" (missing "of")
2. "Hassle free painting!" -> "Hassle**-**free painting!" (hyphen)
3. "Hassle free painting, less dust and smooth operation" -> "Hassle**-**free painting, ..." (hyphen)
4. "Get exact quotation and estimate before painting" -> "Get **an** exact quotation and estimate before painting" (missing article)
5. "POP False ceiling" -> "POP **f**alse ceiling" (capital F mid-phrase)
6. "...caters exclusively to your aesthetic preference" -> "...aesthetic preference**?**" (question had no question mark)
7. "To add color and protection, Selection of unique paint palette is done by color consultant." -> "To add colour and protection, **s**election of **a** unique paint palette is done by **a** colour consultant." (capital S mid-sentence, two missing articles)
8. About: "Our mechanized process ensure swift and hassle-free painting" -> "Our mechanised process ensures swift and hassle-free painting" (verb agreement)

## 2. British / Indian spelling in all visible text

- color -> colour, colors -> colours
- mechanized -> mechanised
- personalized -> personalised
- specialize -> specialise
- "curb appeal" is kept as is (briefly changed to "kerb", reverted at the client's request)

## 3. Rewrites required by the content rules

- Third person -> first person on the Services page and the Exterior process text: "Paintocraft offers / provides / specializes / ensures" -> "We offer / provide / specialise / ensure"; "their skilled painters / experienced team / expert team" -> "our ...".
- Cut-off sentences on the old site are **left out, not completed**: the end of the Exterior painting services paragraph ("Whether you're looking to refresh your façade...") and the end of the Waterproofing paragraph ("Whether it's your roof, basement, or exterior walls,").
- The About text is split into its three natural paragraphs. No wording changed beyond items 1-2 above.
- Hindi line and tagline are used verbatim.

## 4. Text written for the site (not verbatim from content.md) - please confirm

Nothing below contains a number, price, review or claim that is not in `content.md`, but this wording is ours and needs your sign-off.

- **Home hero intro:** "We manage your budget, measurements and process with precise tools, so your painting is swift, clean and hassle-free." (condensed from the About text)
- **Home services intro and the five short service blurbs** on the Home page: condensed from the Services text. The False ceiling & POP blurb uses only the phrases "POP false ceiling", "wood effect POP", "stencil artwork" and "wood polish" from the source.
- **The six process step descriptions** (Home and About). The step *names* come from `content.md`; the one-line descriptions are ours, based on the Exterior process paragraph and the Interior points.
- **Home About teaser:** condensed from the About text.
- **Trust strip wording** (from your brief): Asian Paints & Dulux experience / Exact quotation in Excel / Less dust and mess, with our mechanised process / Expert colour advice.
- **Footer line:** "House painting and home improvement in Pune, backed by 30+ years in the paint industry."
- **Headings and links:** "Everything your walls and ceilings need", "Our recent projects in Pune", "A clear 6-step process, from visit to handover", "Book your free site visit", "See all services", "See more projects", "Read our story", and the section labels from your brief.
- **Booking text:** "Tell us about your home. We will message you on WhatsApp to fix a time for the visit and the exact estimate." plus the form labels, the phone error message, "Send on WhatsApp", the privacy line, and the WhatsApp message template ("Hello Paintocraft, I'd like to book a free site visit.").
- **Reviews:** three `[CLIENT REVIEW]` placeholders. No reviews exist.
- **404 page:** "404", "Page not found", "Back to home".
- **Gallery:** filter labels (All / Interior / Exterior / Designer wall / Ceiling) and the category on each card. Only three photos have a title and area, taken from the old site. Colour hex codes are sampled from the photos.
- **Hidden text:** image alt text, ARIA labels, the skip link and every page's meta description (built only from facts in `content.md`).

## Home page: wording from the approved prototype

The new Home page uses the wording of `docs/paintocraft-prototype`. These lines are not
(or not word for word) in `docs/content.md`. Please check them with the client.

| Where | Line on the site |
|---|---|
| Nav | Work / Process / Book a visit |
| Hero | House painting & home improvement, Pune |
| Hero | The home of your dreams, painted right. |
| Hero | We manage your budget, measurements and process with precise tools, so your painting is swift, clean and hassle-free. |
| Hero | Book a free site visit / Chat on WhatsApp |
| Hero | years in the paint industry |
| Hero | On the wall / Paint the next wall |
| Hero swatch | Keshavnagar Blue: From a designer wall in Keshavnagar |
| Hero swatch | Koregaon Walnut: From a wood-effect ceiling in Koregaon Park |
| Hero swatch | Living Teal: From a living room we painted |
| Hero swatch | Stripe Coral: From a striped feature wall |
| Hero swatch | Kharadi Slate: From a geometric wall in Kharadi |
| Marquee, services | False ceiling & POP (content.md: "POP False ceiling") |
| About band | Excel: exact estimate before we start |
| About band | Less dust: mechanised, hassle-free process |
| Projects | Recent work across Pune |
| Projects | Geometric colour wall (Designer walls) / Living room (Interior painting) / Bedroom (Interior painting) / House exterior (Exterior painting) |
| Before/after | See the difference a coat makes. |
| Before/after | Your vision, our expertise. Drag across the wall to compare it before and after. |
| Before/after | Before / After |
| Before/after | The before image is a digital mock-up of the same wall. (prototype note, shortened) |
| Services | What we do |
| Services | Smooth, flawless finishes with premium materials, from one accent wall to a complete makeover. |
| Services | Durable, weather-resistant paints that protect your home and enhance curb appeal. |
| Services | Textures, patterns and finishes that create unique, personalised walls. |
| Services | Protection against leaks, cracks and dampness for roofs and exterior walls. |
| Services | POP false ceilings, stencil artwork and wood polish, all covered. |
| Process | Transformative painting, step by step |
| Process | A methodical process that starts with a consultation and ends with a quality check, for lasting durability and a better-looking home. |
| Process 1 | We visit and examine every surface before we begin. |
| Process 2 | Careful preparation to fix every flaw. |
| Process 3 | A high-quality primer for perfect adhesion and a level surface. |
| Process 4 | Your palette, selected with our colour consultant. |
| Process 5 | Meticulous painting with less dust and a smooth operation. |
| Process 6 | A thorough assessment before we hand your home back. |
| Call to action | Your vision, our expertise. Let's paint your world together. (punctuation differs) |
| Call to action | WhatsApp us / WhatsApp +91 91589 00012 · Serving homes across Pune |

Not carried over from the prototype: its footer text "Prototype for review" (replaced by the
site's existing copyright line).

## Previous Home content restored to the new Home page

Where the prototype Home and the previous Home (commit 50ffca5) had the same section, the previous
wording is now used: hero kicker, service descriptions, the six process steps, and the headings
"Our recent projects in Pune", "Everything your walls and ceilings need" and "A clear 6-step process,
from visit to handover". The prototype lines they replace (listed above) are no longer shown.
