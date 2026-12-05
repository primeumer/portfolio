# Muhammad Umer Asif – Portfolio Website

A one-page personal portfolio built with plain HTML, CSS and JavaScript. No frameworks and no build step.

## Features

- Animated particle background and a typing effect for my roles in the hero section
- Fixed menu that turns solid when you scroll
- About section with photo, personal info and animated skill bars
- Portfolio grid with All / Web Design / Applications / Development filter
- Services, Experience & Education, and a "Latest News" card for the AthleteIQ project
- Contact details and a message form that opens the visitor's email app
- Responsive on phone, tablet and desktop, with automatic light and dark mode

## Files

```
portfolio/
├── index.html      page structure and all the text (sections are marked with comments)
├── style.css       colours, layout and responsive rules (grouped by section)
├── script.js       particles, typing effect, filter, skill bars, contact form (commented in 6 sections)
├── images/
│   └── photo.jpg   my photo
└── README.md
```

## How to run

1. Keep all files in the same folder, exactly as shown above.
2. Double-click `index.html` to open it in your browser.

Google Fonts are loaded from the internet, so connect to the internet the first time. Without it the page still works with fallback fonts.

## How to edit

| What to change | Where |
| --- | --- |
| Name, email, phone, address | `index.html` (search for `Umer Asif`, `umer.alwl989`, `0302`) |
| Colours | top of `style.css`, in the `:root { ... }` block (`--accent`, `--glow`, `--hero`, `--bg`) |
| Typing roles in the hero | `script.js`, the `roles` list in section 5 |
| Skill percentages | `index.html`, the `data-w="90"` value and the `90%` text on each skill bar |
| Portfolio projects | `index.html`, the `<article class="tile ...">` blocks in the Portfolio section |
| AthleteIQ card | `index.html`, the `<article class="post wide">` block in the Latest News section |
| Photo | replace `images/photo.jpg` with another image (keep the same name) |
| Particle count and speed | `script.js`, the constants `MAX_PARTICLES`, `LINK_DISTANCE` and `MOUSE_RADIUS` in section 6 |

Tip: the skill percentages are my own estimates. Change them to match your real level.

## Put it online (free)

- **Netlify:** open app.netlify.com/drop and drag the whole folder onto the page.
- **Vercel:** import the folder or a GitHub repository, no settings needed.
- **GitHub Pages:** push the files to a repository, then Settings → Pages → choose the main branch.

## Notes

- The contact form does not store messages. The "Send Message" button opens the visitor's email app with the message ready to send.
- The portfolio tile pictures are drawings made with SVG inside `index.html`. To use real screenshots, add images to the `images/` folder and replace each `<svg>...</svg>` with `<img src="images/your-shot.jpg" alt="Project name">`.

## Credits

Built by Muhammad Umer Asif. The layout is inspired by a one-page portfolio template; all code and text here are written for this site.
