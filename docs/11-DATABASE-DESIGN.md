# 11. Database Design

## Core tables

- `users`: account and profile records
- `categories`: product taxonomy
- `products`: catalog, price, inventory, and metadata
- `orders`: purchase and fulfillment status
- `order_items`: product quantities and purchase prices
- `reviews`: customer ratings and comments
- `cart_items`: active shopping cart entries

Foreign keys enforce relationships; indexes cover user IDs, product categories,
order dates, and product names.
