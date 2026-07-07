# Abdullah Tahir — Portfolio

A responsive personal portfolio website built with **HTML, CSS, and JavaScript**.

## Live Preview
Open `index.html` in your browser.

## Features
- Responsive navbar with mobile menu
- Dark mode toggle (saved in `localStorage`)
- Typing effect in the hero section
- Section fade-in animations (IntersectionObserver)
- Active section highlighting in the navbar
- Smooth scrolling for anchor links
- Scroll-to-top button
- Contact form using **EmailJS**
- CV download link (`Abdullah-CV.pdf`)

## Project Structure
- `index.html` — Main page and layout
- `style.css` — Styling (including light/dark theme)
- `script.js` — Interactions (menu, theme, animations, email sending)
- `images/` — Profile images
- `Abdullah-CV.pdf` — CV for download

## Setup / Running
### Without a build step
1. Ensure all files are in the same folder structure as in this repo.
2. Open `index.html` in your browser.

### EmailJS (Contact Form)
The contact form sends messages using EmailJS from `script.js`:
- `emailjs.init("fvfaEfvz3kNl6P756")`
- `emailjs.sendForm("service_wxalcvc", "template_28l23u6", form)`

If you want to use your own EmailJS account/templates:
1. Replace the **public key**, **service ID**, and **template ID** in `script.js`.
2. Ensure the EmailJS template fields match the form input names:
   - `name`
   - `email`
   - `message`

## Customization
- Update the name/title/text in `index.html`.
- Update skills and project cards in `index.html`.
- Update colors/theme variables in `style.css` under `:root`.

## Credits
- FontAwesome (icons) via CDN
- Google Fonts (Poppins)
- EmailJS (contact form sending)

## License
Add your preferred license here (e.g., MIT).
