# Royal Marathi Wedding Invitation Template

A responsive, luxury Marathi wedding invitation website featuring a wax-seal opening curtain, live countdown timer with automatic theme & celebration transitions, ceremony schedule with Google Maps & Calendar integration, scroll- & tap-interactive resting rose petals, a pile-of-cards pre-wedding photo gallery, dynamic background music, and a final-day flower & fireworks celebration.

---

## 📁 Project Structure

```text
Mahesh-Gauravi-Wedding/
├── index.html                      # Main invitation markup & SEO/WhatsApp meta tags
├── config.js                       # Central configuration (names, dates, venues, media)
├── styles.css                      # Royal ivory/burgundy/gold theme, pile & celebration CSS
├── script.js                       # Curtain, countdown, music, pre-wedding reel & petals
├── couple-hero.png                 # Faceless couple illustration (transparent PNG)
├── placeholder-groom.svg           # Groom portrait placeholder
├── placeholder-bride.svg           # Bride portrait placeholder
├── placeholder-wedding-hands.svg   # Ceremony photo placeholder
├── placeholder-prewedding-1..7.svg # Pre-wedding pile-of-cards placeholders
├── petal-1.png .. petal-7.png      # Real rose petal sprites (used in both modes)
├── music.mp3                       # Main background music (> 1 day left)
├── prewedding-music.mp3            # Music played during the pre-wedding photo gallery
└── mangalashtaka.mp3               # Final-day music (<= 1 day left & after countdown)
```

---

## ⏳ How the Theme & Effects Change as the Timer Changes

The invitation automatically evolves across **three phases** controlled by `updateCountdown()` in `script.js` and CSS body classes in `styles.css`:

| Phase | Condition | Body Class | Rose Petals & Visuals | Background Music | Calendar Buttons & Timer |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Normal Countdown** | `> 24 hours` left (`diff > 86400000`) | *(default)* | **Interactive Resting Rose Petals** (`#interactivePetals`) frame the card edges & react to scroll/tap | `music.mp3` (switches to `prewedding-music.mp3` inside the photo gallery) | Live ticking `DD : HH : MM : SS` + Add-to-Calendar buttons visible |
| **2. Final 24 Hours** | `<= 1 day` left (`diff <= 86400000`) | `body.final-day` | Resting petals **stop & hide**; **Falling Flower/Petal Shower** (`.petal-layer`, `.flower-layer`) & **Fireworks** (`.firework-smoke-canvas`, `.firework-fx-canvas`) activate | Automatically switches to **`mangalashtaka.mp3`** (`MusicPlayer.setFinalDayMode(true)`) | Live countdown continues ticking down the final hours |
| **3. Celebration Arrived** | `0` seconds left (`diff <= 0`) or `forceCountdownEnded: true` | `body.final-day` + `body.countdown-over` | Flower shower & fireworks continue (auto-pausing only when entering `.reel-fullscreen`) | **`mangalashtaka.mp3`** continues | Timer locks at `00:00:00:00`, displays `"The auspicious celebration has arrived!"`, and **hides all Add-to-Calendar buttons** |

> **Previewing Phase 3 anytime:** Temporarily set `forceCountdownEnded: true` in `config.js` to test the final-day flower shower, fireworks, Mangalashtaka music, and hidden calendar buttons immediately.

---

## ✨ Detailed Breakdown of All Features & Enhancements

### 1. Scroll & Tap Interactive Resting Rose Petals (`#interactivePetals`)
- **Photo-Authentic Edge Framing**: 7 real rose petal sprites (`petal-1.png`–`petal-7.png`) sit along the outer corners and margins (including an overlapping bottom-left pair) with soft paper-resting drop-shadows.
- **Scroll-Interactive Physics**: Scrolling drives organic parallax drift (`travelY`, `swayX`) and velocity-based 3D flutter (`rotateX`/`rotateY`) before petals spring back to rest.
- **Tap / Hover Lift & Glints**: Tapping or hovering a petal lifts it off the card (`scale` + `.is-lifted` deeper shadow), spins it with spring-damper physics, and releases 4 gold shimmer motes (`.interactive-petal-glint`).
- **Auto-Stop on Final Day**: Automatically hides and halts its `requestAnimationFrame` loop when `body.final-day`, `body.countdown-over`, `body.curtain-locked`, or `body.reel-fullscreen` is active.

### 2. Pile-of-Cards Pre-Wedding Photo Gallery (`#prewedding-gallery`)
- **Stacked Photo Deck**: Displays up to **3 cards peeking behind** the active top card at alternating angles (`+5.5deg`, `-5.5deg`, `+3.2deg`), offsets, and scales (`PILE_SLOTS`) with `4px` warm ivory photo borders and layered shadows so guests immediately see there are multiple photos.
- **Live Stack Counter**: `#preweddingCounter` displays the current photo index (`1 / 7` → `7 / 7`).
- **Tap First Photo to Open Fullscreen**: Tapping the first photo (`curU < 0.98`) smoothly animates scroll to `u = 1` (`animateScrollTo(targetY, 720)`), expanding the dark `#1A070C` backdrop to fullscreen without any blue mobile tap highlight (`-webkit-tap-highlight-color: transparent`).
- **Silky Eased Transitions**: Uses cubic smoothstep (`smooth01`) for the top-card peel and behind-card stepping, softer scroll damping (`alpha = 1 - Math.exp(-10 * dt)`), and gentle auto-snap (`360–620ms`).
- **0.5-Second Photo-Change Pause**: `triggerPhotoHold()` pauses `wheel` and `touchmove` momentum for `500ms` (`PHOTO_HOLD_MS = 500`) whenever you land on a new photo so fast flicks don't skip multiple photos at once.

