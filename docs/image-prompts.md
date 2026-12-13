# Domaine Valcourt: image prompts

These are the 50 photos the site uses. Each prompt below is complete on its own: paste one into your image generator as it is. The site has 70 photo spots, and several spots share a photo, so every photo here is used at least once.

Nothing has been generated yet. These are prompts only.

## Batches

The photos are numbered in batches. Photos in the same batch share a setting, light or season, so generate each batch in one sitting with the same tool and settings, and they will look like one shoot.

1. **Hero** (photos 1 to 2): The cut-out building and the sky behind it. Generate the building first, then a sky with light coming from the same side.
2. **The great yard by day** (photos 3 to 7): Le Grand Valcourt and La Grande Cour in summer. Same limestone, same lime trees and gravel in every shot.
3. **The yard through the seasons** (photos 8 to 10): One corner of the same formal garden in spring, autumn and winter. Keep the stone wall, box hedges and gravel identical; change only the season.
4. **The other buildings** (photos 11 to 14): The two new wings, the orangery and the carriage houses, all in the same pale Paris limestone as the main house.
5. **Dusk and night outside** (photos 15 to 18): Blue hour with warm lamp light. Generate together so the sky colour and lantern warmth match.
6. **Gardens and courts** (photos 19 to 24): Lime court, kitchen garden and roses: soft natural daylight, the same old stone walls.
7. **Rooftops** (photos 25 to 28): Zinc roofs, chimneys and roof gardens over western Paris, warm low sun.
8. **Glass houses** (photos 29 to 30): The orangery and the winter garden, both under tall steel-framed glass.
9. **Inside the homes** (photos 31 to 38): Haussmann apartments, the attic duplex and an atelier: oak parquet, plaster mouldings, linen, the same morning light.
10. **Shared rooms** (photos 39 to 47): Stone hall, stair, library, salon, cinema, cellar, playroom and pool: one family of materials across the estate.
11. **Morning life and the neighbourhood** (photos 48 to 50): Early light on the lawn, the market and the woods nearby.

## How to name and add the files

Every file name starts with its prompt number, then a short name from the caption, for example `4-la-grande-cour-from-the-roof.jpg`. Numbers run from 1 to 50 with no gaps, so it is easy to see which ones are done. Put the file in `public/images/`, push, and the photo replaces its placeholder everywhere it is used. The site ignores the leading number when it matches files, so `la-grande-cour-from-the-roof.jpg` works too. JPG, PNG, WebP and AVIF are all fine. Photo 1 must be a transparent PNG.

## How the pictures are cropped

The site cuts the same photo to different shapes in different places, so each prompt asks for the subject in the middle half of the frame, a little off centre.

- Full-screen headers are 16:9 on a computer and about 9:19.5 on a phone. On a phone only a narrow middle strip of a landscape photo shows.
- Cards and tiles are 4:5, 3:4 or square.
- The day panels on the home page are tall slivers (about 1:3) until you hover them, then open to about 3:4.
- The story cards on the home page come in 4:3, 2:3, square, 16:10, 3:4, 4:5 and 3:2.
- Photo 3 is also shown as a small 2.3:1 pill inside the opening headline, so it needs a bold, simple shape in the middle band and no people.
- Photo 4 also sits behind the footer as a wide 21:9 strip that slowly drifts.

Each prompt names the tightest crop it gets and how much of the frame that crop keeps.

## Rules for the edges

Every photo must fill its canvas to all four edges: no white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a printed or framed picture. Each prompt says this, and the Avoid list repeats it. A generator's own corner watermark or logo can't be removed with a prompt. If one appears, regenerate or switch tools, and don't save that file. If you'd like a safety net, I can add a small script that trims a plain border off any photo before it goes on the site.

## Rules for people

9 of the 50 photos include people (20, 23, 24, 26, 38, 40, 47, 48, 49). Nobody faces the camera and no face is visible: people are seen from behind, from the side at a distance, or only as hands. There are no portraits anywhere on the site. The people pages use photos of each person's corner of the estate instead.

## Style shared by every prompt

Natural light, true colour, a muted palette of Paris limestone, zinc, lime-leaf green and oak, real lens depth of field and fine grain. Every composition is off-axis and a little uneven: no mirrored halves, centred subjects, matching pairs or tidy rows, plus small real-life imperfections. These rules are already written into every prompt below.

---

# Batch 1: Hero (photos 1 to 2)

The cut-out building and the sky behind it. Generate the building first, then a sky with light coming from the same side.

## 1. Le Grand Valcourt cut out on a transparent background

**Save as:** `public/images/1-le-grand-valcourt-cut-out.png`  
**Shape:** 16:11  
**Used in:** Home hero, the building in front of the title

