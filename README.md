# My portfolio

A one-page portfolio site: plain HTML, CSS and JavaScript, no build step. It's hosted for free on GitHub Pages.

## Files

| File | What it is |
|---|---|
| `content.js` | **The only file you need to edit.** Your name, contact details, services and projects. |
| `index.html` | Page layout. Edit only the 3 lines at the top (title and description) so link previews show your name. |
| `style.css` | Colors and design. Change `--accent` (and `--accent-rgb`, the same color as numbers) at the top to swap the lime highlight for another color. |
| `script.js` | Builds the page from `content.js`. No need to touch it. |
| `favicon.svg` | The little icon in the browser tab. |
| `images/` | Your photo and project screenshots (`images/inventory/` holds the Inventory system's screens, `images/block-screening/` the Block Screening app's, in `web/` and `mobile/`). |

## Publish it for free on GitHub Pages

Your site will live at **`https://YOUR-USERNAME.github.io`**.

1. **Create a free GitHub account** at <https://github.com/signup> if you don't have one. Your username becomes part of the web address, so pick a professional one.
2. **Create the repository.** Click **+** (top right) → **New repository**.
   - Repository name: exactly `YOUR-USERNAME.github.io` (for example `juandelacruz.github.io`)
   - Visibility: **Public** (Pages is free for public repositories; private ones need a paid plan)
   - Click **Create repository**.
3. **Upload the files.** On the new repository page, click **uploading an existing file**, then drag in everything from this folder: `index.html`, `style.css`, `script.js`, `content.js`, `favicon.svg`, `README.md` (and your `images` folder if you have one). Click **Commit changes**.
4. **Turn on Pages** (usually already on for `username.github.io` repositories): **Settings** → **Pages** → under *Build and deployment*, Source **Deploy from a branch**, Branch **main** and folder **/ (root)** → **Save**.
5. Wait 1–2 minutes, then open `https://YOUR-USERNAME.github.io`. The **Actions** tab shows progress if it isn't live yet.

## Updating the site later

1. Open `content.js` in your repository on github.com and click the ✏️ pencil icon.
2. Make your changes, then click **Commit changes**.
3. The live site updates within a minute or two (refresh with Ctrl+F5 if you still see the old version).

## Adding a project

Copy one of the `{ ... },` blocks in the `projects` list in `content.js`, paste it below, and change the text. Use `results` for measurable outcomes (time saved, errors reduced) and `highlights` for standout features. Filter buttons appear by themselves once you have four or more projects.

To show a screenshot, upload it to the `images` folder and set `image: "images/your-file.png"` on the project. It appears on the card in a little browser-window frame, so it is never cropped. Wide screenshots (about 1600×1000) look best. Without an image, the card shows a colored cover with the project's initials.

To show several screenshots, add a `gallery` list to the project (see the Inventory project in `content.js`):

```js
gallery: [
  { src: "images/my-app/01-login.webp", caption: "Sign-in page" },
  { src: "images/my-app/02-dashboard.webp", caption: "Dashboard" },
],
```

The popup then opens with a swipeable gallery and thumbnails, and tapping a screenshot shows it full screen. For phone screenshots, add a second list called `mobileGallery` written the same way (see the Block Screening project): the popup then shows a **Web / Mobile** switch above the screenshots. Screens filled with sample data look much better than empty ones. Keep each file small (WebP or JPG under ~200 KB) so the site stays fast.

The project screenshots carry a faint "© Raiman Sesbreno" watermark, built into the picture files. New screenshots you add won't have it until they're watermarked the same way. The clean, unmarked copies are kept on your computer in the `originals` folder next to this one; don't upload that folder.

## Contact form

The Contact section has a form that sends each client's message to your business email. It stays hidden until you set `contactFormUrl` in `content.js`, and until then visitors see the "Send an email" and "Copy email" buttons. How to get that link (once, about 5 minutes, free): `contact-form/SETUP.md`, in the folder next to this one. Don't upload that folder.

Beside the form, one card holds your email (with a Copy button) and the logos of the places clients can find you: GitHub, LinkedIn, Facebook, WhatsApp, Viber and WeChat. Fill them in under `social` in `content.js`; a logo only shows once its line has something in it. GitHub, LinkedIn and Facebook take your profile link and also appear as links in the footer. WhatsApp takes your number with the country code and opens a chat with you. Viber takes your number with the country code and WeChat your WeChat ID: their logos open a small card with the number or ID and a Copy button (and "Open Viber" for Viber). To show your QR code in that card too, upload a picture of it to `images/` and set `viberQr` or `wechatQr`.

## Personal touches

- **Italic accent words:** in `headline` and `contactHeadline`, put `*stars*` around a word to make it italic and lime, e.g. `"I build *thoughtful* web apps"`.
- **Your photo:** upload a portrait photo to `images/` and set `photo: "images/me.jpg"`. It appears in the framed card in the About section. Without a photo, the card shows your initials. A small copy of your photo, `avatar: "images/avatar.jpg"`, sits beside your name in the top bar and the opening, in a thin lime frame; leave `avatar` empty to show your initials there instead.
- **Hero screenshots:** the 3D scene under the headline shows three screens set in `heroShots` in `content.js`: `main` (the big window in front), `back` (the window behind it) and `phone` (a tall phone screenshot). The two floating cards on top come from `heroNotes`: each has an `icon`, a `title` and a short `text`.
- **Opening animation:** the first time someone opens the site in a visit, it plays a four-second pitch: it asks the visitor "Still running your business on…", rolls through answers like "spreadsheets?", "paperwork?" and "copy & paste?" and crosses each one out with a lime line, then answers with your promise ("Let's *automate* it.") with your `name` signed underneath, and a lime wipe sweeps up onto the page. Change the question, the answers (up to four, kept short) and the promise in `intro` in `content.js`; the timing adjusts to how many answers there are. It plays once per visit (not on every reload), a click, tap, key press or scroll skips it, and it never plays for people whose device asks for less motion.
- **The round seal by "Past projects":** the lime seal reads "Proof, not promises ✦ See the work" and takes visitors down to your projects. Change its words in `workBadge` in `content.js`. It stamps down with a shockwave when visitors reach it and ripples now and then to catch the eye. Its ring turns faster while they scroll, it leans toward a mouse pointer, and pointing at it turns it dark with lime words. For people whose device asks for less motion it simply stays still.
- **Project spotlight:** right after the project cards, the Inventory system, the Block Screening app and then the HRIS each get a product-launch style tour. The project's name sits over a big window of the app that stands up and fills the screen as visitors scroll, while its screens change and a few facts float in. Then come highlight tiles, one big glowing word over a ruler, the main screen (the dashboard, the admin console) with labelled points lighting up one by one, and a strip of its screens to flip through or swipe. The opening and the main-screen tour hold still on screen while scrolling plays them. Change all of it in `spotlight` in `content.js`, one `{ … }` block per tour: which project, the tagline, the screens, the tiles, the big word, the points on the main screen (where each sits, in % across and down the picture) and the strip. A tile shows the top left corner of its screenshot, or the part around `focus`; `phone: true` stands a phone screenshot in a phone. Delete a block to take that tour off the page. On phones the main screen zooms in like a camera on each point as it lights up, with focus corners around it, so its buttons and numbers can be read. For people whose device asks for less motion, it is all simply laid out, every label showing.
- **Colors:** the palette is at the top of `style.css`: a near-black background, white text, grey for quieter text, and one lime accent.

## Optional: your own domain

If you later buy a domain (like `yourname.com`, about $10–15/year), add it under **Settings → Pages → Custom domain**. GitHub hosting stays free.
