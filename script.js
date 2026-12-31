
let nextOrder = Date.now();


// POPUP CONTROLS

function openPopup() {
    document.getElementById("popupOverlay").classList.add("active");
}

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("active");
}

function overlayClick(event) {
    if (event.target.id === "popupOverlay") {
        closePopup();
    }
}


// PAGE NAVIGATION

function showPage(page, clickedButton) {
    const home = document.getElementById("homePage");
    const profile = document.getElementById("profilePage");

    if (!home || !profile) return;

    home.classList.add("hidden");
    profile.classList.add("hidden");

    if (page === "home" || page === "trending") {
        home.classList.remove("hidden");
        sortFeed(page);
    }

    if (page === "profile") {
        profile.classList.remove("hidden");
        updateProfile();
    }

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    }

    const heading = document.getElementById("feedTitle");

    if (heading) {
        heading.textContent =
            page === "trending"
                ? "🔥 Trending Food Posts"
                : "🍕 Your Food Feed";
    }
}


// LIKE BUTTON

function likePost(button) {
    const post = button.closest(".post");

    if (!post) return;

    let count = Number(post.dataset.likes || 0);

    const liked = button.dataset.liked === "true";

    if (liked) {
        count--;
        button.dataset.liked = "false";
        button.classList.remove("liked");
    } else {
        count++;
        button.dataset.liked = "true";
        button.classList.add("liked");
    }

    post.dataset.likes = count;

    button.innerHTML = liked
        ? `❤️ Like (<span>${count}</span>)`
        : `❤️ Liked (<span>${count}</span>)`;

    updateProfile();
}


// SORT POSTS

function sortFeed(type) {
    const feed = document.getElementById("feed");

    if (!feed) return;

    const posts = Array.from(feed.querySelectorAll(".post"));

    posts.sort((a, b) => {
        if (type === "trending") {
            return Number(b.dataset.likes) - Number(a.dataset.likes);
        }

        return Number(b.dataset.order) - Number(a.dataset.order);
    });

    posts.forEach(post => feed.appendChild(post));
}


// YOUTUBE LINK DETECTION

function getYouTubeId(url) {
    try {
        const link = new URL(url);
        const host = link.hostname.replace(/^www\./, "");

        if (host === "youtu.be") {
            return link.pathname.split("/")[1] || null;
        }

        if (
            host === "youtube.com" ||
            host === "m.youtube.com" ||
            host === "youtube-nocookie.com"
        ) {
            if (link.pathname === "/watch") {
                return link.searchParams.get("v");
            }

            const parts = link.pathname.split("/");

            if (["shorts", "embed", "live"].includes(parts[1])) {
                return parts[2] || null;
            }
        }
    } catch (error) {
        return null;
    }

    return null;
}


// CREATE A POST

function addPost(event) {
    event.preventDefault();

    const name = document.getElementById("foodName").value.trim();
    const mediaURL = document.getElementById("imageURL").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!name || !mediaURL || !caption) {
        alert("Please fill in all the boxes!");
        return;
    }

    let url;

    try {
        url = new URL(mediaURL);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid URL");
        }
    } catch (error) {
        alert("Please enter a valid URL.");
        return;
    }

    const post = document.createElement("article");

    post.className = "post";
    post.dataset.likes = "0";
    post.dataset.order = nextOrder++;

    const heading = document.createElement("h2");
    heading.textContent = "🍴 " + name;

    const youtubeId = getYouTubeId(url.href);
    let media;

    if (youtubeId) {
        media = document.createElement("iframe");
        media.src = "https://www.youtube-nocookie.com/embed/" +
            encodeURIComponent(youtubeId);
        media.title = name;
        media.allowFullscreen = true;

        if (url.pathname.includes("/shorts/")) {
            media.className = "short-video";
        }
    } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url.href)) {
        media = document.createElement("video");
        media.src = url.href;
        media.controls = true;
        media.playsInline = true;
    } else {
        media = document.createElement("img");
        media.src = url.href;
        media.alt = name;
    }

    const description = document.createElement("p");
    description.textContent = caption;

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.innerHTML = "❤️ Like (<span>0</span>)";
    likeButton.addEventListener("click", function () {
        likePost(likeButton);
    });

    post.append(heading, media, description, likeButton);

    document.getElementById("feed").prepend(post);

    document.getElementById("postForm").reset();

    closePopup();

    const homeButton = document.querySelector(".nav-button");

    showPage("home", homeButton);

    updateProfile();
}


// PROFILE STATISTICS

function updateProfile() {
    const posts = document.querySelectorAll("#feed .post");

    let totalLikes = 0;

    posts.forEach(post => {
        totalLikes += Number(post.dataset.likes || 0);
    });

    document.getElementById("postCount").textContent = posts.length;
    document.getElementById("likeCount").textContent = totalLikes;
}


// INITIALISE WEBSITE

document.addEventListener("DOMContentLoaded", function () {
    updateProfile();

    document.querySelectorAll(".nav-button").forEach(button => {
        button.addEventListener("click", function () {
            const page = this.textContent.includes("Trending")
                ? "trending"
                : this.textContent.includes("Profile")
                    ? "profile"
                    : "home";

            showPage(page, this);
        });
    });

    document.querySelectorAll(".like-button").forEach(button => {
        button.addEventListener("click", function () {
            likePost(this);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closePopup();
        }
    });
});
