# Requirements Analysis Questions: Hero Button Color

Intent: change the hero button color to red (`hero-cta` button, "Learn more", in `src/App.jsx`, styled in `src/index.css`).

Answer mode: Guide me.

## Q1. [Design] Which shade of red should the hero button use?

The current button uses the site's green accent (`#0e6b52`).

A. Bright red, like `#dc2626` (a standard call-to-action red)
B. Deep red, like `#b91c1c` (a darker, calmer red)
C. Crimson or maroon, like `#9b1c1c`
X. Other (please specify)

[Answer]: A

## Q2. [Design] What should the button look like on hover and keyboard focus?

Today the hover color is a hard-coded dark green (`#0b5844`), and the keyboard focus style sets the label color to the same green as the button background, so the label becomes hard to read.

A. Darker red on hover, and fix the keyboard focus style so the label stays readable (recommended)
B. Darker red on hover, and leave the focus style as it is
C. Keep the current green hover and focus styles
X. Other (please specify)

[Answer]: B

## Q3. [Product] Should only the hero button change color?

The same green accent is also used by the small label above the hero headline (`eyebrow`) and by the navigation link hover color.

A. Only the hero button changes (recommended)
B. The hero button and the eyebrow label change
C. The hero button, the eyebrow label, and the navigation hover color change
X. Other (please specify)

[Answer]: A