```text
A photorealistic photograph, aspect ratio 16:11, delivered as a transparent PNG, at least 6400 x 4400 pixels: the full front façade of Le Grand Valcourt, a seven-storey Paris Haussmann apartment building in pale Lutetian limestone: rusticated ground floor with tall round-arched carriage doors and windows, carved keystones, two continuous wrought-iron balconies on the second and fifth floors, tall French windows with slim grey shutters folded back, a steep blue-grey zinc and slate mansard roof with arched dormers, and a row of pale stone chimney stacks with clay pots.

COMPOSITION: Seen from slightly to the left of centre and from a raised viewpoint about two floors up, so the façade turns a few degrees away and the left side is a touch larger than the right; two shutters half closed, one balcony with a few potted plants and one without, a single lit window. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (16:11).

LIGHT: Soft bright overcast morning light with a faint warm side light from the left, so the carvings read clearly without harsh shadows.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6400 x 4400 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

Deliver as a PNG with a fully transparent background: only the building, cut cleanly along the roofline, chimneys and dormers, with no sky, ground, street, trees or people left in. The whole building is in the frame with a small transparent margin. This is the only image where transparency replaces the edge-to-edge rule.

TRANSPARENCY: the background is fully transparent; edges of the cut-out are clean and natural, with no halo, fringe or leftover sky pixels.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 2. Cloudy blue Paris sky

**Save as:** `public/images/2-cloudy-blue-paris-sky.jpg`  
**Shape:** 3:2  
**Used in:** Home hero, sky behind the title

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a deep clear blue summer sky over Paris filled with soft, layered cumulus clouds, nothing else in the frame: no buildings, no birds, no planes, no sun disc.

COMPOSITION: Clouds gather heavier and brighter in the lower right and thin out towards the upper left, with uneven gaps of open blue; no cloud sits in the centre. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Late morning sun from the upper left, giving the clouds bright edges and soft grey undersides.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

This sits behind the hero building, so the lower third should stay lighter and hazier towards the horizon.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 2: The great yard by day (photos 3 to 7)

Le Grand Valcourt and La Grande Cour in summer. Same limestone, same lime trees and gravel in every shot.

## 3. Le Grand Valcourt façade from the yard

**Save as:** `public/images/3-le-grand-valcourt-facade-from-the-yard.jpg`  
**Shape:** 3:2  
**Used in:** Home, small pill inside the opening headline; Le Grand Valcourt: header, building index and menu

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: the limestone façade of a grand Paris Haussmann building seen from its courtyard: wrought-iron balconies, tall French windows, a steep zinc mansard with dormers, lime trees and a gravel yard in front.

COMPOSITION: Three-quarter view from the left corner of the yard so the façade recedes to the right; a lime branch crosses the upper left corner; the main entrance sits right of centre. The building mass must read as one bold, simple shape in the middle band of the frame, because this photo is also cut into a small 2.3:1 pill inside the home-page headline that reads "Domaine Valcourt is ... five stone buildings around one great yard". Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (pill 2.3:1, full screen 16:9, phone full screen 9:19.5, tile 3:4, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the pill 2.3:1 crop keeps only the middle 65% of the height.

LIGHT: Clear morning light from the left, warm stone, crisp but soft shadows under the balconies.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 4. La Grande Cour from the roof, summer evening

**Save as:** `public/images/4-la-grande-cour-from-the-roof.jpg`  
**Shape:** 3:2  
**Used in:** Home, full-screen photo that shrinks into a card; Footer, slow moving photo behind the closing words

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a large formal Paris courtyard garden seen from a high rooftop: gravel walks, two rectangular lawns, a parterre of low clipped box, a double alley of pleached lime trees and a round stone fountain, enclosed by pale limestone wings with zinc roofs.

COMPOSITION: Looking down at a steep diagonal from one corner of the roof, so the alleys run off at an angle; the fountain sits left of centre and the far wing is cut by the frame; a corner of zinc roof and a chimney pot intrude at the bottom edge. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, wide strip 21:9, phone 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the wide strip 21:9 crop keeps only the middle 64% of the height.

LIGHT: Low golden evening sun raking across from the right, long tree shadows stretching over the gravel.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 5. Lime-tree alley in summer shade

**Save as:** `public/images/5-lime-tree-alley-in-summer-shade.jpg`  
**Shape:** 4:5  
**Used in:** La Grande Cour: header, garden cards and menu

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: an alley of old pleached lime trees in full summer leaf over a raked gravel path, a weathered stone bench and a green painted metal chair half in the shade.

COMPOSITION: Standing just off the path so it curves away to the right; the trunks are unevenly spaced, one leans a little, the chair is turned at an angle and slightly crooked. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 3:4, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the full screen 16:9 crop keeps only the middle 45% of the height.

LIGHT: Dappled midday light through dense leaves, bright patches on the gravel, cool green shade.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 6. Raked gravel walk with long morning shadows

**Save as:** `public/images/6-gravel-walk-with-long-shadows.jpg`  
**Shape:** 3:2  
**Used in:** La Grande Cour: gallery and garden rows

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a freshly raked pale gravel walk beside a clipped lawn edge, with the long shadows of lime trees and a single garden rake leaning against a trunk.

COMPOSITION: Looking along the walk at a low oblique angle, the edge of lawn running in from the lower left; the rake stands right of centre at a slight lean; rake lines in the gravel a little uneven. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, wide 16:9); the card 4:5 crop keeps only the middle 53% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Early morning, sun very low from behind the trees, thin mist, warm highlights and cool blue shadows.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 7. Carved keystone and zinc mansard

**Save as:** `public/images/7-carved-keystone-and-zinc-mansard.jpg`  
**Shape:** 4:5  
**Used in:** Story, The stone and where it came from

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a close architectural detail of pale limestone: a carved keystone with a garland above an arched window, the joints of the dressed stone blocks, and above it the edge of a blue-grey zinc mansard roof with a dormer and a chimney against a cloudy sky.

COMPOSITION: Shot upward at a steep angle from the left, so the keystone sits low left of centre and the roof line runs diagonally to the upper right; a little lichen and a stain on one block. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2, phone full screen 9:19.5); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Soft afternoon light with a warm side light grazing the carving.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 3: The yard through the seasons (photos 8 to 10)

One corner of the same formal garden in spring, autumn and winter. Keep the stone wall, box hedges and gravel identical; change only the season.

## 8. Estate garden in spring

**Save as:** `public/images/8-estate-garden-in-spring-blossom.jpg`  
**Shape:** 3:4  
**Used in:** Every garden page: spring tile

```text
A photorealistic photograph, aspect ratio 3:4, at least 4500 x 6000 pixels: a corner of a formal Paris courtyard garden in early spring: a flowering cherry and a magnolia in bloom, fresh green on clipped box, white tulips in a bed, pale limestone wall behind.

COMPOSITION: Close and oblique; the blossoming branch enters from the upper left; tulips grouped unevenly; petals on the gravel. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 3:4).

LIGHT: Fresh soft morning sun after a shower, a little wet sheen.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4500 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 9. Estate garden in autumn

**Save as:** `public/images/9-estate-garden-in-autumn-gold.jpg`  
**Shape:** 3:4  
**Used in:** Every garden page: autumn tile

