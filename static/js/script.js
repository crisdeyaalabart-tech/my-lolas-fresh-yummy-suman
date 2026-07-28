/* =========================
   MY LOLA'S SUMAN
   GLASS / IPHONE STYLE
========================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    color: #3d2417;
    background:
        radial-gradient(circle at 10% 20%, rgba(255, 190, 90, 0.35), transparent 30%),
        radial-gradient(circle at 90% 30%, rgba(255, 220, 150, 0.45), transparent 30%),
        linear-gradient(135deg, #fff8e8, #ffe9b8, #fffaf0);
    background-attachment: fixed;
    overflow-x: hidden;
}

/* =========================
   HEADER GLASS
========================= */

header {
    position: sticky;
    top: 15px;
    z-index: 1000;

    width: 92%;
    margin: 15px auto;

    padding: 18px 25px;

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;

    color: white;

    background: rgba(107, 62, 38, 0.72);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);

    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 25px;

    box-shadow:
        0 15px 40px rgba(70, 35, 10, 0.18);

    animation: glassDrop 0.8s ease;
}

header h1 {
    font-size: 22px;
}

nav {
    display: flex;
    gap: 22px;
    flex-wrap: wrap;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: bold;
    transition: 0.3s ease;
}

nav a:hover {
    color: #ffd27f;
    transform: translateY(-2px);
}

/* =========================
   HERO
========================= */

.hero {
    min-height: 750px;

    padding: 100px 8%;

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 70px;

    position: relative;
}

/* Floating light */

.hero::before {
    content: "";

    position: absolute;

    width: 300px;
    height: 300px;

    border-radius: 50%;

    background: rgba(255, 190, 80, 0.35);

    filter: blur(80px);

    top: 100px;
    left: -100px;

    animation: floatLight 5s ease-in-out infinite;
}

/* =========================
   GLASS TEXT CARD
========================= */

.text {
    position: relative;
    z-index: 2;

    max-width: 620px;

    padding: 45px;

    background: rgba(255, 255, 255, 0.28);

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    border: 1px solid rgba(255, 255, 255, 0.55);

    border-radius: 35px;

    box-shadow:
        0 25px 60px rgba(70, 40, 10, 0.14),
        inset 0 1px 1px rgba(255, 255, 255, 0.7);

    animation: textFloat 1s ease forwards;

    transition:
        transform 0.5s ease,
        box-shadow 0.5s ease;
}

.text:hover {
    transform: translateY(-8px);

    box-shadow:
        0 35px 80px rgba(70, 40, 10, 0.2),
        inset 0 1px 1px rgba(255, 255, 255, 0.8);
}

/* =========================
   TEXT EFFECTS
========================= */

.small-title {
    color: #a85d1c;

    font-weight: 800;

    letter-spacing: 4px;

    margin-bottom: 15px;

    animation: fadeUp 1s ease 0.2s both;
}

.hero h2 {
    font-size: clamp(45px, 6vw, 72px);

    line-height: 0.98;

    margin-bottom: 25px;

    color: #5b321e;

    animation: fadeUp 1s ease 0.4s both;
}

.hero p {
    font-size: 20px;

    margin-bottom: 25px;

    animation: fadeUp 1s ease 0.6s both;
}

/* =========================
   IMAGE
========================= */

.image-box {
    position: relative;
    z-index: 2;

    animation: imageFloat 1.2s ease forwards;
}

.image-box img {
    width: 560px;
    max-width: 100%;

    border-radius: 40px;

    border: 2px solid rgba(255, 255, 255, 0.6);

    box-shadow:
        0 30px 70px rgba(70, 35, 10, 0.25);

    transition:
        transform 0.6s cubic-bezier(.2,.8,.2,1),
        box-shadow 0.6s ease;
}

.image-box img:hover {
    transform: scale(1.06) rotate(1deg);

    box-shadow:
        0 45px 90px rgba(70, 35, 10, 0.3);
}

/* =========================
   GLASS BUTTONS
========================= */

button {
    padding: 15px 28px;

    border: 1px solid rgba(255,255,255,0.4);

    border-radius: 18px;

    background: rgba(168, 93, 28, 0.78);

    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);

    color: white;

    font-size: 16px;
    font-weight: bold;

    cursor: pointer;

    box-shadow:
        0 10px 25px rgba(70,35,10,0.15),
        inset 0 1px 1px rgba(255,255,255,0.35);

    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease,
        background 0.3s ease;
}

button:hover {
    transform: translateY(-5px) scale(1.04);

    background: rgba(190, 110, 40, 0.9);

    box-shadow:
        0 18px 35px rgba(70,35,10,0.22);
}

button:active {
    transform: scale(0.94);
}

