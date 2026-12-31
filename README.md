# Benaka B M: portfolio

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or upload the folder to any static host.

## Update links and content

Everything you will want to change is in **`assets/js/config.js`**.

| To change | Edit |
|---|---|
| Project GitHub / live demo URLs | `projects[].github`, `projects[].demo` |
| Project tech stack | `projects[].stack` |
| Email, LinkedIn, GitHub, form | `links` |
| Skills | `skills` |
| Research and interests | `research` |
| Currently exploring | `exploring` |

- An empty `github` shows "Repository link coming soon". An empty `demo` shows nothing.
- A project card becomes clickable as soon as one of its URLs is valid (`https://...`).
- Resume: delete the old file in the `resume` folder and add the new one (PDF or Word). Any file name works, and nothing else on the page changes.
  - Works by itself on GitHub Pages (`*.github.io`, public repository) and with VS Code Live Server.
  - On another host or a custom domain, set `githubRepo` in `config.js` to `'owner/repository'` once.
  - If you open `index.html` by double-clicking it, the browser cannot look inside folders, so the backup name in `links.resume` is used.
- Experience, education and page text are in `index.html`.

## Project structure

```
Benakas_Portfolio/
├── index.html                 Page structure and text (about, experience, education, contact)
├── resume/                    Put your resume here, with any file name
├── favicon.svg                Browser tab icon
├── README.md                  This file
├── style-guide.md             Colours, type and recurring elements
└── assets/
    ├── css/
    │   └── style.css          All styles, with colours, type and spacing at the top
    ├── js/
    │   ├── config.js          EDIT THIS: links, projects, skills, research topics
    │   ├── components.js      Turns config.js into cards, tiles and drawings
    │   ├── script.js          Menu, scrolling, contact form
    │   ├── scene.js           Hero animation (point cloud)
    │   └── icons.js           Icon shapes
    ├── images/
    │   ├── profile.webp       Your photo
    │   └── og-image.png       Preview shown when the link is shared
    └── fonts/                 Anybody and Schibsted Grotesk, with licences
```

## Before going live

In `index.html`, change `og:image` to a full URL and add `og:url` and a canonical link once you have a domain.
