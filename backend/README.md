# Backend — Govindu Brothers Enterprises

PHP + MySQL backend for the contact enquiry form, the admin enquiry viewer,
and a read-only product catalogue API. Designed for Hostinger shared hosting.

## Files
| File | Purpose |
|------|---------|
| `config.sample.php` | Configuration template — **copy to `config.local.php`** |
| `create_database_table.sql` | Database schema + migration notes |
| `contact_form_handler.php` | Receives enquiries from the website form |
| `view_enquiries.php` | Password-protected admin panel to read/manage enquiries |
| `products_api.php` | Read-only JSON API for the product catalogue |
| `data/products.json` | Catalogue data consumed by `products_api.php` |

## Setup (one-time)

1. **Create the database.** In Hostinger hPanel → Databases, create a MySQL
   database and user. Then run `create_database_table.sql` in phpMyAdmin.

2. **Create the config file.**
   ```sh
   cp config.sample.php config.local.php
   ```
   Edit `config.local.php` with your database name/user/password.
   `config.local.php` is git-ignored — secrets never enter the repo.

3. **Set the admin password.** Generate a hash and paste it into
   `config.local.php` as `admin_pass_hash`:
   ```sh
   php -r "echo password_hash('YOUR_STRONG_PASSWORD', PASSWORD_DEFAULT);"
   ```

4. **Deploy.** Upload the website build (`dist/`) to `public_html/` and the
   four PHP files + `data/` to the same web root so the paths
   `/contact_form_handler.php`, `/view_enquiries.php`, `/products_api.php`
   resolve. (`config.local.php` goes up beside them but stays unreadable
   over HTTP — PHP files only return rendered output.)

## Endpoints

- `POST /contact_form_handler.php` — JSON `{name,email,country,phone,subject,message}`.
  Returns `{success:true}` or `{error:"..."}`. Spam-filtered + rate-limited.
- `GET  /view_enquiries.php` — admin panel (HTTP Basic auth).
- `GET  /products_api.php` — full catalogue.
  - `?category=spices` — one category.
  - `?id=alphonso-mango` — one product.

## Security notes
- Credentials live only in `config.local.php` (git-ignored).
- The contact form uses a honeypot + submit-time trap + per-IP hourly rate limit.
- The admin panel requires HTTP Basic auth and is marked `noindex`.
- All enquiry output is HTML-escaped; all SQL uses prepared statements.
