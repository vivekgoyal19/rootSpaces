# Root Spaces website

Static website for Root Spaces (blinds, curtains, flooring, uPVC and pleated mesh, Noida and Delhi NCR). There is no build step: open `index.html` in a browser, or upload the folder to any static host.

| To change | Edit |
| --- | --- |
| Text on the pages | `index.html`, `catalogue.html` |
| Products | `js/products.js` (one product per line, fields explained at the top) |
| WhatsApp number and email used in messages | first lines of `js/site.js`; the visible ones are in the two HTML files |
| Colours and layout | `css/style.css` |

## Contact form

The form is delivered to the company inbox by [Web3Forms](https://web3forms.com) (free plan). To switch it on:

1. Enter rootspaces01@gmail.com at web3forms.com. An access key arrives in that inbox.
2. Paste it into `FORM_KEY` at the top of `js/site.js` and publish.
3. Send a test enquiry from the live site and check the inbox, including spam.

Until then the Send button opens the visitor's email app. The WhatsApp button opens a chat with the message filled in. The shortlist is kept in the visitor's own browser.

Vista product names and specifications were taken from vistafashions.com in December 2026. Product photos in `assets/photos` are Vista's, used as an authorised dealer.

## Photos and the drawn backup

Every product also has a picture drawn in code. It appears if a photo is missing or fails to load. To show drawings everywhere, set `USE_PHOTOS` to `false` in `js/site.js`. The version from before the photos is tagged `drawn-pictures` in git.
