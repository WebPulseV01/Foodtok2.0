
let nextOrder = Date.now();

let savedIds = JSON.parse(localStorage.getItem("foodtokSaved") || "[]");
let notifications = JSON.parse(localStorage.getItem("foodtokNotifications") || "[]");

function saveData() {
    localStorage.setItem("foodtokSaved", JSON.stringify(savedIds));
    localStorage.setItem("foodtokNotifications", JSON.stringify(notifications));
}

function openPopup() {
    document.getElementById("popupOverlay").classList.add("active");
}

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("active");
}

function overlayClick(event) {
    if (event.target.id === "popupOverlay") closePopup();
}


// NAVIGATION

function showPage(page, clickedButton) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    const selectedPage = document.getElementById(page + "Page");

    if (selectedPage) selectedPage.classList.remove("hidden");

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.remove("active");
    });

    if (clickedButton) clickedButton.classList.add("active");

    if (page === "trending") {
        document.getElementById("feedTitle").textContent = "🔥 Trending Food Posts";
        sortFeed("trending");
    }

    if (page === "home") {
        document.getElementById("feedTitle").textContent = "🍴 Your Food Feed";
        sortFeed("home");
        updateFeatured();
    }

    if (page === "leaderboard") updateLeaderboard();
    if (page === "saved") updateSaved();
    if (page === "notifications") updateNotifications();
    if (page === "profile") updateProfile();
}


// LIKE POSTS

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

        notifications.unshift("❤️ You liked " + post.querySelector("h2").textContent);
        saveData();
    }

    post.dataset.likes = count;
    button.innerHTML = liked
        ? `❤️ Like (<span>${count}</span>)`
        : `❤️ Liked (<span>${count}</span>)`;

    updateProfile();
    updateFeatured();
    updateLeaderboard();
}


// SAVE POSTS

