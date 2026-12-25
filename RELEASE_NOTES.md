# Smart Scroll Buttons - Back to Top and Scroll to Bottom — Release notes

_Only customer-relevant changes are listed. Internal refactoring, tests and housekeeping are omitted._

## 2.3.0

### New
- Reading progress ring. A ring around the Back to Top button fills as the visitor scrolls down, so the button also shows how much of the page has been read. Switch it on under 1. Back to Top button and pick its color. It is off by default - after the update the button looks exactly as before - and it is shown on the shop only, not in the back office. The ring follows the shape of the button (circle or rounded square) and has no animation of its own

## 2.2.2

### New
- The configuration page links to the free MEG Venture Updates module, which installs updates for this module in one click. The line is hidden once that module is installed

## 2.2.1

### Fixed
- The back-office icons turned into empty boxes on PrestaShop 9. The 2 icons the module draws for itself came from FontAwesome 4, which the back office shipped up to PrestaShop 8. PrestaShop 9 replaced it with Material Symbols Outlined, and FontAwesome now reaches the page only through `themes/default/public/theme.css` — a leftover of the old theme rather than anything the new back office asks for
- PrestaShop 1.5 and 1.6 are the other way round — they carry FontAwesome and no Material icons at all — and this module still supports them, so the templates now pick the set the running core actually has instead of assuming one