### 3. Hero Arch & Privacy-Safe Placeholders
- **Faceless Couple Illustration**: `couple-hero.png` floats inside `.hero-arch-inner` in front of the spinning mandala halo (`.hero-mandala-halo`).
- **SVG Photo Holders**: `placeholder-groom.svg`, `placeholder-bride.svg`, `placeholder-wedding-hands.svg`, and `placeholder-prewedding-1..7.svg` preserve exact card proportions and animations without exposing personal photos.
- **Anonymized Demo Data**: All names, family trees, dates, venues, and Google Maps links in `config.js` and `index.html` use fictional Pune demo details.

### 4. Dynamic Audio Controller (`MusicPlayer`)
- Plays `music.mp3` after opening the wax-seal curtain (or stays muted if opened silently).
- Crossfades into `prewedding-music.mp3` while scrolling inside `#prewedding-gallery`.
- Switches the main track to `mangalashtaka.mp3` when `<= 1 day` remains (`isFinalDay`).

### 5. Host Studio (`?customize=true`)
- Open `index.html?customize=true` to live-edit couple names, dates, ceremony timings, venues, map URLs, and thank-you notes, then click **Download config.js**.

---

## 🚀 How to Run Locally

Open `index.html` directly, or run a local server for smooth audio/image loading:

```bash
cd Mahesh-Gauravi-Wedding
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

---

## 🛠️ Manual Customization

### Replace Photos
1. **Hero Arch Image**: Replace `couple-hero.png` (transparent PNG recommended), or update `media.heroPhoto` in `config.js` and `#heroPhotoImg` in `index.html`.
2. **Groom & Bride Portraits**: Replace `placeholder-groom.svg` and `placeholder-bride.svg` in `index.html`.
3. **Pre-Wedding Photo Pile**: Add your `.jpg`/`.png` files and update `media.preWeddingPhotos` in `config.js`:
   ```js
   preWeddingPhotos: [
     { src: "photo-1.jpg", alt: "Pre-Wedding Photo 1" },
     { src: "photo-2.jpg", alt: "Pre-Wedding Photo 2" }
   ]
   ```
4. **Ceremony Cards**: Update `photo` / `photos` inside `ceremonies` in `config.js`.

### Replace Audio
Replace these files in the project root (or update their filenames in `config.js` under `media`):
- `music.mp3` → Main invitation music (`media.musicUrl`)
- `prewedding-music.mp3` → Pre-wedding gallery music (`media.preWeddingMusicUrl`)
- `mangalashtaka.mp3` → Final-day / `<= 1 day` left music (`media.finalDayMusicUrl`)

### Update Countdown Timer
In `config.js`, set ISO-8601 timestamps with `+05:30` (IST):
```js
mainEvent: {
  isoDateTime: "2027-02-14T12:15:00+05:30",
  endIsoDateTime: "2027-02-14T15:00:00+05:30",
  forceCountdownEnded: false
}
```

---

## 🤖 Ready-to-Use AI Prompts

Copy and paste these prompts into your AI coding assistant when customizing or fixing the project:

### Replace Photos
> "Replace the groom and bride portraits with `groom.png` and `bride.png`, update the hero arch image to `couple.png`, and update `media.preWeddingPhotos` in `config.js` with `pw-1.jpg` through `pw-6.jpg`. Keep the pile-of-cards layout."

### Replace Audio
> "Update the background music to `song-main.mp3`, the pre-wedding gallery song to `song-reel.mp3`, and the final-day song to `song-wedding.mp3` in `config.js` and `index.html`. Make sure the music pill label matches the new song titles."

### Replace Text, Names, Dates & Locations
> "Update `config.js` and `index.html` with our wedding details: Groom `[Full Name]`, Bride `[Full Name]`, Wedding Date `[Date & Time]`, Venue `[Hall Name & Address]`, Google Maps link `[URL]`, and these ceremony schedules: `[List]`. Also update the WhatsApp Open Graph preview tags."

### Adjust Timer & Theme Transition
> "Change the countdown target to `[YYYY-MM-DDTHH:MM:SS+05:30]` in `config.js`. Trigger `body.final-day` (flower shower, fireworks, Mangalashtaka song, and hiding resting rose petals) when `[X]` hours remain."

### Fix Bugs & Performance
> "Check `index.html`, `styles.css`, `script.js`, and `config.js` for any broken image/audio paths, console errors, mobile layout overflow, or scroll-jank in the pre-wedding reel. Fix any issues."

---

## 🐛 Common Fixes & Notes
- **Audio doesn't auto-play on load**: Browsers block audio until user interaction; tapping **निमंत्रण उघडा (Open Invitation)** on the curtain unlocks playback automatically.
- **Google Maps embed not loading**: Ensure `venue.googleMapsEmbedUrl` in `config.js` uses the `&output=embed` query format.
- **Deploying online**: Host the entire folder on Netlify, Vercel, GitHub Pages, or Firebase Hosting. Add a hosted `og:image` meta tag in `index.html` if you want a custom WhatsApp link thumbnail.