function toggleSave(button) {
    const post = button.closest(".post");
    if (!post) return;

    const id = post.dataset.id;

    if (savedIds.includes(id)) {
        savedIds = savedIds.filter(savedId => savedId !== id);
        button.textContent = "🔖 Save";
        button.classList.remove("saved");
    } else {
        savedIds.push(id);
        button.textContent = "🔖 Saved";
        button.classList.add("saved");
        notifications.unshift("🔖 You saved " + post.querySelector("h2").textContent);
    }

    saveData();
    updateSaved();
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


// SEARCH POSTS

function searchPosts() {
    const search = document.getElementById("searchInput").value.toLowerCase();

    document.querySelectorAll("#feed .post").forEach(post => {
        const text = post.textContent.toLowerCase();
        post.style.display = text.includes(search) ? "" : "none";
    });
}


// FEATURED POST

function updateFeatured() {
    const posts = Array.from(document.querySelectorAll("#feed .post"));

    if (!posts.length) return;

    const featured = posts.reduce((best, post) =>
        Number(post.dataset.likes) > Number(best.dataset.likes) ? post : best
    );

    const container = document.getElementById("featuredPost");
    container.innerHTML = "";

    const card = featured.cloneNode(true);
    card.querySelectorAll("button").forEach(button => button.remove());

    container.appendChild(card);
}


// LEADERBOARD

function updateLeaderboard() {
    const scores = {};

    document.querySelectorAll("#feed .post").forEach(post => {
        const author = post.dataset.author || "Unknown";
        scores[author] = (scores[author] || 0) + Number(post.dataset.likes);
    });

    const ranking = Object.entries(scores)
        .sort((a, b) => b[1] - a[1]);

    const container = document.getElementById("leaderboardList");
    container.innerHTML = "";

    if (!ranking.length) {
        container.innerHTML = '<p class="empty-message">No creators yet.</p>';
        return;
    }

    ranking.forEach(([name, likes], index) => {
        const item = document.createElement("div");
        item.className = "leaderboard-item";
        item.textContent = `${index + 1}. 🏆 ${name} — ${likes} likes`;
        container.appendChild(item);
    });
}


// SAVED POSTS

function updateSaved() {
    const container = document.getElementById("savedPosts");
    container.innerHTML = "";

    const posts = Array.from(document.querySelectorAll("#feed .post"))
        .filter(post => savedIds.includes(post.dataset.id));

    if (!posts.length) {
        container.innerHTML = '<p class="empty-message">You have not saved any posts yet. Press 🔖 Save on a food post to see it here!</p>';
        return;
    }

    posts.forEach(post => {
        const copy = post.cloneNode(true);
        const buttons = copy.querySelectorAll("button");

        buttons.forEach(button => {
            if (button.classList.contains("like-button")) {
                button.remove();
            }

            if (button.classList.contains("save-button")) {
                button.textContent = "Remove saved post";
                button.addEventListener("click", function () {
                    savedIds = savedIds.filter(id => id !== post.dataset.id);
                    saveData();
                    updateSaved();
                    document.querySelectorAll("#feed .post").forEach(original => {
                        if (original.dataset.id === post.dataset.id) {
                            const saveButton = original.querySelector(".save-button");
                            saveButton.textContent = "🔖 Save";
                            saveButton.classList.remove("saved");
                        }
                    });
                });
            }
        });

        container.appendChild(copy);
    });
}


// NOTIFICATIONS

function updateNotifications() {
    const container = document.getElementById("notificationList");
    container.innerHTML = "";

    if (!notifications.length) {
        container.innerHTML = '<p class="empty-message">No activity yet. Try liking or saving a post!</p>';
        return;
    }

    notifications.forEach(message => {
        const item = document.createElement("div");
        item.className = "notification-item";
        item.textContent = message;
        container.appendChild(item);
    });
}

function clearNotifications() {
    notifications = [];
    saveData();
    updateNotifications();
}


// PROFILE

function updateProfile() {
    const posts = document.querySelectorAll("#feed .post");
    let totalLikes = 0;

    posts.forEach(post => {
        totalLikes += Number(post.dataset.likes);
    });

    document.getElementById("postCount").textContent = posts.length;
    document.getElementById("likeCount").textContent = totalLikes;
}


// YOUTUBE VIDEO DETECTION

function getYouTubeId(url) {
    try {
        const link = new URL(url);
        const host = link.hostname.replace(/^www\./, "");

        if (host === "youtu.be") {
            return link.pathname.split("/")[1] || null;
        }

        if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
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


// CREATE NEW POST

function addPost(event) {
    event.preventDefault();

    const name = document.getElementById("foodName").value.trim();
    const mediaURL = document.getElementById("imageURL").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!name || !mediaURL || !caption) return;

    let url;

    try {
        url = new URL(mediaURL);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch (error) {
        alert("Please enter a valid image or video URL.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";
    post.dataset.id = "post-" + nextOrder;
    post.dataset.author = "You";
    post.dataset.likes = "0";
    post.dataset.order = nextOrder++;

    const heading = document.createElement("h2");
    heading.textContent = "🍴 " + name;

    const creator = document.createElement("p");
    creator.className = "creator";
    creator.textContent = "Posted by You";

    const youtubeId = getYouTubeId(url.href);
    let media;

    if (youtubeId) {
        media = document.createElement("iframe");
        media.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(youtubeId);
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

    const saveButton = document.createElement("button");
    saveButton.className = "save-button";
    saveButton.textContent = "🔖 Save";

    post.append(heading, creator, media, description, likeButton, saveButton);

    document.getElementById("feed").prepend(post);
    document.getElementById("postForm").reset();

    closePopup();
    showPage("home", document.querySelector('[data-page="home"]'));

    updateProfile();
    updateFeatured();
}


// BUTTON EVENT HANDLING

document.addEventListener("click", function (event) {
    const navButton = event.target.closest(".nav-button");

    if (navButton) {
        showPage(navButton.dataset.page, navButton);
        return;
    }

    const likeButton = event.target.closest(".like-button");

    if (likeButton) {
        likePost(likeButton);
        return;
    }

    const saveButton = event.target.closest(".save-button");

    if (saveButton) {
        toggleSave(saveButton);
    }
});


// START WEBSITE

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("postForm").addEventListener("submit", addPost);

    document.querySelectorAll("#feed .post").forEach(post => {
        const button = post.querySelector(".save-button");

        if (savedIds.includes(post.dataset.id)) {
            button.textContent = "🔖 Saved";
            button.classList.add("saved");
        }
    });

    updateProfile();
    updateFeatured();
    updateLeaderboard();
    updateSaved();
});
