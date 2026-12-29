# Root Spaces website

Static website for Root Spaces (blinds, curtains, flooring, uPVC and pleated mesh, Noida and Delhi NCR). There is no build step: open `index.html` in a browser, or upload the folder to any static host.

| To change | Edit |
| --- | --- |
| Text on the pages | `index.html`, `catalogue.html` |
| Products | `js/products.js` (one product per line, fields explained at the top) |
| WhatsApp number and email used in messages | first lines of `js/site.js`; the visible ones are in the two HTML files |
| Colours and layout | `css/style.css` |

## Contact form

The form is delivered to rootspaces01@gmail.com by [Web3Forms](https://web3forms.com) (free plan). The access key is `FORM_KEY` in `js/site.js`; it is meant to be public.

After moving to a new domain, update the Website URL of the form in the Web3Forms dashboard and send a test enquiry. If `FORM_KEY` is emptied, the Send button opens the visitor's email app. The WhatsApp button opens a chat with the message filled in. The shortlist is kept in the visitor's own browser.

Vista product names and specifications were taken from vistafashions.com in December 2026. Product photos in `assets/photos` are Vista's, used as an authorised dealer.

## Photos and the drawn backup

Every product also has a picture drawn in code. It appears if a photo is missing or fails to load. To show drawings everywhere, set `USE_PHOTOS` to `false` in `js/site.js`. The version from before the photos is tagged `drawn-pictures` in git.