```text
A photorealistic photograph, aspect ratio 3:4, at least 4500 x 6000 pixels: a formal Paris courtyard garden in autumn: lime trees turned gold, fallen leaves drifting over gravel and a lawn, a stone bench and a wheelbarrow half full of leaves.

COMPOSITION: Low and oblique from the side of the path; the wheelbarrow stands left of centre tilted; leaves piled unevenly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 3:4).

LIGHT: Low warm October sun with long shadows and a light haze.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4500 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 10. Estate garden in winter frost

**Save as:** `public/images/10-estate-garden-in-winter-frost.jpg`  
**Shape:** 3:4  
**Used in:** Every garden page: winter tile

```text
A photorealistic photograph, aspect ratio 3:4, at least 4500 x 6000 pixels: a formal Paris courtyard garden on a frosty winter morning: bare pleached limes, frost on clipped box and lawn, the stone fountain basin with a skin of ice, pale limestone façade beyond with a few lit windows.

COMPOSITION: Angled view across the lawn; the fountain sits low right partly cut by the frame; footprints across the frosty grass. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 3:4).

LIGHT: Cold clear sunrise, pink-gold light on the frost, pale blue shadows.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4500 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 4: The other buildings (photos 11 to 14)

The two new wings, the orangery and the carriage houses, all in the same pale Paris limestone as the main house.

## 11. Pavillon Est with planted balconies

**Save as:** `public/images/11-pavillon-est-with-planted-balconies.jpg`  
**Shape:** 4:5  
**Used in:** Pavillon Est: header and building index

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a newer limestone wing in Paris style with deep stone balconies overflowing with planters of grasses, lavender, climbing jasmine and small olive trees, tall windows behind.

COMPOSITION: Looking up at the façade from below and to the right so the balconies stack diagonally; planters are each planted differently, one slightly overgrown, a watering can left on one balcony. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, tile 3:4, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the full screen 16:9 crop keeps only the middle 45% of the height.

LIGHT: Spring morning sun from the left, fresh greens against warm stone.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 12. Pavillon Ouest in evening light

**Save as:** `public/images/12-pavillon-ouest-in-evening-light.jpg`  
**Shape:** 3:2  
**Used in:** Home, A day at Valcourt: Soir; Pavillon Ouest: header and building index

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: the west wing of the estate, a limestone building with tall library windows on the ground floor glowing warmly, balconies with ironwork above, lime trees in front.

COMPOSITION: Seen from the far end of the yard at an angle so the wing runs off to the left; a lime trunk cuts the frame on the right third; only some windows lit. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tall sliver 1:3, open panel 3:4, full screen 16:9, phone full screen 9:19.5, tile 3:4, square 1:1); the tall sliver 1:3 crop keeps only the middle 22% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Last golden sunlight on the upper floors, the ground floor already in shade with warm window light.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 13. L’Orangerie steel windows from the garden

**Save as:** `public/images/13-orangerie-steel-windows-from-the-garden.jpg`  
**Shape:** 4:5  
**Used in:** L’Orangerie: header and building index; Story, The first winter in L’Orangerie

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a nineteenth-century orangery with tall arched black steel-framed windows set in limestone, citrus trees visible through the glass, a gravel path and clipped box in front, raindrops on some panes.

COMPOSITION: Close three-quarter view from the left so the arches recede; one window open a crack; a wet leaf stuck to the glass low on the right. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, tile 3:4, square 1:1, wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the full screen 16:9 crop keeps only the middle 45% of the height.

LIGHT: Soft grey light just after rain, gentle reflections in the glass, warm light inside.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 14. Carriage doors of Les Ateliers

**Save as:** `public/images/14-carriage-doors-of-les-ateliers.jpg`  
**Shape:** 3:2  
**Used in:** L’Atelier: gallery and cards; Les Ateliers: header and building index; Story, From horses to painters

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a low row of old brick and limestone carriage houses converted into studios, with tall painted wooden double doors in faded grey-green, one door open onto a small walled garden with a fig tree and a climbing rose on the brick.

COMPOSITION: Looking along the row at an oblique angle from the right; doors at different states, one wide open, one ajar; a bicycle and a potted fig on the cobbles. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, square 1:1, wide 16:9, full screen 16:9, phone full screen 9:19.5, tile 3:4, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Warm late-afternoon sun raking across the doors from the left, long soft shadows on cobbles.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 5: Dusk and night outside (photos 15 to 18)

Blue hour with warm lamp light. Generate together so the sky colour and lantern warmth match.

## 15. The courtyard fountain lit at night

**Save as:** `public/images/15-fountain-lit-at-night.jpg`  
**Shape:** 3:2  
**Used in:** Home, A day at Valcourt: Nuit; Story, The fountain that was buried twice

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a round nineteenth-century stone fountain basin with a single low jet, lit softly from within the water, in a gravel courtyard with lime trees and a few warmly lit windows of the limestone building behind.

COMPOSITION: Low viewpoint from the side of the basin so the rim cuts diagonally across the lower left; the jet sits right of centre; only three windows lit, scattered unevenly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tall sliver 1:3, open panel 3:4, wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2, phone full screen 9:19.5); the tall sliver 1:3 crop keeps only the middle 22% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Blue hour just after sunset, deep blue sky, warm amber window light, soft lit water.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 16. Stone arcade with lanterns at dusk

**Save as:** `public/images/16-stone-arcade-with-lanterns-at-dusk.jpg`  
**Shape:** 3:2  
**Used in:** Pavillon Est: gallery and building index; Le Gardiennage: header

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a vaulted limestone arcade along a courtyard with black iron lanterns glowing, a tall wrought-iron gate at its end, and a few bicycles leaning against one pillar.

COMPOSITION: Looking down the arcade at an angle from one side so the arches recede to the right; lanterns hang at slightly different heights; the gate is half open. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 4:5, square 1:1, wide 16:9, full screen 16:9, phone full screen 9:19.5, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Dusk, deep blue sky beyond the arches, warm lantern light pooling on the stone floor.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 17. Electric car waiting at the estate gate

**Save as:** `public/images/17-electric-car-waiting-at-the-gate.jpg`  
**Shape:** 3:2  
**Used in:** Le Chauffeur: header

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a dark, unbadged modern electric saloon car waiting in a cobbled forecourt beside a tall black wrought-iron gate in a limestone wall, the rear door open, a gloved hand resting on the door frame, city lights beyond.

