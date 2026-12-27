/* =========================================
   FROZEN SCOOP JAVASCRIPT
========================================= */


/* Respect the visitor's motion preference */
const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const scrollMode = reduceMotion ? "auto" : "smooth";


/* =========================================
   SMOOTH NAVIGATION
   ========================================= */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        const targetID = this.getAttribute("href");

        const target =
            document.querySelector(targetID);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: scrollMode
            });

        }

    });

});


/* =========================================
   ACTIVE NAVIGATION
   ========================================= */

const sections =
    document.querySelectorAll("section");

window.addEventListener("scroll", function() {

    let current = "home";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 250;

        if (window.scrollY >= sectionTop) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   SHOPPING CART
   ========================================= */

let cartCount = 0;

const cartNumber =
    document.getElementById("cartCount");

const addButtons =
    document.querySelectorAll(".add-to-cart");


addButtons.forEach(button => {

    button.addEventListener("click", function() {

        cartCount++;

        cartNumber.textContent =
            cartCount;


        /* Button animation */

        this.textContent = "Added ✓";

        this.style.background =
            "#7b4057";


        setTimeout(() => {

            this.textContent =
                "Add to Cart";

            this.style.background =
                "";

        }, 1200);


        showMessage(
            "Ice cream added to your cart 🍦"
        );

    });

});


/* =========================================
   CART MESSAGE
   ========================================= */

function showMessage(text) {

    const oldMessage =
        document.querySelector(".cart-message");

    if (oldMessage) {
        oldMessage.remove();
    }


    const message =
        document.createElement("div");

    message.className =
        "cart-message";

    /* Lets screen readers hear the confirmation */
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");

    message.textContent =
        text;


    message.style.position =
        "fixed";

    message.style.bottom =
        "25px";

    message.style.right =
        "25px";

    message.style.zIndex =
        "2000";

    message.style.padding =
        "15px 25px";

    message.style.borderRadius =
        "30px";

    message.style.background =
        "#642d43";

    message.style.color =
        "white";

    message.style.maxWidth =
        "calc(100% - 50px)";

    message.style.fontSize =
        "15px";

    message.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.2)";


    document.body.appendChild(message);


    setTimeout(() => {

        message.remove();

    }, 2600);

}


/* =========================================
   FAVORITE BUTTON
   ========================================= */

const favoriteButton =
    document.getElementById("favoriteButton");


if (favoriteButton) {

    favoriteButton.addEventListener(
        "click",
        function() {

            this.classList.toggle("liked");


            if (
                this.classList.contains("liked")
            ) {

                this.textContent = "♥";

                showMessage(
                    "Added to your favorites 💕"
                );

            } else {

                this.textContent = "♡";

            }

        }
    );

}


/* =========================================
   SEARCH BUTTON
   ========================================= */

const searchButton =
    document.getElementById("searchButton");


if (searchButton) {

    searchButton.addEventListener(
        "click",
        function() {

            const search =
                prompt(
                    "What flavour are you looking for?"
                );


            if (search) {

                const cards =
                    document.querySelectorAll(
                        ".ice-cream"
                    );

                let found = false;


                cards.forEach(card => {

                    const title =
                        card
                            .querySelector("h3")
                            .textContent
                            .toLowerCase();


                    if (
                        title.includes(
                            search.toLowerCase()
                        )
                    ) {

                        card.scrollIntoView({
                            behavior: scrollMode,
                            block: "center"
                        });

                        card.style.boxShadow =
                            "0 0 0 5px #d45b7b";

                        found = true;


                        setTimeout(() => {

                            card.style.boxShadow =
                                "";

                        }, 2000);

                    }

                });


                if (!found) {

                    showMessage(
                        "Sorry, we couldn't find that flavour 🍦"
                    );

                }

            }

        }
    );

}


/* =========================================
   CART BUTTON
   ========================================= */

const cartButton =
    document.getElementById("cartButton");


if (cartButton) {

    cartButton.addEventListener(
        "click",
        function() {

            if (cartCount === 0) {

                showMessage(
                    "Your cart is empty 🍦"
                );

            } else {

                showMessage(
                    "You have " +
                    cartCount +
                    " item(s) in your cart 🛒"
                );

            }

        }
    );

}


/* =========================================
   CONTACT FORM
   ========================================= */

const contactForm =
    document.getElementById("contactForm");

const CONTACT_EMAIL =
    "menaabdelhamed94@gmail.com";


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById("name")
                    .value.trim();

            const email =
                document.getElementById("email")
                    .value.trim();

            const message =
                document.getElementById("message")
                    .value.trim();


            if (
                name === "" ||
                email === "" ||
                message === ""
            ) {

                showMessage(
                    "Please fill in all fields."
                );

                return;

            }


            const button =
                contactForm.querySelector(
                    "button"
                );


            /* This is a static site: open the visitor's
               own email app with the message written. */

            const subject =
                encodeURIComponent(
                    "Frozen Scoop message from " + name
                );

            const body =
                encodeURIComponent(
                    message +
                    "\n\nFrom: " + name +
                    " (" + email + ")"
                );


            window.location.href =
                "mailto:" + CONTACT_EMAIL +
                "?subject=" + subject +
                "&body=" + body;


            button.textContent =
                "Opening your email app...";

            button.disabled = true;


            showMessage(
                "Opening your email app. If nothing opens, email " +
                CONTACT_EMAIL + " directly."
            );


            setTimeout(() => {

                button.textContent =
                    "Send Message";

                button.disabled =
                    false;

            }, 4000);

        }
    );

}
