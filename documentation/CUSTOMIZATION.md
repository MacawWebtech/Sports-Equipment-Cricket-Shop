# STRYKE Sports — Documentation

## Installation
Extract the project and open `index.html`. For local testing, use a static server (for example, VS Code Live Server) so relative assets resolve consistently.

## Page structure
The project uses standalone HTML documents in the root folder. `assets/css/style.css` holds the global design system and responsive layouts. `assets/js/main.js` injects the shared header/footer and powers the demo storefront interactions.

## Colors and typography
The three brand colors are CSS variables: `--blue`, `--white` and `--black`. Supporting surface shades are derived neutrals for readability and dark mode. Heading typography is Barlow Condensed; body typography is DM Sans. The paragraph base is 16px.

## Layout
The `.container` class applies a 30px left and right gutter while sections span the full available width. Responsive rules are provided for 1100px, 760px and 480px. Verify intermediate widths when adapting content.

## Product content
Update the `products` array near the top of `assets/js/main.js`. Each item uses `id`, `name`, `brand`, `category`, `sport`, `price`, `old`, `rating`, `tag`, `image` and `desc`. `pages/product-details.html?id=1` loads the matching item.

## Theme and RTL
Theme and RTL preferences are saved in localStorage. The theme defaults to the browser's system preference when no saved choice exists. The RTL toggle changes document direction and includes mirrored layout rules; review any new components you add.

## Forms and integrations
The forms currently validate in the browser and display a demo confirmation. Add a real endpoint and server-side validation before collecting customer data. The checkout does not process payments.

## Credits
Bootstrap CSS, Lucide icons, Google Fonts and Unsplash image placeholders are loaded from their respective CDNs. Confirm licensing and replace stock imagery with properly licensed assets for commercial distribution.

## Changelog
- v1.0.0 — Initial multi-page Athletic UI storefront build.

## Support
Add your marketplace support email, documentation URL and support policy before distribution.


## Wishlist and order tracking
Wishlist items are saved in the browser via localStorage and displayed on `pages/wishlist.html`. `pages/track-order.html` is a demo lookup form; connect it to your ecommerce platform or fulfilment API before launch.
