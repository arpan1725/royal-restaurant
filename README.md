# Royal Restaurant — Next.js + WordPress-ready frontend

A premium responsive restaurant website built with Next.js App Router. It includes Home, About, Menu, Gallery, Reservation and Contact pages, mobile navigation, WhatsApp contact, and validated enquiry forms.

## Run locally

1. Install Node.js 18.17 or newer.
2. Extract this project and open its folder in VS Code.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```
4. Visit http://localhost:3000.

## WordPress connection

- Install WordPress on your hosting account (or local WordPress environment).
- In `.env.local`, set `NEXT_PUBLIC_WP_API_URL=https://YOUR-WORDPRESS-DOMAIN/wp-json/wp/v2`.
- The Menu page checks the WordPress REST API and shows connection status. The included menu is demo content and remains as a fallback. For a production menu, create a WordPress custom post type such as `menu_item` with fields for price, description, category and image, then wire those fields into `app/menu/page.tsx`.
- WordPress posts are not automatically rendered as dishes by this starter. The API connection is a foundation, not a complete restaurant CMS integration.

## WhatsApp and contact forms

- Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the restaurant's real number, digits only, with country code (India: 91...).
- Reservation form validates the fields and opens WhatsApp with a prefilled reservation request. It does **not** claim the table is booked; staff must confirm availability.
- Contact form opens the visitor's email app with a prefilled email. Replace `hello@royalrestaurant.in` in `components/Forms.tsx` and `components/Footer.tsx` with the real address.
- Replace sample phone, address, map location, opening hours and social URLs before publishing.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Add `NEXT_PUBLIC_WP_API_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel Project Settings → Environment Variables.
4. Deploy. Vercel detects Next.js automatically.

## Images and content

Images use remote Unsplash URLs for the visual demo. Replace them with licensed restaurant photos before a real business launch. Prices, menu items, address, testimonials and chef details are illustrative placeholders.