COMPOSITION: Three-quarter view from the rear at an angle; the car sits right of centre; only a hand and sleeve of the driver are visible at the edge; no number plate or brand visible. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Evening blue hour, warm lantern light on the cobbles, soft reflections on the paintwork.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 18. Small neighbourhood theatre lit at dusk

**Save as:** `public/images/18-small-theatre-lit-at-dusk.jpg`  
**Shape:** 4:5  
**Used in:** Le Quartier: Théâtre du Ranelagh

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: the front of a small old Paris neighbourhood theatre with a painted wooden façade, glazed doors and a glowing canopy of bulbs, nobody about, a bicycle locked to a lamp post, plane trees along the pavement.

COMPOSITION: From across the street at an oblique angle so the façade recedes to the left; one door propped open; a poster case beside the door with no readable text. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5).

LIGHT: Blue dusk, warm light spilling from the doors and canopy onto the wet pavement.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 6: Gardens and courts (photos 19 to 24)

Lime court, kitchen garden and roses: soft natural daylight, the same old stone walls.

## 19. Old limes over moss and a stone basin

**Save as:** `public/images/19-old-limes-over-moss-and-a-stone-basin.jpg`  
**Shape:** 3:2  
**Used in:** La Cour des Tilleuls: header, garden cards, summer tile; Story, Nine trees older than the house

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a quiet small courtyard with nine very old lime trees, gnarled trunks, a carpet of moss and ivy, and a shallow weathered stone basin with a few floating leaves.

COMPOSITION: Low viewpoint near the ground from one side; the basin sits low right, trunks rise unevenly across the frame, one leaning strongly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 3:4, card 4:5, wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Soft green filtered light through a dense canopy, a single shaft of sun reaching the moss.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 20. Reader on a bench under the limes

**Save as:** `public/images/20-reader-on-a-bench-under-the-limes.jpg`  
**Shape:** 4:5  
**People:** yes, never facing the camera  
**Used in:** La Cour des Tilleuls: gallery and garden rows

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a woman in a light linen shirt and trousers sitting on an old stone bench under lime trees, reading a hardback book, seen from behind and slightly to one side at a distance, with a canvas tote bag and a coffee cup beside her.

COMPOSITION: From several metres behind and to the left; the bench runs diagonally; she sits right of centre, head bent over the book, no face visible; leaves scattered on the bench. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, wide 16:9); the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Dappled late-morning light through the leaves.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 21. Lunch table under the lime trees

**Save as:** `public/images/21-lunch-table-under-the-lime-trees.jpg`  
**Shape:** 3:2  
**Used in:** Home, A day at Valcourt: Midi; Le Salon des Résidents: gallery

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a long wooden table under lime trees laid for an unhurried lunch: a crumpled white linen cloth, mismatched ceramic plates, half-full glasses of rosé, bread torn on a board, a bowl of peaches, napkins dropped on chairs, no people.

COMPOSITION: Looking along the table from one end at an angle; chairs pushed back at different angles; the table runs off to the upper right; crumbs and a wine stain on the cloth. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tall sliver 1:3, open panel 3:4, card 4:5, wide 16:9); the tall sliver 1:3 crop keeps only the middle 22% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Bright midday sun filtered through leaves, sparkling glass, soft dappled shadows.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 22. Kitchen garden raised beds

**Save as:** `public/images/22-kitchen-garden-raised-beds.jpg`  
**Shape:** 3:2  
**Used in:** Le Potager: header, garden cards, summer tile

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a walled kitchen garden of raised oak beds with lettuces, chard, beans on hazel poles and herbs, an espaliered pear tree trained on an old stone wall, terracotta pots and a potting bench.

COMPOSITION: From a slightly raised position at a corner so the beds run diagonally away; one bed freshly dug and bare; a trowel and gloves left on an edge. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 3:4, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Early morning sun from the right, dew on leaves, a slight haze.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 23. Hands picking tomatoes in the kitchen garden

**Save as:** `public/images/23-hands-picking-tomatoes.jpg`  
**Shape:** 4:5  
**People:** yes, never facing the camera  
**Used in:** Home, A day at Valcourt: Dimanche

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: close-up of two weathered hands picking ripe heirloom tomatoes from the vine into a worn wicker basket that also holds courgettes and basil; only the hands and forearms in rolled linen sleeves are visible.

COMPOSITION: Close and oblique from the side; the basket sits low left, the hands reach in from the right edge; one split tomato and soil on a fingertip. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tall sliver 1:3, open panel 3:4); the tall sliver 1:3 crop keeps only the middle 42% of the width.

LIGHT: Warm morning sun from behind the plants, backlighting the leaves.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 24. Gardener pruning roses at dawn

**Save as:** `public/images/24-gardener-pruning-roses-at-dawn.jpg`  
**Shape:** 4:5  
**People:** yes, never facing the camera  
**Used in:** Le Potager: gallery, garden rows, people pages

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a gardener in a waxed jacket and canvas apron pruning old climbing roses on a limestone wall with secateurs, a wooden trug of cuttings at her feet, seen from behind.

COMPOSITION: From behind and to the right at a little distance; she stands left of centre, reaching up, head turned towards the roses so no face shows; rose canes spill unevenly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, portrait 3:4, wide 16:9); the portrait 3:4 crop keeps only the middle 94% of the width, and the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Soft dawn light, low and pink-gold, a faint mist in the garden.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 7: Rooftops (photos 25 to 28)

Zinc roofs, chimneys and roof gardens over western Paris, warm low sun.

## 25. Wildflower roof among Paris chimneys

**Save as:** `public/images/25-wildflower-roof-among-chimneys.jpg`  
**Shape:** 3:2  
**Used in:** Le Duplex sous les Toits: gallery and cards; Les Toits Verts: header, garden cards, summer tile

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a green roof meadow of wild grasses, poppies, cornflowers and ox-eye daisies growing on a zinc-roofed Paris building, surrounded by chimney stacks with clay pots, with the grey roofs of Paris stretching away.