button.second {
    background: rgba(107, 62, 38, 0.75);
}

/* =========================
   GLASS SECTIONS
========================= */

.about,
.products,
.contact,
.order-picker {
    width: 90%;

    margin: 60px auto;

    padding: 90px 6%;

    text-align: center;

    background: rgba(255,255,255,0.30);

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    border: 1px solid rgba(255,255,255,0.55);

    border-radius: 40px;

    box-shadow:
        0 25px 70px rgba(70,35,10,0.12),
        inset 0 1px 1px rgba(255,255,255,0.7);
}

.about h2,
.products h2,
.contact h2,
.order-picker h2 {
    font-size: 45px;

    color: #5b321e;

    margin-bottom: 20px;

    animation: fadeUp 0.8s ease;
}

.about p,
.contact p {
    max-width: 750px;

    margin: 10px auto;

    font-size: 18px;
}

/* =========================
   GLASS PRODUCT CARDS
========================= */

.cards {
    display: flex;

    justify-content: center;

    gap: 30px;

    flex-wrap: wrap;

    margin-top: 45px;
}

.card {
    width: 290px;

    padding: 35px;

    background: rgba(255,255,255,0.40);

    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);

    border: 1px solid rgba(255,255,255,0.65);

    border-radius: 30px;

    box-shadow:
        0 20px 45px rgba(70,35,10,0.12),
        inset 0 1px 1px rgba(255,255,255,0.8);

    transition:
        transform 0.5s cubic-bezier(.2,.8,.2,1),
        box-shadow 0.5s ease;
}

.card:hover {
    transform: translateY(-15px) scale(1.03);

    box-shadow:
        0 30px 65px rgba(70,35,10,0.2);
}

.card h3 {
    font-size: 23px;

    color: #6b3e26;

    margin-bottom: 15px;
}

.card p {
    margin-bottom: 20px;
}

/* =========================
   SELECTED ORDER GLASS
========================= */

#selectedOrder {
    max-width: 550px;

    margin: 50px auto 0;

    padding: 40px;

    background: rgba(255,255,255,0.42);

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    border: 1px solid rgba(255,255,255,0.7);

    border-radius: 30px;

    box-shadow:
        0 25px 60px rgba(70,35,10,0.15);

    animation: popGlass 0.5s ease;
}

#selectedProduct {
    font-size: 24px;

    font-weight: bold;

    color: #a85d1c;
}

#quantity {
    width: 100px;

    padding: 12px;

    margin: 15px;

    border: 1px solid rgba(120,80,40,0.3);

    border-radius: 15px;

    background: rgba(255,255,255,0.5);

    backdrop-filter: blur(10px);

    font-size: 17px;
}

/* =========================
   FOOTER
========================= */

footer {
    margin-top: 60px;

    padding: 40px;

    text-align: center;

    color: white;

    background: rgba(61,36,23,0.85);

    backdrop-filter: blur(20px);
}

/* =========================
   ANIMATIONS
========================= */

@keyframes glassDrop {

    from {
        opacity: 0;
        transform: translateY(-30px) scale(0.96);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

}

@keyframes textFloat {

    from {
        opacity: 0;
        transform: translateX(-60px) translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateX(0) translateY(0);
    }

}

@keyframes imageFloat {

    from {
        opacity: 0;
        transform: translateX(70px) scale(0.85);
    }

    to {
        opacity: 1;
        transform: translateX(0) scale(1);
    }

}

@keyframes fadeUp {

    from {
        opacity: 0;
        transform: translateY(25px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }

}

@keyframes popGlass {

    from {
        opacity: 0;
        transform: scale(0.85);
        filter: blur(8px);
    }

    to {
        opacity: 1;
        transform: scale(1);
        filter: blur(0);
    }

}

@keyframes floatLight {

    0%, 100% {
        transform: translate(0, 0);
    }

    50% {
        transform: translate(80px, 40px);
    }

}

/* =========================
   MOBILE
========================= */

@media (max-width: 768px) {

    header {
        width: 94%;

        justify-content: center;

        text-align: center;

        flex-direction: column;
    }

    nav {
        justify-content: center;
    }

    .hero {
        flex-direction: column;

        text-align: center;

        padding: 70px 5%;
    }

    .text {
        padding: 30px 22px;
    }

    .hero h2 {
        font-size: 45px;
    }

    .hero p {
        font-size: 17px;
    }

    .image-box img {
        width: 420px;
    }

    .about,
    .products,
    .contact,
    .order-picker {
        width: 94%;

        padding: 65px 5%;

        border-radius: 30px;
    }

    .about h2,
    .products h2,
    .contact h2,
    .order-picker h2 {
        font-size: 35px;
    }

    .card {
        width: 100%;
        max-width: 350px;
    }
}