# About Me

**Kristian Simon** · Web Design 1

[View the live About Me site](https://rvcc-grid.github.io/fa26-about-me-DubTheGamer/)

![Simon Says logo](img/simon-says-logo.png)

## Description

About Me is my personal website for Web Design 1. It brings together my biography, hobbies, and interest in computer hardware. The gallery shows three setups I use for different purposes, and the embedded walkthrough introduces the Plex Server website I built for the midterm. This project gave me a place to practice the basics of web design while building a site around topics I actually care about.

I started with semantic HTML, including a header, main content, and footer. Moving the visual styles to an external stylesheet let me apply a consistent palette and use Bitcount Ink for headings and Google Sans for body text. When I added the hobbies list and photo gallery, I practiced writing useful alternative text and captions and prepared the photos at a consistent width.

I used Flexbox and Grid to adapt the layout to different screen sizes. The gallery starts as a single column, places captions beside photos on wider screens, and shows three photos across on large displays. The video uses a responsive 16:9 player. The contact form gave me practice with labels, required fields, and a third-party service that can deliver submissions without a custom server. It also has a matching thank-you page. The navbar links directly to Bio, Gallery, Blog, and Contact Me, with visible focus styling for keyboard navigation.

The Simon Says logo appears in the site header and in the browser tab. The footer links to this repository so visitors can find the source code.

The blog uses two photos from the gallery to demonstrate CSS image hover effects. The examples use a restrained zoom for devices that support hover and captions that can be opened with a mouse, keyboard, or touch.

## Color scheme

I chose **Midnight Technology** to give the hardware photos and video a dark backdrop. The three dark shades distinguish the page, header, and content panels. Bright blue marks borders and interactive states, while light text keeps the page readable. The primary text has at least 13.98:1 contrast across the three backgrounds.

![Midnight Technology palette with five labeled color swatches](img/colorstyles.png)

| Role | Hex | RGB |
| --- | --- | --- |
| Page background | `#0D1117` | `rgb(13, 17, 23)` |
| Header, footer, and navbar | `#161B22` | `rgb(22, 27, 34)` |
| Content panels | `#21262D` | `rgb(33, 38, 45)` |
| Borders and accents | `#58A6FF` | `rgb(88, 166, 255)` |
| Primary text | `#F0F6FC` | `rgb(240, 246, 252)` |

## Navigation

The navbar links to Bio, Gallery, Blog, and Contact Me. On smaller screens, a Menu button with a hamburger icon opens and closes the links. You can open it with the keyboard, close it with Escape, or select a link to close the menu and move to that section. At 48 rem and above, the links are always visible in a horizontal row beside the branding. If JavaScript is unavailable, the links stay visible.

## Citations

- Typography from Google Fonts. [Bitcount Ink](https://fonts.google.com/specimen/Bitcount+Ink) and [Google Sans](https://fonts.google.com/specimen/Google+Sans).
- Avatar artwork from [Avataaars](https://getavataaars.com/).
- Form submission service and setup documentation from [Web3Forms](https://docs.web3forms.com/).
- MDN, [Hover CSS media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover).
- web.dev, [How to create high-performance CSS animations](https://web.dev/articles/animations-guide).
- W3C Web Accessibility Initiative, [Understanding Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

## License

License choice pending for the final submission. Third-party assets retain their respective licenses.
