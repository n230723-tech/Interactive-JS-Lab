JS UNIVERSE — JavaScript Learning and Campus Canteen

PROJECT FILES
- index.html: home page
- ExploreJS.html: interactive JavaScript learning examples
- Canteen.html: campus canteen ordering system
- style.css: shared styling and responsive layout
- script.js: JavaScript demos, cart logic, and animation setup
- animations/food.json: local Lottie food animation
- animations/success.json: local Lottie order-success animation

HOW TO RUN
1. Extract the ZIP file.
2. Open the JS-Universe-Project folder in VS Code.
3. Run index.html with VS Code Live Server (recommended), or open it in a modern browser.
4. Keep the animations folder beside the HTML, CSS, and JS files.

INTEGRATED LIBRARIES
- TypewriterJS: animates the main heading on the home, Explore JS, and canteen pages.
- AOS (Animate On Scroll): reveals marked sections and food cards as they enter the viewport.
- Lottie Web: plays the food animation on the canteen page and the success animation after a confirmed order.
- Particles.js: adds an interactive particle background to the home and Explore JS/canteen hero sections.
- Vanilla Tilt: adds a subtle 3D hover effect to canteen food cards.

CANTEEN FEATURES
Food menu, food search, add-to-cart, quantity editing, item removal, 10% discount, 5% GST after discount, checkout confirmation and customer-name prompt, custom order/cart events, and keyboard event demonstration.

NOTES
- Internet access is needed to load the JavaScript libraries from their CDN links.
- Lottie JSON files are included locally in the animations folder.
- The cart is a front-end demonstration; it does not send orders to a server or process payments.


THIRD PAGE (Canteen.html) LIBRARIES
- TypewriterJS: animated canteen hero heading.
- AOS: scroll reveal effects on the hero, food cards, event row and cart.
- Particles.js: animated particle network behind the hero content.
Only these three libraries are loaded on the Canteen page. Lottie Web and Vanilla Tilt
are not used on this page. Existing menu, search, cart, discount, GST and checkout
features are retained.
