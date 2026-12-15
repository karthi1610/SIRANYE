# Sira NYE 2027 on Shopify

The `shopify-theme/` folder is a custom Shopify theme with the same design as the GitHub Pages site. Each ticket is a Shopify product; "Proceed to book" sends the guest straight to Shopify checkout with the chosen tickets.

## Setup (about 20 minutes)

1. **Create the store** at shopify.com (free trial is fine to set up). Store currency: INR.
2. **Import the tickets.** Products > Import > upload `ticket-products.csv`. This creates Couple (₹3,999), Single Girls (₹1,599), Stag (₹3,599) and VIP with Rooms (₹8,999). Shipping is off and inventory is not tracked; set a quantity on each product if you want a seat cap.
3. **Upload the theme.** Online Store > Themes > Add theme > Upload zip > `sira-nye-shopify-theme.zip`, then Publish. The ticket cards link to the products by handle automatically (`couple-ticket`, `single-girls-ticket`, `stag-ticket`, `vip-with-rooms-ticket`). If a card says "Pick a product", choose it in Customize.
4. **GST.** Settings > Taxes and duties > India: collect 18% GST, with "prices include tax" turned off so checkout adds it on top (matches the "+ GST" shown on the site).
5. **Payments.** Settings > Payments > add Razorpay (or PayU / Cashfree) as the payment provider and complete their KYC.
6. **Checkout fields.** Settings > Checkout: require customer phone number and full name, and turn off the shipping address requirement (tickets are not shipped).
7. **Policies.** Settings > Policies > Refund policy: "No refunds."
8. **Ticket emails.** Shopify's order confirmation email acts as the booking confirmation (order number = booking ID). For QR e-tickets, add a ticketing app from the Shopify App Store.
9. **Domain.** Settings > Domains > connect `siraevents.in`. At Hostinger, point the A record to `23.227.38.65` and `www` CNAME to `shops.myshopify.com` (this replaces the GitHub Pages records, so the old site stops serving there).

## Editing

Everything on the home page (hero text, highlights, ticket descriptions, experience lists, "Know before you go") is editable in Online Store > Themes > Customize.
