
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    color: white;
    min-height: 100vh;
    background: linear-gradient(-45deg, #00152e, #003b5c, #001f45, #004c64);
    background-size: 400% 400%;
    animation: backgroundMove 12s ease infinite;
}

@keyframes backgroundMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 235px;
    height: 100vh;
    background: rgba(0, 10, 25, 0.97);
    border-right: 2px solid #00e5ff;
    padding: 30px 18px;
    display: flex;
    flex-direction: column;
    z-index: 500;
}

.sidebar-logo {
    color: #00e5ff;
    font-size: 27px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 40px;
    text-shadow: 0 0 12px #00cfff;
}

.navigation {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.navigation button {
    width: 100%;
    padding: 14px;
    border-radius: 10px;
    font-size: 15px;
    text-align: left;
    cursor: pointer;
}

.nav-button {
    background: transparent;
    border: 1px solid transparent;
    color: white;
}

.nav-button:hover,
.nav-button.active {
    background: #087fa5;
    border-color: #00e5ff;
}

.add-button,
.action-button {
    background: #00d5e8;
    color: #00131e;
    border: none;
    border-radius: 9px;
    padding: 12px 16px;
    font-weight: bold;
    cursor: pointer;
}

.add-button:hover,
.action-button:hover,
.share-button:hover {
    background: #6af5ff;
}

.sidebar-footer {
    margin-top: auto;
    color: #7ef5ff;
    text-align: center;
    font-size: 12px;
}

main {
    margin-left: 235px;
    max-width: 1300px;
    padding: 30px;
}

h1 {
    color: #00e5ff;
    text-shadow: 0 0 12px #00cfff;
}

h2 {
    color: #7ef5ff;
}

.page-description {
    color: #c4f8ff;
    margin-bottom: 25px;
}

.hidden {
    display: none !important;
}

.challenge-card {
    background: rgba(0, 15, 35, 0.9);
    border: 1px solid #00e5ff;
    border-radius: 14px;
    padding: 20px;
    margin: 25px 0;
    box-shadow: 0 0 15px #00cfff33;
}

#featuredPost {
    margin-bottom: 25px;
}

#feed {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 22px;
}

.post,
.leaderboard-item,
.notification-item {
    background: rgba(0, 15, 35, 0.9);
    border: 1px solid #00cfff;
    border-radius: 14px;
    padding: 15px;
    box-shadow: 0 0 15px #00cfff33;
    overflow: hidden;
}

.post h2 {
    font-size: 20px;
}

.post p {
    line-height: 1.5;
}

.creator {
    color: #7ef5ff;
    font-size: 13px;
}

.post img,
.post video,
.post iframe {
    width: 100%;
    height: 220px;
    object-fit: cover;
    border: none;
    border-radius: 10px;
}

.post iframe.short-video {
    height: 400px;
}

.like-button,
.save-button {
    background: #073e59;
    color: white;
    border: 1px solid #00d5ff;
    border-radius: 8px;
    padding: 10px;
    margin: 5px 3px 0 0;
    cursor: pointer;
}

.like-button.liked,
.save-button.saved {
    background: #00c8d8;
    color: #00131e;
    font-weight: bold;
}

#searchInput {
    width: 100%;
    max-width: 550px;
    padding: 14px;
    margin: 10px 0 25px;
    border: 1px solid #00e5ff;
    border-radius: 9px;
    background: #002b4a;
    color: white;
    font-size: 15px;
}

.profile-card {
    max-width: 550px;
    margin: 50px auto;
    padding: 35px 20px;
    text-align: center;
    background: rgba(0, 15, 35, 0.9);
    border: 2px solid #00d5ff;
    border-radius: 18px;
}

.profile-icon {
    font-size: 60px;
}

.profile-stats {
    display: flex;
    justify-content: center;
    gap: 55px;
    margin: 25px;
}

.profile-stats h3 {
    color: #00e5ff;
    font-size: 30px;
}

.leaderboard-item,
.notification-item {
    margin: 12px 0;
    padding: 18px;
}

.leaderboard-item strong {
    color: #7ef5ff;
}

.empty-message {
    background: rgba(0, 15, 35, 0.8);
    padding: 20px;
    border-radius: 10px;
    color: #c4f8ff;
}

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

.popup-box {
    position: relative;
    background: #001b35;
    border: 2px solid #00e5ff;
    border-radius: 15px;
    padding: 30px;
    width: 100%;
    max-width: 430px;
    max-height: 90vh;
    overflow-y: auto;
}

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

.popup-box label {
    display: block;
    margin: 18px 0 7px;
    color: #7ef5ff;
    font-weight: bold;
}

.popup-box input,
.popup-box textarea {
    width: 100%;
    padding: 12px;
    background: #002b4a;
    color: white;
    border: 1px solid #00cfff;
    border-radius: 7px;
    font-family: Arial, sans-serif;
}

.popup-box textarea {
    min-height: 90px;
    resize: vertical;
}

.share-button,
.cancel-button {
    width: 100%;
    margin-top: 15px;
    padding: 13px;
    border-radius: 8px;
    cursor: pointer;
}

.share-button {
    background: #00d5e8;
    color: #00131e;
    border: none;
    font-weight: bold;
}

.cancel-button {
    background: #17344b;
    color: white;
    border: 1px solid #55758b;
}

@media (max-width: 650px) {
    .sidebar {
        top: auto;
        bottom: 0;
        width: 100%;
        height: auto;
        padding: 7px 3px;
        border-right: none;
        border-top: 2px solid #00e5ff;
    }

    .sidebar-logo,
    .sidebar-footer {
        display: none;
    }

    .navigation {
        flex-direction: row;
        justify-content: space-around;
        gap: 2px;
    }

    .navigation button {
        flex: 1;
        min-width: 0;
        padding: 10px 2px;
        text-align: center;
        font-size: 10px;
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
}
