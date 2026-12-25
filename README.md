# Bioinformatics Outreach Nigeria (BON) — Website V1

A lightweight, responsive, single-page website redesign for Bioinformatics Outreach Nigeria.

## Project files

- `index.html` — page structure and organisation content
- `style.css` — visual system, layout and responsive styles
- `script.js` — mobile navigation and event-detail interactions
- `assets/illustrations/bon-genomics-hero.png` — custom scientific hero illustration

The project uses HTML5, CSS3 and vanilla JavaScript. There is no database, authentication, CMS or backend in this V1.

## Run locally

Open `index.html` in a browser. For a local development server, use the editor's Live Server extension or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Render

1. Create or open the GitHub repository for the BON website.
2. Upload the project files and the `assets` folder, preserving the folder structure.
3. In Render, create a **Static Site** and connect the repository.
4. Set the build command to blank (no build step is required).
5. Set the publish directory to `.`.
6. Deploy and test the generated Render URL on mobile, tablet and desktop.

## Updating the website

### Content
Edit the relevant section in `index.html`. Keep organisational claims, programme details and partner information aligned with content approved by BON.

### Events
In `script.js`, add confirmed event objects to the `bonEvents` array. Each event can include:
- `title`
- `date`
- `location`
- `description`
- `url` (optional registration or information page)

The event details open in an accessible dialog. Do not add unconfirmed event dates, venues or registration links.

### Branding and illustrations
Replace the hero image at `assets/illustrations/bon-genomics-hero.png` if BON approves a different illustration. Keep the same filename or update the image path in `style.css`.

### Contact and social links
The live reference website lists an email address, but this V1 keeps contact and social details pending confirmation before publication. Add only contact details and official social URLs confirmed by BON.

## Before public launch

- Confirm the final BON logo and brand colours.
- Confirm the organisation's preferred contact email and official social links.
- Verify collaborator names and external links.
- Confirm current programme descriptions and any new highlights.
- Add only approved upcoming event information.
- Test all links, keyboard navigation, contrast, image loading and responsive layouts.
- Confirm whether the resource licence statement applies to each linked resource.
- Obtain BON approval for the final content and visual identity.

## Content basis

The first content pass is based on the existing BON public website. New event details, membership workflows and unverified organisational claims have intentionally not been invented.