COMPOSITION: Low among the grasses so flowers blur slightly in the near foreground; chimneys stand at the right third at different heights; the horizon tilts very slightly downhill. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, square 1:1, wide 16:9, full screen 16:9, phone full screen 9:19.5, card 3:4); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Warm late-afternoon light, a soft haze over the city.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 26. Beekeeper at the rooftop hives

**Save as:** `public/images/26-beekeeper-at-rooftop-hives.jpg`  
**Shape:** 4:5  
**People:** yes, never facing the camera  
**Used in:** Les Toits Verts: gallery and garden rows; Story, Honey from the rooftops

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a beekeeper in a pale suit and veiled hat lifting a frame from one of three weathered wooden beehives among rooftop wildflowers, chimneys and the roofs of Paris beyond, seen from behind.

COMPOSITION: From behind and slightly below; the hives stand at irregular angles left of centre; the beekeeper is right of centre, back to the camera, veil hiding the head; a smoker puffing on a hive lid. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2, phone full screen 9:19.5); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Sunrise light, warm and low from the left, haze over the rooftops.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 27. Birch garden on a penthouse roof

**Save as:** `public/images/27-birch-garden-on-a-penthouse-roof.jpg`  
**Shape:** 3:2  
**Used in:** Le Penthouse Jardin: header and cards

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a private roof garden on a Paris penthouse: young silver birches, drifts of lavender and feather grass, an oak deck and two linen loungers, zinc roofs and chimneys around.

COMPOSITION: From a corner of the deck at an angle; the birches lean slightly in the breeze and are grouped unevenly to the right; one lounger cushion askew. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Golden hour, sun low behind the birches, glowing grass seed heads.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 28. Glass pavilion set for dinner on the roof

**Save as:** `public/images/28-glass-pavilion-set-for-dinner.jpg`  
**Shape:** 3:2  
**Used in:** Le Penthouse Jardin: gallery and cards

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a slim steel-and-glass pavilion on a Paris roof garden with a long oak dining table set for dinner, candles, linen napkins and wine glasses, panoramic views over the city roofs.

COMPOSITION: From outside among the grasses at an angle, looking in; the table runs diagonally; candles at different heights, one chair pulled out. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, square 1:1, wide 16:9); the card 4:5 crop keeps only the middle 53% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Dusk, city lights coming on, warm candlelight inside.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 8: Glass houses (photos 29 to 30)

The orangery and the winter garden, both under tall steel-framed glass.

## 29. Citrus trees and café tables in L’Orangerie

**Save as:** `public/images/29-citrus-trees-and-cafe-tables-in-the-orangerie.jpg`  
**Shape:** 3:2  
**Used in:** L’Orangerie: gallery and building index; Le Jardin d’Hiver: gallery and garden rows

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: inside a bright orangery: lemon and bitter-orange trees in large square white wooden planters on a terracotta tile floor, a few small round marble café tables with bentwood chairs, a coffee cup and folded newspaper on one table.

COMPOSITION: Angled view down the length of the room from one corner; the trees stand at irregular intervals; one chair pulled out and turned; a few fallen leaves on the tiles. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 4:5, square 1:1, wide 16:9, card 4:5); the tile 4:5 crop keeps only the middle 53% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Soft daylight pouring through tall arched windows on the right, gentle shadows of the glazing bars on the floor.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 30. Winter garden with palms and reading chairs

**Save as:** `public/images/30-winter-garden-with-palms-and-reading-chairs.jpg`  
**Shape:** 4:5  
**Used in:** Le Jardin d’Hiver: header, garden cards, summer tile

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a glass winter garden full of palms, tree ferns and potted citrus, two worn linen armchairs and a small side table with a teapot and an open book, condensation misting the lower panes of glass, frosty garden visible outside.

COMPOSITION: From low behind a fern frond on the left that softly frames the view; the chairs sit right of centre at different angles; a throw blanket half fallen off one chair. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 3:4, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the full screen 16:9 crop keeps only the middle 45% of the height.

LIGHT: Cold bright winter daylight outside, soft and diffused through the glass, warm lamp light inside.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 9: Inside the homes (photos 31 to 38)

Haussmann apartments, the attic duplex and an atelier: oak parquet, plaster mouldings, linen, the same morning light.

## 31. Haussmann grand salon with tall windows

**Save as:** `public/images/31-haussmann-grand-salon-with-tall-windows.jpg`  
**Shape:** 3:2  
**Used in:** L’Appartement Haussmann: header, cards and menu

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a grand Haussmann salon: oak chevron parquet, carved plaster mouldings and a ceiling rose, a marble fireplace with a tall mirror, three tall French windows open to a balcony and lime trees, a low linen sofa, a vintage rug and stacks of books; an enfilade of open double doors leading to further rooms.

COMPOSITION: From a corner at an angle, so the windows recede to the right and the enfilade opens on the left; a throw left on the sofa, a book open face down, a vase of branches a little lopsided. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Bright morning sun pouring through the windows, light patches on the parquet.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 32. Dining room with a view of the yard

**Save as:** `public/images/32-dining-room-with-a-view-of-the-yard.jpg`  
**Shape:** 3:2  
**Used in:** L’Appartement: header and cards

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a Paris apartment dining room with an oval oak table, mismatched vintage chairs, wall-to-wall built-in oak cabinets in a gallery hall beyond, and tall windows looking onto lime trees in the yard.

COMPOSITION: Angled from a doorway; the table runs off to the right; chairs pulled out unevenly; a bowl of lemons and a folded newspaper on the table. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Soft daylight from the windows on the right.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 33. Long stone balcony over the yard

**Save as:** `public/images/33-long-stone-balcony-over-the-yard.jpg`  
**Shape:** 4:5  
**Used in:** L’Appartement Haussmann: gallery and cards

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a long Haussmann stone balcony with a black wrought-iron railing, potted geraniums and a small bistro table with two chairs, looking out over lime tree canopies and the courtyard below.

