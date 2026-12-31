
/* GENERAL WEBSITE STYLING */

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    color: white;
    min-height: 100vh;

    background: linear-gradient(
        -45deg,
        #00152e,
        #003b5c,
        #001f45,
        #004c64
    );

    background-size: 400% 400%;
    animation: backgroundMove 12s ease infinite;
}


/* ANIMATED BACKGROUND */

@keyframes backgroundMove {

    0% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }

    100% {
        background-position: 0% 50%;
    }

}


/* DESKTOP SIDEBAR */

.sidebar {
    position: fixed;
    top: 0;
    left: 0;

    width: 235px;
    height: 100vh;

    background: rgba(0, 10, 25, 0.96);

    border-right: 2px solid #00e5ff;
    box-shadow: 0 0 20px #00cfff44;

    padding: 30px 18px;

    display: flex;
    flex-direction: column;

    z-index: 500;
}


/* SIDEBAR LOGO */

.sidebar-logo {
    color: #00e5ff;

    font-size: 27px;
    font-weight: bold;

    text-align: center;

    margin-bottom: 45px;

    text-shadow: 0 0 12px #00cfff;
}


/* NAVIGATION */

.navigation {
    display: flex;
    flex-direction: column;

    gap: 14px;
}

.navigation button {
    display: flex;
    align-items: center;

    gap: 15px;

    width: 100%;

    padding: 15px;

    border-radius: 10px;

    font-size: 16px;

    cursor: pointer;

    transition: 0.25s;
}


/* NORMAL NAV BUTTONS */

.nav-button {
    background: transparent;

    border: 1px solid transparent;

    color: white;
}

.nav-button:hover,
.nav-button.active {
    background: #087fa5;

    border-color: #00e5ff;

    box-shadow: 0 0 12px #00cfff55;
}


/* CREATE BUTTON */

.navigation .add-button {
    background: #00d5e8;

    color: #00131e;

    border: none;

    font-weight: bold;
}

.navigation .add-button:hover {
    background: #6af5ff;

    box-shadow: 0 0 18px #00e5ff;
}


/* NAV ICONS */

.nav-icon {
    font-size: 21px;
}

.nav-label {
    font-weight: bold;
}


/* SIDEBAR FOOTER */

.sidebar-footer {
    margin-top: auto;

    color: #7ef5ff;

    text-align: center;

    font-size: 12px;
}


/* MAIN WEBSITE CONTENT */

main {
    margin-left: 235px;

    max-width: 1300px;

    padding: 30px;
}


/* PAGE HEADINGS */

h1 {
    color: #00e5ff;

    text-shadow: 0 0 12px #00cfff;

    margin-top: 0;
}

.page-description {
    color: #c4f8ff;

    margin-bottom: 25px;
}


/* PAGE VISIBILITY */

.hidden {
    display: none !important;
}


/* FOOD FEED */

#feed {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(260px, 1fr));

    gap: 22px;
}


/* FOOD POSTS */

.post {
    background: rgba(0, 15, 35, 0.88);

    border: 1px solid #00cfff;

    border-radius: 15px;

    padding: 15px;

    box-shadow: 0 0 15px #00cfff33;

    transition: transform 0.25s, box-shadow 0.25s;

    overflow: hidden;
}

.post:hover {
    transform: translateY(-5px);

    box-shadow: 0 0 22px #00cfff88;
}

.post h2 {
    color: #7ef5ff;

    font-size: 20px;
}

.post p {
    line-height: 1.5;

    color: #e2faff;
}


/* POST IMAGES */

.post img {
    width: 100%;

    height: 220px;

    object-fit: cover;

    border-radius: 10px;

    display: block;
}


/* POST VIDEOS */

.post iframe,
.post video {
    width: 100%;

    height: 220px;

    border: none;

    border-radius: 10px;

    display: block;
}


/* YOUTUBE SHORTS */

.post iframe.short-video {
    height: 420px;

    max-width: 100%;

    background: black;
}


/* LIKE BUTTON */

.like-button {
    background: #073e59;

    color: white;

    border: 1px solid #00d5ff;

    border-radius: 8px;

    padding: 10px 15px;

    font-size: 14px;

    cursor: pointer;

    transition: 0.2s;
}

.like-button:hover {
    background: #087fa5;
}

.like-button.liked {
    background: #00c8d8;

    color: #00131e;

    font-weight: bold;
}


/* PROFILE CARD */

.profile-card {
    max-width: 550px;

    margin: 50px auto;

    padding: 35px 20px;

    text-align: center;

    background: rgba(0, 15, 35, 0.9);

    border: 2px solid #00d5ff;

    border-radius: 18px;

    box-shadow: 0 0 25px #00cfff55;
}

