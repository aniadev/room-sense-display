---
version: 1
slug: "app-pages-index-vue"
primary_target: "app/pages/index.vue"
related_targets: []
---

# Room display (app/pages/index.vue)

- **Scope:** the single screen of the product, one room, one sensor.
- **Mode:** operate.
- **Audience and job:** someone in the room reading from a few metres, or the same person checking on a phone. They need the current temperature and humidity first, then how the day went.
- **Proof:** live readings from a private ThingSpeak channel. No invented figures ship.
- **Constraints:** English by default with Vietnamese; only working controls; read key stays on the server; stale readings never look current.
- **Added by the user after the first build:** faint gridlines with numbers on the y axis, so values can be read off the scene.
- **Later user requests:** fainter gridlines; highs and lows shown as a drawn mark plus the value, without words; an analog clock.
- **Open decisions:** alert thresholds.

## Direction contract

- **THESIS:** The room's day is a landscape print on the wall: temperature is the ridge, humidity is the water in front of it. Refuses the dark gauge dashboard and the two-cards-two-charts layout.
- **OWN-WORLD:** Flat screenprint layers with crisp edges and no gradients: pale sky #bfe3ee, coral ridge #ea5a47 with a deeper #c23a4b foothill, ultramarine water #1f3f9a, one yellow sun #ffd23f, navy ink #14213d. Night edition of the same print for dark rooms. Bricolage Grotesque throughout. Pill controls, filled ink when selected.
- **STORY:** The visitor reads the temperature, then the humidity, sees whether the reading is fresh, then drags the sun along the ridge to read any earlier moment.
- **FIRST VIEWPORT:** Full-bleed scene. Temperature at about 32% of viewport height, top left on the sky; 30-day average top right; ridge across the full width below it; humidity in white inside the water, bottom left; time axis along the bottom edge. Range buttons top right on wide screens, at the bottom within thumb reach on phones.
- **FORM:** Screenprinted landscape poster, item 7 of the second grounded list. Signature interaction: the sun marks the latest reading and travels the ridge as the visitor scrubs. SEED REFERENCE seed:597ecd586e772de1
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
