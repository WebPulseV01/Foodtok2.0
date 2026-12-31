// Navigation
const pages = {
    home: document.getElementById("homePage"),
    trending: document.getElementById("trendingPage"),
    profile: document.getElementById("profilePage")
};

const navButtons = document.querySelectorAll(".nav-btn");

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

function showPage(pageName) {
    Object.values(pages).forEach(page => {
        page.classList.remove("active-page");
    });

    pages[pageName].classList.add("active-page");

    navButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    if (pageName === "trending") {
        showTrending();
    }

    if (pageName === "profile") {
        updateProfile();
    }
}

// Popup controls
const popupOverlay = document.getElementById("popupOverlay");

document.getElementById("openPopup").addEventListener("click", openPopup);
document.getElementById("closePopup").addEventListener("click", closePopup);
document.getElementById("cancelPopup").addEventListener("click", closePopup);
document.getElementById("sharePost").addEventListener("click", addPost);

function openPopup() {
    popupOverlay.classList.add("active");
}

function closePopup() {
    popupOverlay.classList.remove("active");
}

popupOverlay.addEventListener("click", function(event) {
    if (event.target === popupOverlay) {
        closePopup();
    }
});

// Like buttons
function likePost(button) {
    const countSpan = button.querySelector("span");
    let count = Number(countSpan.textContent);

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

    updateProfile();
}

function setupLikeButtons() {
    document.querySelectorAll(".like-btn").forEach(button => {
        if (button.dataset.ready === "true") return;

        button.dataset.ready = "true";

        button.addEventListener("click", function() {
            likePost(button);
        });
    });
}

// Trending page
function showTrending() {
    const feed = document.getElementById("feed");
    const trendingFeed = document.getElementById("trendingFeed");

    trendingFeed.innerHTML = "";

    const posts = Array.from(feed.querySelectorAll(".post"));

    posts.sort((a, b) => {
        const likesA = Number(a.querySelector(".like-btn span").textContent);
        const likesB = Number(b.querySelector(".like-btn span").textContent);
        return likesB - likesA;
    });

    posts.forEach(post => {
        trendingFeed.appendChild(post.cloneNode(true));
    });

    setupLikeButtons();
}

// Profile statistics
function updateProfile() {
    const posts = document.querySelectorAll("#feed .post");

    let totalLikes = 0;

    posts.forEach(post => {
        totalLikes += Number(
            post.querySelector(".like-btn span").textContent
        );
    });

    document.getElementById("postCount").textContent = posts.length;
    document.getElementById("likeCount").textContent = totalLikes;
}

// YouTube link checker
function getYouTubeId(url) {
    try {
        const link = new URL(url);
        const host = link.hostname.replace(/^www\./, "");

        if (host === "youtu.be") {
            return link.pathname.split("/")[1];
        }

        if (host === "youtube.com" || host === "m.youtube.com") {
            if (link.pathname === "/watch") {
                return link.searchParams.get("v");
            }

            const parts = link.pathname.split("/");

            if (["shorts", "embed"].includes(parts[1])) {
                return parts[2];
            }
        }
    } catch (error) {
        return null;
    }

    return null;
}

// Create a post
function addPost() {
    const name = document.getElementById("name").value.trim();
    const image = document.getElementById("image").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!name || !image || !caption) {
        alert("Please fill in all the boxes!");
        return;
    }

    let validURL;

    try {
        validURL = new URL(image);

        if (!["http:", "https:"].includes(validURL.protocol)) {
            throw new Error("Invalid URL");
        }
    } catch (error) {
        alert("Please enter a valid image or video URL.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";

    const heading = document.createElement("h2");
    heading.textContent = "🍴 " + name;

    let media;
    const youtubeId = getYouTubeId(image);

    if (youtubeId) {
        media = document.createElement("iframe");
        media.src = "https://www.youtube.com/embed/" + encodeURIComponent(youtubeId);
        media.title = "Food video";
        media.allowFullscreen = true;
    } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(image)) {
        media = document.createElement("video");
        media.src = image;
        media.controls = true;
        media.playsInline = true;
    } else {
        media = document.createElement("img");
        media.src = image;
        media.alt = name;
    }

    const description = document.createElement("p");
    description.textContent = caption;

    const rating = document.createElement("p");
    rating.className = "rating";
    rating.textContent = "⭐ New food discovery!";

    const button = document.createElement("button");
    button.className = "like-btn";
    button.innerHTML = '❤️ Like (<span>0</span>)';

    button.addEventListener("click", function() {
        likePost(button);
    });

    post.append(heading, media, description, rating, button);

    document.getElementById("feed").prepend(post);

    document.getElementById("name").value = "";
    document.getElementById("image").value = "";
    document.getElementById("caption").value = "";

    closePopup();
    updateProfile();

    showPage("home");
}

// Set everything up when the page loads
setupLikeButtons();
updateProfile();