.profile-icon {
    font-size: 65px;

    margin-bottom: 15px;
}

.profile-card h2 {
    color: #00e5ff;
}

.profile-stats {
    display: flex;

    justify-content: center;

    gap: 55px;

    margin: 30px 0;
}

.profile-stats h3 {
    color: #00e5ff;

    font-size: 30px;

    margin-bottom: 5px;
}

.profile-stats p {
    color: #c4f8ff;
}


/* PROFILE CREATE BUTTON */

.profile-add {
    padding: 12px 20px;

    border-radius: 9px;

    border: none;

    cursor: pointer;

    font-weight: bold;
}


/* ADD BUTTON GENERAL */

.add-button {
    background: #00d5e8;

    color: #00131e;

    border: none;

    border-radius: 9px;

    padding: 12px 18px;

    font-weight: bold;

    cursor: pointer;

    transition: 0.2s;
}

.add-button:hover {
    background: #6af5ff;

    box-shadow: 0 0 15px #00e5ff;
}


/* POPUP BACKGROUND */

.popup-overlay {
    position: fixed;

    inset: 0;

    background: rgba(0, 0, 0, 0.8);

    display: none;

    justify-content: center;

    align-items: center;

    padding: 15px;

    z-index: 1000;
}

.popup-overlay.active {
    display: flex;
}


/* POPUP BOX */

.popup-box {
    position: relative;

    background: #001b35;

    border: 2px solid #00e5ff;

    box-shadow: 0 0 25px #00cfff77;

    border-radius: 15px;

    padding: 30px;

    width: 100%;

    max-width: 430px;

    max-height: 90vh;

    overflow-y: auto;
}

.popup-box h2 {
    color: #00e5ff;

    margin-top: 5px;
}

.popup-box p {
    color: #c4f8ff;
}


/* CLOSE BUTTON */

.close-button {
    position: absolute;

    top: 10px;

    right: 15px;

    background: transparent;

    color: white;

    border: none;

    font-size: 30px;

    cursor: pointer;
}


/* POPUP LABELS */

.popup-box label {
    display: block;

    margin-top: 18px;

    margin-bottom: 7px;

    color: #7ef5ff;

    font-weight: bold;
}


/* POPUP INPUTS */

.popup-box input,
.popup-box textarea {
    width: 100%;

    padding: 12px;

    background: #002b4a;

    color: white;

    border: 1px solid #00cfff;

    border-radius: 7px;

    font-family: Arial, sans-serif;

    font-size: 14px;
}

.popup-box textarea {
    min-height: 90px;

    resize: vertical;
}

.popup-box input:focus,
.popup-box textarea:focus {
    outline: 2px solid #00e5ff;
}


/* SHARE BUTTON */

.share-button {
    width: 100%;

    margin-top: 22px;

    padding: 13px;

    background: #00d5e8;

    color: #00131e;

    border: none;

    border-radius: 8px;

    font-size: 15px;

    font-weight: bold;

    cursor: pointer;
}

.share-button:hover {
    background: #6af5ff;
}


/* CANCEL BUTTON */

.cancel-button {
    width: 100%;

    margin-top: 10px;

    padding: 12px;

    background: #17344b;

    color: white;

    border: 1px solid #55758b;

    border-radius: 8px;

    cursor: pointer;
}

.cancel-button:hover {
    background: #294d68;
}


/* MOBILE BOTTOM NAVIGATION */

@media (max-width: 650px) {

    .sidebar {
        top: auto;

        bottom: 0;

        left: 0;

        width: 100%;

        height: auto;

        padding: 8px 5px;

        border-right: none;

        border-top: 2px solid #00e5ff;

        box-shadow: 0 -5px 20px #00cfff44;

        background: rgba(0, 10, 25, 0.98);
    }

    .sidebar-logo,
    .sidebar-footer {
        display: none;
    }

    .navigation {
        display: flex;

        flex-direction: row;

        justify-content: space-around;

        align-items: center;

        gap: 3px;

        width: 100%;
    }

    .navigation button {
        flex: 1;

        width: auto;

        min-width: 0;

        padding: 9px 3px;

        flex-direction: column;

        justify-content: center;

        align-items: center;

        gap: 4px;

        font-size: 11px;

        border-radius: 9px;
    }

    .nav-icon {
        font-size: 21px;
    }

    .nav-label {
        font-size: 11px;
    }

    main {
        margin-left: 0;

        padding: 20px 12px 100px;
    }

    #feed {
        grid-template-columns: 1fr;
    }

    .post iframe.short-video {
        height: 380px;
    }

    .profile-card {
        margin: 20px auto;
    }

    .popup-box {
        padding: 25px 20px;
    }

}
