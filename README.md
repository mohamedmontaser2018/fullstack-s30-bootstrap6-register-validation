# Session 30 – Practice: Bootstrap 6 + JavaScript Form Validation

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session30 practice on bootstrap 6 & js"* (`string_instant37`).

## What the session covered
1. **String-methods recap** in `main.js`: `length`, `indexOf(x, start)`, `lastIndexOf`, `search`, `includes`, `slice` (negative indexes), `substring`, `substr`, `toUpperCase/LowerCase`, `replace(/World/ig, …)`, `charAt`, `trim`.
2. **Bootstrap 6 (alpha)** – installing (`npm i bootstrap@6.0.0-alpha.1`) or the jsDelivr CDN; what changed: colours with `oklch`/`color-mix`, `fg-*` text colours, `theme-*` + `btn-solid` / `btn-outline` buttons, responsive columns written as `md:col-6`, larger spacing scale (`mt-12`, `mb-7`), `bg-subtle-*`/`bg-muted-*`.
3. A 3-page mini site: **index.html** (welcome + *Get Started*), **register.html** (Create Account form), **success.html**.
4. **Form validation** – `<form onsubmit="return validateValue()">`; the function reads every input with `document.getElementById(...).value` and writes the message into `#result` with `innerHTML`, returning `false` to block the submit:
   - all empty → *Enter Data*
   - name length not 5–15 → *Enter 5-15 character in Name*
   - `email.indexOf("@", 1) == -1` → *Enter Valid Email*
   - password shorter than 8 → *Weak Password*
   - password ≠ confirm → mismatch message.

## Run
Open `index.html` in a browser.
