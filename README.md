# SIDIQP13 — Metal Artwork Portfolio Website

Static portfolio website for dark illustration and visual design for extreme music. It includes the main landing page and individual project case-study pages.

## Open the website

1. Extract the ZIP file.
2. Open `index.html` in a browser.
3. Select any artwork under **Selected Work** to open its dedicated project page.
4. Use the **Back to Selected Work** link on a project page to return to the portfolio.

The website uses plain HTML, CSS and JavaScript. No Node.js, framework, database or build process is required. Google Fonts are loaded online; system font fallbacks are included when an internet connection is unavailable.

## What's included

- Responsive homepage with fixed desktop sidebar and mobile navigation.
- Improved typography using Inter for readable body text, Barlow Condensed for display headlines and IBM Plex Mono for small labels.
- Portfolio category filters.
- Clickable portfolio cards that open a separate case-study page.
- Six sample project case studies, selected through the `?id=` URL parameter.
- Project overview, creative direction, concept description, project breakdown and example deliverables.
- Presentation mockups for vinyl sleeves, CD booklet spreads, T-shirts, posters, social media assets and visualizer screens.
- Contact inquiry form that creates a pre-filled email draft.

## Important: customize before publishing

### 1. Replace the sample artwork

The current `art-01.svg` through `art-08.svg` images are design placeholders. They are not presented as commissioned client work. Replace them with your own approved artwork before publishing.

The homepage artwork is referenced in `index.html`. Project artwork and mockup images are mapped in `assets/js/project.js`. If you rename an image or change its extension, update both references.

### 2. Edit the project case studies

Open `assets/js/project.js`. The `PROJECTS` object contains the content for each project:

- `title`, `category`, `type`, `genre`, `focus`
- `intro`, `lead`, `description`
- `approach`, `application`
- `breakdown` and `deliverables`
- `mocks` to choose which mockup scenes appear

The six available project IDs are:

| Project | URL ID |
|---|---|
| The Last Offensive | `the-last-offensive` |
| Below the Skin | `below-the-skin` |
| Rituals of Decay | `rituals-of-decay` |
| Nocturnal Mass | `nocturnal-mass` |
| Carrion Bloom | `carrion-bloom` |
| Static / Collapse | `static-collapse` |

Example: `project.html?id=the-last-offensive`

The mockup scenes are presentation examples made with HTML and CSS using the selected project artwork. They help show how the artwork may look across formats; they are not evidence that those products were manufactured or approved by a client. Replace them with accurate production images when available.

### 3. Set the contact email

Open `assets/js/main.js` and replace:

```js
CONTACT_EMAIL: "YOUR_EMAIL@example.com",
```

with the email address that should receive inquiries. The contact form opens the visitor's email application with the project brief pre-filled. It does not send email automatically and is not connected to a database.

### 4. Update personal links and details

Edit the Instagram URL and any profile details in `index.html` and `assets/js/main.js`. Make sure project names, descriptions, credits and deliverables reflect the actual work before presenting them to clients.

## Folder structure

```text
sidiqp13-metal-art-website/
├── index.html
├── project.html
├── README.md
└── assets/
    ├── css/
    │   ├── style.css
    │   └── project.css
    ├── js/
    │   ├── main.js
    │   └── project.js
    └── images/
        ├── logo-mark.svg
        ├── sidebar-texture.svg
        └── art-01.svg ... art-08.svg
```

## Publish online

After replacing the sample content and artwork, upload the contents of this folder to a static hosting provider such as Netlify, GitHub Pages or your own web hosting. Keep `index.html` and `project.html` in the root folder and preserve the `assets` directory structure.
