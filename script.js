```javascript
let savedIds = JSON.parse(localStorage.getItem("foodtokSaved") || "[]");
let notifications = JSON.parse(localStorage.getItem("foodtokNotifications") || "[]");

function saveData() {
    localStorage.setItem("foodtokSaved", JSON.stringify(savedIds));
    localStorage.setItem("foodtokNotifications", JSON.stringify(notifications));
}

// NAVIGATION
function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    const selected = document.getElementById(page + "Page");

    if (!selected) {
        console.error("Page not found:", page + "Page");
        return;
    }

    selected.classList.remove("hidden");

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    if (page === "trending") updateTrending();
    if (page === "leaderboard") updateLeaderboard();
    if (page === "saved") updateSaved();
    if (page === "notifications") updateNotifications();
    if (page === "profile") updateProfile();
}

// POPUP
function openPopup() {
    document.getElementById("popupOverlay").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("popupOverlay").classList.add("hidden");
}

function overlayClick(event) {
    if (event.target.id === "popupOverlay") closePopup();
}

// LIKES
function likePost(button) {
    const post = button.closest(".post");
    let likes = Number(post.dataset.likes);

    if (button.dataset.liked === "true") {
        likes--;
        button.dataset.liked = "false";
    } else {
        likes++;
        button.dataset.liked = "true";
        notifications.unshift("You liked " + post.querySelector("h3").textContent);
    }

    post.dataset.likes = likes;
    button.textContent = "❤️ Like " + likes;
    saveData();
    updateProfile();
}

// SAVING
function toggleSave(button) {
    const post = button.closest(".post");
    const id = post.dataset.id;

    if (savedIds.includes(id)) {
        savedIds = savedIds.filter(savedId => savedId !== id);
        button.textContent = "🔖 Save";
    } else {
        savedIds.push(id);
        button.textContent = "✅ Saved";
        notifications.unshift("You saved " + post.querySelector("h3").textContent);
    }

    saveData();
    updateSaved();
}

// TRENDING
function updateTrending() {
    const target = document.getElementById("trendingFeed");
    target.innerHTML = "";

    [...document.querySelectorAll("#feed .post")]
        .sort((a, b) => Number(b.dataset.likes) - Number(a.dataset.likes))
        .forEach(post => target.appendChild(post.cloneNode(true)));
}

// LEADERBOARD
function updateLeaderboard() {
    const target = document.getElementById("leaderboardList");
    target.innerHTML = "";

    const creators = {};

    document.querySelectorAll("#feed .post").forEach(post => {
        const author = post.dataset.author;
        creators[author] = (creators[author] || 0) + Number(post.dataset.likes);
    });

    Object.entries(creators)
        .sort((a, b) => b[1] - a[1])
        .forEach(([name, likes], index) => {
            const item = document.createElement("div");
            item.className = "leaderboard-item";
            item.textContent = `🏆 ${index + 1}. ${name} — ${likes} likes`;
            target.appendChild(item);
        });
}

// SAVED POSTS
function updateSaved() {
    const target = document.getElementById("savedPosts");
    target.innerHTML = "";

    savedIds.forEach(id => {
        const original = [...document.querySelectorAll("#feed .post")]
            .find(post => post.dataset.id === id);

        if (original) {
            const copy = original.cloneNode(true);
            copy.querySelectorAll("button").forEach(button => button.remove());

            const remove = document.createElement("button");
            remove.textContent = "Remove saved post";
            remove.className = "save-button";
            remove.onclick = () => {
                savedIds = savedIds.filter(savedId => savedId !== id);
                saveData();
                updateSaved();
            };

            copy.appendChild(remove);
            target.appendChild(copy);
        }
    });

    if (!target.children.length) {
        target.textContent = "No saved posts yet. Save something from Home!";
    }
}

// NOTIFICATIONS
function updateNotifications() {
    const target = document.getElementById("notificationList");
    target.innerHTML = "";

    if (!notifications.length) {
        target.textContent = "No notifications yet!";
        return;
    }

    notifications.forEach(message => {
        const item = document.createElement("div");
        item.className = "notification-item";
        item.textContent = "🔔 " + message;
        target.appendChild(item);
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
    document.getElementById("postCount").textContent = posts.length;

    let total = 0;
    posts.forEach(post => total += Number(post.dataset.likes));

    document.getElementById("likeCount").textContent = total;
}

// SEARCH
function searchPosts() {
    const query = document.getElementById("searchInput").value.toLowerCase();

    document.querySelectorAll("#feed .post").forEach(post => {
        post.style.display = post.textContent.toLowerCase().includes(query) ? "" : "none";
    });
}

// CREATE POST
document.getElementById("postForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("foodName").value;
    const url = document.getElementById("imageURL").value;
    const caption = document.getElementById("caption").value;

    const post = document.createElement("article");
    post.className = "post";
    post.dataset.id = "post-" + Date.now();
    post.dataset.author = "You";
    post.dataset.likes = "0";

    const heading = document.createElement("h3");
    heading.textContent = name;

    const author = document.createElement("p");
    author.textContent = "By You";

    const image = document.createElement("img");
    image.src = url;
    image.alt = name;

    const description = document.createElement("p");
    description.textContent = caption;

    const like = document.createElement("button");
    like.className = "like-button";
    like.textContent = "❤️ Like 0";

    const save = document.createElement("button");
    save.className = "save-button";
    save.textContent = "🔖 Save";

    post.append(heading, author, image, description, like, save);
    document.getElementById("feed").prepend(post);

    this.reset();
    closePopup();
    showPage("home");
    updateProfile();
});

// ALL BUTTON CLICKS
document.addEventListener("click", function(event) {
    const nav = event.target.closest(".nav-button");
    if (nav) {
        showPage(nav.dataset.page);
        return;
    }

    const like = event.target.closest(".like-button");
    if (like) {
        likePost(like);
        return;
    }

    const save = event.target.closest(".save-button");
    if (save) {
        toggleSave(save);
    }
});

// STARTUP
document.addEventListener("DOMContentLoaded", function() {
    updateProfile();
    updateLeaderboard();
    updateSaved();

    document.querySelectorAll("#feed .post").forEach(post => {
        const button = post.querySelector(".save-button");
        if (button && savedIds.includes(post.dataset.id)) {
            button.textContent = "✅ Saved";
        }
    });
});
```