COMPOSITION: Looking along the balcony at a sharp angle from one end so the railing runs off diagonally; one chair turned outwards; a coffee cup left on the table. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, square 1:1, wide 16:9); the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Warm afternoon sun, railing shadows across the stone.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 34. Bedroom in morning light

**Save as:** `public/images/34-bedroom-in-morning-light.jpg`  
**Shape:** 4:5  
**Used in:** L’Appartement: gallery and cards

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a calm Paris bedroom with tall windows and sheer linen curtains, a bed with rumpled white and oat linen and a folded wool blanket, oak floor, a walnut dressing-room door ajar, a carafe of water on a bedside table.

COMPOSITION: From the foot of the bed at an angle so the bed runs diagonally; the duvet turned back on one side only; curtains moving slightly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, square 1:1, wide 16:9); the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Soft early morning sun through the linen curtains, warm glow.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 35. Small salon with balcony doors open

**Save as:** `public/images/35-small-salon-with-balcony-doors-open.jpg`  
**Shape:** 3:2  
**Used in:** Le Pied-à-terre: header and cards

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a compact elegant Paris salon with a pale oak floor, a deep sofa, a fluted oak kitchen wall closed flush, and two French windows open onto a balcony and the green tops of lime trees.

COMPOSITION: From the corner of the room at an angle; one window wide open, the other ajar; a coat on the sofa arm, a plant leaning towards the light. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Early evening light turning warm, a soft breeze in the curtains.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 36. Marble bathroom and folded towels

**Save as:** `public/images/36-marble-bathroom-and-folded-towels.jpg`  
**Shape:** 3:2  
**Used in:** Le Pied-à-terre: gallery and cards; La Piscine: gallery

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a quiet bathroom in honed pale Carrara marble with a deep basin, brass taps, a stack of folded thick white towels on an oak bench and a sprig of eucalyptus.

COMPOSITION: Close and oblique from the side; towels stacked slightly unevenly at the right third; a drop of water on the brass. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5, square 1:1, wide 16:9); the card 4:5 crop keeps only the middle 53% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Soft daylight from a frosted window, gentle reflections.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 37. Duplex living room under the oak trusses

**Save as:** `public/images/37-duplex-under-the-oak-trusses.jpg`  
**Shape:** 3:2  
**Used in:** Le Duplex sous les Toits: header and cards

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a double-height attic living room under exposed old oak roof trusses, a round oculus window with a view of Paris rooftops, white plaster walls, a long linen sofa and a steel and oak stair to a mezzanine.

COMPOSITION: From low in a corner looking up so the trusses cross the frame diagonally; the oculus sits right of centre; a guitar leaning on the wall. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, square 1:1); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Soft daylight from the oculus and roof windows, a warm lamp on.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 38. Painter in a north-light atelier

**Save as:** `public/images/38-painter-in-a-north-light-atelier.jpg`  
**Shape:** 3:2  
**People:** yes, never facing the camera  
**Used in:** L’Atelier: header and cards; Les Ateliers: gallery and building index

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a double-height artist studio under a sloping north-light roof window, whitewashed brick, an oak mezzanine with a steel stair, a large work table with paper and brushes; a painter in a canvas apron stands at an easel seen from behind, working on a large pale canvas.

COMPOSITION: Wide view from a corner, the roof glazing slanting across the top; the painter stands left of centre, back to the camera, head bowed towards the canvas; stools and jars scattered unevenly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, square 1:1, tile 4:5, wide 16:9); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Even cool north light from above, soft shadows, a little warm light from a lamp on the table.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 10: Shared rooms (photos 39 to 47)

Stone hall, stair, library, salon, cinema, cellar, playroom and pool: one family of materials across the estate.

## 39. Oval stair seen from below

**Save as:** `public/images/39-oval-stair-seen-from-below.jpg`  
**Shape:** 4:5  
**Used in:** Le Grand Valcourt: gallery and building index; Story, Restoring the oval stair

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a nineteenth-century oval stone staircase with a delicate wrought-iron balustrade and a polished oak handrail, spiralling up five floors to an oval skylight.

COMPOSITION: Looking straight up from the ground floor but offset to one side, so the oval spiral is off centre and squeezed to the left, the skylight near the top right; one baluster slightly darker where it was repaired. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 4:5, square 1:1, wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2, phone full screen 9:19.5); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the wide 16:9 crop keeps only the middle 45% of the height.

LIGHT: Soft daylight falling from the skylight, brighter at the top, gentle falloff into warm shadow below.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 40. Concierge at the desk in the stone hall

**Save as:** `public/images/40-concierge-desk-in-the-stone-hall.jpg`  
**Shape:** 3:2  
**People:** yes, never facing the camera  
**Used in:** La Conciergerie: header, menu, people pages

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a grand Paris entrance hall in pale stone and oak panelling with a black-and-white marble floor, an oak concierge desk with a brass lamp, a vase of white flowers and a small stack of parcels; a concierge in a dark navy suit stands behind the desk seen from behind and slightly to the side, sorting letters.

COMPOSITION: Angled from the doorway at the left, the desk running away diagonally to the right; the concierge stands right of centre, back to the camera, head turned away towards a pigeon-hole wall; the flowers slightly off-kilter. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, portrait 3:4); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Morning daylight through a tall glazed door on the left, mixed with the warm glow of the brass lamp.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 41. Brass key hooks and oak parcel shelves

**Save as:** `public/images/41-brass-key-hooks-and-parcel-shelves.jpg`  
**Shape:** 4:5  
**Used in:** Le Ménage: header; Story, Twenty-four hours at the desk

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a wall of small numbered brass hooks with a few old-fashioned keys hanging on them, beside oak pigeon-hole shelves holding wrapped parcels, letters and a coiled length of string.

COMPOSITION: Close and oblique from the right so the rows of hooks run away at an angle; some hooks empty, one key swinging slightly, parcels stacked unevenly. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, wide 16:9, story card 4:3, story card 2:3, story card 1:1, story card 16:10, story card 3:4, story card 4:5, story card 3:2); the phone full screen 9:19.5 crop keeps only the middle 58% of the width, and the full screen 16:9 crop keeps only the middle 45% of the height.

