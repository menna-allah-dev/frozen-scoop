# Frozen Scoop

A single-page site for a fictional ice cream shop: a full-bleed hero, a flavours grid, and a contact form. Built with plain HTML, CSS and JavaScript, no framework and no build step.

**Live demo:** https://menna-allah-dev.github.io/frozen-scoop/

![Frozen Scoop home page](docs/preview.jpg)

## What it does

- Fixed rounded navigation that highlights the section you are reading
- Smooth in-page scrolling with the section headings kept clear of the navbar
- Six flavour cards with prices and an add-to-cart counter
- Search across the flavours, a favourites toggle, and a cart counter
- Contact form that opens the visitor's own email app with the message pre-filled
- Responsive layout: three cards per row on desktop, two on tablet, one on phone

## Built with

- HTML5 with semantic landmarks, a single `h1`, labelled form fields and alt text on every image
- CSS grid for the flavours and the contact split, flexbox for the navigation
- Vanilla JavaScript: no libraries
- Images exported at the size they are displayed, with lazy loading below the fold

## Structure

```
index.html    markup
index.css     all styles, including the responsive breakpoints
script.js     navigation, cart counter, search, contact form
imgs/         logo, hero image, six flavour images, favicon
```

## Running it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Notes

The contact form is a static-site demo: it opens your email client rather than sending from the page. The cart counter is client-side only.

## Author

Menna Allah Muhammad Abd Alhamed
[LinkedIn](https://www.linkedin.com/in/menna-allah-muhammad-8899602a5) · [Portfolio](https://menna-allah-dev.github.io)
