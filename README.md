# STRYKE Sports — Multipage HTML Storefront

A responsive, multi-page sports equipment storefront concept for cricket, football, badminton and fitness. Built as a static HTML/CSS/JavaScript template with no backend requirement for preview.

## Quick start
1. Extract the project ZIP.
2. Open `index.html` in a browser, or serve the folder with a local static server (recommended for best browser behaviour).
3. Use the main navigation to explore the store pages.

## Pages included
- `index.html` — Home 1 (project root), general sports storefront
- `pages/home-2.html` — Home 2, cricket-focused landing page
- `pages/about.html`, `pages/shop.html`, `pages/product-details.html`, `pages/brands.html`, `pages/team-orders.html`, `pages/contact.html`
- `pages/cart.html`, `pages/wishlist.html`, `pages/track-order.html`, `pages/checkout.html`, `pages/login.html`, `pages/register.html`
- `pages/blog.html`, `pages/blog-details.html`, `pages/pricing.html`, `pages/404.html`, `pages/coming-soon.html`

**Admin dashboard: intentionally not included**, following the project-specific Dashboard: No requirement.

## Design system
- Palette: Electric Blue `#1769FF`, White `#FFFFFF`, Black `#000000`
- Fonts: Barlow Condensed (headings), DM Sans (body)
- Paragraphs: 16px base size
- Page gutters: 30px left/right
- UI style: Athletic UI; full-width sections; responsive breakpoints for mobile, tablet and desktop
- Includes light/dark mode and an RTL toggle in the header.

## Interactions
- Product catalogue filtering, search and sorting
- Product details selected through `pages/product-details.html?id=1` (IDs 1–12)
- Wishlist saved in browser localStorage
- Add-to-cart and cart count saved in localStorage
- Demo checkout validation; no payment is collected
- Contact, team enquiry, newsletter and account forms provide front-end feedback only

## Customization
- Edit products and image URLs in `assets/js/main.js` (`products` array).
- Edit global colours, typography and spacing in `assets/css/style.css` under `:root`.
- Shared header and footer markup are generated in `assets/js/main.js`.
- Replace sample store details, prices, policy copy, map location, product images, canonical URLs and JSON-LD before production.

## Integrations to connect before launch
- Forms: Formspree, Netlify Forms or a custom API endpoint
- Newsletter: Mailchimp or ConvertKit
- Payments: Razorpay, Stripe or PayPal
- Authentication: Firebase, Auth0 or a custom backend
- Maps: replace the demo map embed with the actual store location/API configuration
- Inventory/orders: connect a product and order backend

## Third-party resources
- Bootstrap 5.3.3 CSS CDN (layout utility baseline)
- Lucide icons CDN
- Google Fonts: Barlow Condensed and DM Sans
- Unsplash-hosted image URLs used as visual placeholders; confirm individual image licenses and replace with licensed product photography before commercial distribution.

## Notes
This is a static front-end template. Checkout, account actions and forms are demonstrators, not production payment/authentication systems. Product pricing and shipping policy copy are sample content. The target PageSpeed score and Core Web Vitals need to be measured after final image hosting, minification and deployment.