LIGHT: Soft daylight from a side window, warm reflections on the brass.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 42. Library with a ladder and a fire

**Save as:** `public/images/42-library-with-a-ladder-and-a-fire.jpg`  
**Shape:** 3:2  
**Used in:** La Bibliothèque: header, accordion and menu

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a residents’ library with floor-to-ceiling oak shelves full of books, a brass rolling ladder, a stone fireplace with a lit fire, two worn leather armchairs and a reading lamp on an oak table, a window seat looking onto the yard.

COMPOSITION: Angled from the side so the shelves recede; the ladder leans at the left third; books stacked unevenly on the table; one armchair turned towards the fire. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Late afternoon window light mixed with warm firelight and lamplight.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 43. Residents’ salon with a grand piano

**Save as:** `public/images/43-residents-salon-with-a-piano.jpg`  
**Shape:** 3:2  
**Used in:** Le Salon des Résidents: header and accordion

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a large residents’ salon on the ground floor: deep sofas, a black grand piano by a tall window looking onto the fountain, a marble coffee bar with cups and a brass espresso machine, fresh flowers.

COMPOSITION: Angled from a corner; the piano lid half open at the left third; cushions uneven; a cup left on the piano stool. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Bright morning light from the windows.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 44. Small cinema with velvet seats

**Save as:** `public/images/44-small-cinema-with-velvet-seats.jpg`  
**Shape:** 3:2  
**Used in:** Le Cinéma: header and accordion

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a small private cinema with deep blue velvet armchairs in a few rows, the projector beam crossing the dark room, a wall of old framed film posters with no readable text, a tray of popcorn on one seat.

COMPOSITION: From the back corner at an angle; the beam runs diagonally overhead; one seat folded up, a blanket draped over another. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Dark room lit by cool blue screen light and the beam, faint warm wall lights.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 45. Brick wine vault by candlelight

**Save as:** `public/images/45-brick-wine-vault-by-candlelight.jpg`  
**Shape:** 3:2  
**Used in:** La Cave: header, accordion, people pages

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: an old vaulted brick wine cellar with oak racks of bottles, iron locker doors, a stone tasting table with candles, a decanter and two glasses of red wine.

COMPOSITION: From low at one end so the vault curves overhead; the table sits right of centre; one glass half drunk, wax dripping on the stone. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (full screen 16:9, phone full screen 9:19.5, card 4:5, portrait 3:4); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Warm candlelight and a few low lamps, deep shadows in the vault.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 46. Playroom opening onto the lawn

**Save as:** `public/images/46-playroom-opening-onto-the-lawn.jpg`  
**Shape:** 3:2  
**Used in:** Pavillon Ouest: gallery and building index; La Salle des Enfants: header and accordion

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a bright children’s playroom with tall glazed doors open to a lawn, a reading nook with cushions, a low craft table with paper and crayons, small rubber boots by the door and wooden toys on the floor.

COMPOSITION: From a low child-height viewpoint at an angle; boots fallen over by the door; paper scattered; the doors open to the right. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tile 4:5, square 1:1, wide 16:9, full screen 16:9, phone full screen 9:19.5, card 4:5); the phone full screen 9:19.5 crop keeps only the middle 31% of the width, and the wide 16:9 crop keeps only the middle 84% of the height.

LIGHT: Soft daylight streaming in from the garden.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 47. Swimmer in the vaulted stone pool

**Save as:** `public/images/47-swimmer-in-the-vaulted-pool.jpg`  
**Shape:** 3:2  
**People:** yes, never facing the camera  
**Used in:** Home, A day at Valcourt: Après-midi; La Piscine: header and accordion

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: an indoor swimming pool under pale stone vaults, a light well above letting daylight fall onto the water; one swimmer doing slow lengths, seen from above and behind, head down in the water; a marble hammam doorway and a stack of towels at the side.

COMPOSITION: From a gallery above one corner looking down at an angle; the swimmer is off centre at the left third moving away; light patterns on the water uneven. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tall sliver 1:3, open panel 3:4, full screen 16:9, phone full screen 9:19.5, card 4:5); the tall sliver 1:3 crop keeps only the middle 22% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: A shaft of soft daylight from the light well, cool turquoise water, warm stone.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

# Batch 11: Morning life and the neighbourhood (photos 48 to 50)

Early light on the lawn, the market and the woods nearby.

## 48. Yoga on the lawn in morning mist

**Save as:** `public/images/48-yoga-on-the-lawn-in-morning-mist.jpg`  
**Shape:** 3:2  
**People:** yes, never facing the camera  
**Used in:** Home, A day at Valcourt: Matin; Le Bien-être: header

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: three people doing slow yoga on mats on a dewy courtyard lawn in morning mist, lime trees and a pale limestone façade behind, seen from behind and from the side at a distance.

COMPOSITION: From behind the group at an angle; the three mats are spaced unevenly left of centre, each person in a slightly different pose, no faces visible; a water bottle tipped over on the grass. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (tall sliver 1:3, open panel 3:4, full screen 16:9, phone full screen 9:19.5, card 4:5); the tall sliver 1:3 crop keeps only the middle 22% of the width, and the full screen 16:9 crop keeps only the middle 84% of the height.

LIGHT: Early morning, soft diffused sun through mist.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 49. Market under the plane trees

**Save as:** `public/images/49-market-under-the-plane-trees.jpg`  
**Shape:** 3:2  
**People:** yes, never facing the camera  
**Used in:** Le Quartier: Marché des Tilleuls, and the menu

```text
A photorealistic photograph, aspect ratio 3:2, at least 6000 x 4000 pixels: a Paris street market under plane trees: stalls of fruit, cheese and flowers with striped awnings, a few shoppers with baskets seen from behind and from the side at a distance, café chairs on the pavement and limestone buildings beyond.

COMPOSITION: Looking along the stalls at an angle; shoppers small in the frame, grouped unevenly, nobody facing the camera; a crate on the pavement in the near left corner. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5); the card 4:5 crop keeps only the middle 53% of the width.

LIGHT: Bright Saturday morning with dappled shade from the plane trees.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 6000 x 4000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```

