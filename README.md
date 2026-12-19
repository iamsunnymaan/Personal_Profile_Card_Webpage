# AveFold | Personal Profile Card

A responsive personal profile card webpage created for the AveFold Software Engineer practical assignment. The project presents Sunny Maan's professional profile and demonstrates responsive UI design, theme switching, interactive card behavior, QR verification, and client-side PDF generation.

## Live project

GitHub repository: [Personal Profile Card Webpage](https://github.com/iamsunnymaan/Personal_Profile_Card_Webpage)

## Features

- Responsive layout for mobile, tablet, laptop, and desktop screens.
- Personal profile information:
  - Name: Sunny Maan
  - Role: Frontend Developer
  - Skills: HTML, CSS, and JavaScript
- Light/Dark mode pill toggle with a saved preference using `localStorage`.
- Employee profile modal opened from the **My Profile** control.
- Flip card interaction showing front and back employee-card views.
- QR code generated in the browser for employee verification.
- LinkedIn and GitHub profile links.
- Client-side two-page PDF ID-card download with no external PDF library.
- Keyboard and accessibility support for modal controls, labels, and buttons.
- No build tools or package installation required.

## Screenshots

### Landing page - Day mode

![Landing page in day mode](./assets/screenshots/Entry_Page_WebPage_DayMode.png)

### Landing page - Night mode

![Landing page in night mode](./assets/screenshots/Entry_Page_WebPage_NightMode.png)

### Profile card - Front

![Profile card front](./assets/screenshots/Profile_Card_Front_Page.png)

### Profile card - Back

![Profile card back](./assets/screenshots/Profile_Card_Back_Page.png)

### PDF download

![PDF download interaction](./assets/screenshots/Profile_Card_Pdf_Download.png)

### Codex development screenshots

![Codex development terminal](./assets/screenshots/Visual_studio_with_Codex_terminal_01.png)

![Codex development terminal](./assets/screenshots/Visual_studio_with_Codex_terminal_02.png)

## Project structure

```text
Interview_Project/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── avefold-wordmark.png
    ├── logo-data.js
    ├── qr.js
    └── screenshots/
        ├── Entry_Page_WebPage_DayMode.png
        ├── Entry_Page_WebPage_NightMode.png
        ├── Profile_Card_Back_Page.png
        ├── Profile_Card_Front_Page.png
        ├── Profile_Card_Pdf_Download.png
        ├── Visual_studio_with_Codex_terminal_01.png
        └── Visual_studio_with_Codex_terminal_02.png
```

## How to run

1. Clone or download the repository.
2. Open `index.html` directly in a modern web browser.
3. Select **My Profile** to open the employee card.
4. Use the Day/Dark pill to change the theme.
5. Use the flip button to view employee verification details.
6. Use the download button to generate the two-page PDF ID card.

No server, framework, package manager, or build step is required.

## Testing completed

- Confirmed the page loads from `index.html`.
- Verified the light/dark mode toggle and saved theme preference.
- Verified the profile modal opens and closes.
- Verified the three skills and employee details are displayed.
- Verified QR-code markup is generated for the employee card.
- Verified the flip-card and PDF-download controls are wired to their handlers.
- Added responsive rules for mobile, tablet, laptop, and desktop layouts.
- Ran `git diff --check` with no formatting errors.

## Technologies

- HTML5
- CSS3 with responsive media queries
- Vanilla JavaScript
- SVG icons
- Canvas and Blob APIs for PDF generation

## Author

Sunny Maan

- LinkedIn: [iamsunnymaan](https://www.linkedin.com/in/iamsunnymaan/)
- GitHub: [iamsunnymaan](https://github.com/iamsunnymaan/)
