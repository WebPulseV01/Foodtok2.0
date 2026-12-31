
let nextOrder = Date.now();


// POP-UP CONTROLS

function openPopup() {
    document.getElementById("popupOverlay").classList.add("active");
    document.getElementById("foodName").focus();
}

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("active");
}

function overlayClick(event) {
    if (event.target.id === "popupOverlay") {
        closePopup();
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePopup();
    }
});


// NAVIGATION

function showPage(page, clickedButton) {
    const homePage = document.getElementById("homePage");
    const profilePage = document.getElementById("profilePage");

    homePage.classList.add("hidden");
    profilePage.classList.add("hidden");

    if (page === "home") {
        homePage.classList.remove("hidden");
        sortFeed("home");
    }

    if (page === "trending") {
        homePage.classList.remove("hidden");
        sortFeed("trending");
    }

    if (page === "profile") {
        profilePage.classList.remove("hidden");
        updateProfile();
    }

    document.querySelectorAll(".nav-button").forEach(function(button) {
        button.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    }

    const heading = document.getElementById("feedTitle");

    heading.textContent = page === "trending"
        ? "🔥 Trending Food Posts"
        : "🍕 Your Food Feed";
}


// LIKE AND UNLIKE

function likePost(button) {
    const post = button.closest(".post");
    let count = Number(post.dataset.likes);

    if (button.dataset.liked === "true") {
        count--;
        button.dataset.liked = "false";
        button.classList.remove("liked");
        button.innerHTML = `❤️ Like (<span>${count}</span>)`;
    } else {
        count++;
        button.dataset.liked = "true";
        button.classList.add("liked");
        button.innerHTML = `❤️ Liked (<span>${count}</span>)`;
    }

    post.dataset.likes = count;

    updateProfile();
}


// SORT FEED

function sortFeed(type) {
    const feed = document.getElementById("feed");
    const posts = Array.from(feed.querySelectorAll(".post"));

    posts.sort(function(a, b) {
        if (type === "trending") {
            return Number(b.dataset.likes) - Number(a.dataset.likes);
        }

        return Number(b.dataset.order) - Number(a.dataset.order);
    });

    posts.forEach(function(post) {
        feed.appendChild(post);
    });
}


// YOUTUBE LINK RECOGNITION

function getYouTubeId(url) {
    try {
        const link = new URL(url);
        const host = link.hostname.replace(/^www\./, "");
        const parts = link.pathname.split("/");

        if (host === "youtu.be") {
            return parts[1] || null;
        }

        if (
            host === "youtube.com" ||
            host === "m.youtube.com" ||
            host === "youtube-nocookie.com"
        ) {
            if (link.pathname === "/watch") {
                return link.searchParams.get("v");
            }

            if (
                parts[1] === "shorts" ||
                parts[1] === "embed" ||
                parts[1] === "live"
            ) {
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

    let validURL;

    try {
        validURL = new URL(mediaURL);

        if (!["http:", "https:"].includes(validURL.protocol)) {
            throw new Error("Invalid URL");
        }
    } catch (error) {
        alert("Please enter a valid image or video URL.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";
    post.dataset.likes = "0";
    post.dataset.order = nextOrder++;

    const heading = document.createElement("h2");
    heading.textContent = "🍴 " + name;

    let media;
    const url = validURL.href;
    const youtubeId = getYouTubeId(url);

    if (youtubeId) {
        // YOUTUBE VIDEO OR SHORT

        media = document.createElement("iframe");

        media.src =
            "https://www.youtube-nocookie.com/embed/" +
            encodeURIComponent(youtubeId);

        media.title = name;
        media.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        media.allowFullscreen = true;

        if (url.includes("/shorts/")) {
            media.className = "short-video";
        }

    } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
        // DIRECT VIDEO FILE

        media = document.createElement("video");
        media.src = url;
        media.controls = true;
        media.playsInline = true;

    } else {
        // IMAGE

        media = document.createElement("img");
        media.src = url;
        media.alt = name;

        media.onerror = function() {
            media.alt = "Image could not be loaded. Check the URL.";
        };
    }

    const description = document.createElement("p");
    description.textContent = caption;

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.innerHTML = '❤️ Like (<span>0</span>)';

    likeButton.onclick = function() {
        likePost(likeButton);
    };

    post.append(heading, media, description, likeButton);

    document.getElementById("feed").prepend(post);

    document.getElementById("postForm").reset();

    closePopup();

    const homeButton = document.querySelectorAll(".nav-button")[0];
    showPage("home", homeButton);

    updateProfile();
}


// PROFILE STATISTICS

function updateProfile() {
    const posts = document.querySelectorAll("#feed .post");

    let totalLikes = 0;

    posts.forEach(function(post) {
        totalLikes += Number(post.dataset.likes);
    });

    document.getElementById("postCount").textContent = posts.length;
    document.getElementById("likeCount").textContent = totalLikes;
}


// INITIAL NUMBERS

updateProfile();