## 50. Path into the Bois de Boulogne

**Save as:** `public/images/50-path-into-the-bois-de-boulogne.jpg`  
**Shape:** 4:5  
**Used in:** Le Quartier: Bois de Boulogne

```text
A photorealistic photograph, aspect ratio 4:5, at least 4800 x 6000 pixels: a quiet earth path winding into old woodland of oaks and chestnuts, a green wooden bench, a low iron hoop fence along the edge, fallen leaves.

COMPOSITION: From the path edge so it curves away to the left; trees unevenly spaced; the bench sits right of centre slightly crooked. Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (card 4:5).

LIGHT: Soft early autumn morning light with a little mist between the trunks.

STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally 4800 x 6000 pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.

No people in the frame.

EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.

AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.
```


## Extra hero cut-outs (outside the 50 site photos)

Two more transparent buildings stand set back on either side of Le Grand Valcourt in the home hero. Send them with the same numbering, 51 and 52, and they replace the drawn stand-ins.

## 51. Pavillon Ouest cut out on a transparent background (left side of the hero)

**Save as:** `51-hero-building-left.png`
**Shape:** 5:4
**Used in:** Home hero, set back on the left behind Le Grand Valcourt (photo 1). Its right-hand part is hidden behind the centrepiece, so the left half and the roofline matter most.

```text
A photorealistic photograph, aspect ratio 5:4, delivered as a transparent PNG, at least 5000 x 4000 pixels: Pavillon Ouest, a six-storey Paris Haussmann apartment building in the same pale Lutetian limestone as Le Grand Valcourt but plainer: a smooth ground floor with square-headed windows, simple moulded window surrounds without carved keystones, one continuous wrought-iron balcony on the fifth floor only, tall French windows with grey shutters folded back, planted window boxes on a few sills, a zinc mansard with plain dormers and three stone chimney stacks of uneven height.

COMPOSITION: The façade turns a few degrees to the right, towards the centre of the hero, so its left end is the nearest and largest part; the strongest detail (a corner chimney stack, the end of the balcony) sits in the left two thirds. Seen from a raised viewpoint about two floors up, the same height as photo 1, so the three buildings line up in one street. The building fills the full width of the frame and its ground floor runs off the bottom edge, which the site hides under the edge of the hero. Uneven details: one shutter half closed, a few pots on one balcony only, one lit window, a slightly crooked dormer curtain.

LIGHT: Soft bright overcast morning light with a faint warm side light from the left, exactly like photo 1, so the three cut-outs match when they stand together.

STYLE: a real, unretouched editorial architecture photograph, full-frame camera, 50 mm prime at f/5.6, ISO 100, natural light, true colour with a muted palette of Paris limestone cream, warm grey and zinc blue-grey, soft natural contrast, fine grain, crisp detail in stone and ironwork. Weathered stone joints, streaks under the cornice, a little moss on a ledge.

No people in the frame.

TRANSPARENCY: the background is fully transparent: only the building, cut cleanly along the roofline, chimneys and dormers, with no sky, ground, street, trees or people left in, and no halo, fringe or leftover sky pixels. A small transparent margin above the chimneys; the sides and bottom run to the edges.

AVOID: any sign of AI generation, plastic or waxy surfaces, oversaturated colour, HDR halos, glowing edges, warped or melting architecture, bent window frames, impossible perspective, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, a centred one-point straight-on view, a catalogue-perfect staged look, a building taller than seven storeys, dramatic fake skies, italic or any overlaid text, watermark, logo or sparkle in a corner.
```

## 52. Pavillon Est cut out on a transparent background (right side of the hero)

**Save as:** `52-hero-building-right.png`
**Shape:** 5:4
**Used in:** Home hero, set back on the right behind Le Grand Valcourt (photo 1). Its left-hand part is hidden behind the centrepiece, so the right half and the roofline matter most.

```text
A photorealistic photograph, aspect ratio 5:4, delivered as a transparent PNG, at least 5000 x 4000 pixels: Pavillon Est, a six-storey Paris Haussmann apartment building in the same pale Lutetian limestone as Le Grand Valcourt but plainer: deep balconies planted with small shrubs and trailing ivy on the second and fourth floors, simple window surrounds, tall French windows with grey shutters, a zinc mansard with round oculus windows instead of dormers, and two tall stone chimney stacks plus one short one.

COMPOSITION: The façade turns a few degrees to the left, towards the centre of the hero, so its right end is the nearest and largest part; the strongest detail (the planted balconies, a corner chimney) sits in the right two thirds. It must not mirror photo 51: different floor details, different roofline, different planting. Seen from a raised viewpoint about two floors up, the same height as photo 1, so the three buildings line up in one street. The building fills the full width of the frame and its ground floor runs off the bottom edge, which the site hides under the edge of the hero. Uneven details: one shutter half closed, a few pots on one balcony only, one lit window, a slightly crooked dormer curtain.

LIGHT: Soft bright overcast morning light with a faint warm side light from the left, exactly like photo 1, so the three cut-outs match when they stand together.

STYLE: a real, unretouched editorial architecture photograph, full-frame camera, 50 mm prime at f/5.6, ISO 100, natural light, true colour with a muted palette of Paris limestone cream, warm grey and zinc blue-grey, soft natural contrast, fine grain, crisp detail in stone and ironwork. Weathered stone joints, streaks under the cornice, a little moss on a ledge.

No people in the frame.

TRANSPARENCY: the background is fully transparent: only the building, cut cleanly along the roofline, chimneys and dormers, with no sky, ground, street, trees or people left in, and no halo, fringe or leftover sky pixels. A small transparent margin above the chimneys; the sides and bottom run to the edges.

AVOID: any sign of AI generation, plastic or waxy surfaces, oversaturated colour, HDR halos, glowing edges, warped or melting architecture, bent window frames, impossible perspective, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, a centred one-point straight-on view, a catalogue-perfect staged look, a building taller than seven storeys, dramatic fake skies, italic or any overlaid text, watermark, logo or sparkle in a corner.
```
