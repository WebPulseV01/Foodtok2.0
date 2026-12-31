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

    const selectedPage = document.getElementById(page + "Page");

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    if (page === "trending") updateTrending();
    if (page === "leaderboard") updateLeaderboard();
    if (page === "saved") updateSaved();
    if (page === "notifications") updateNotifications();
    if (page === "profile") updateProfile();
}

// CREATE POST POPUP
function openPopup() {
    document.getElementById("popupOverlay").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("popupOverlay").classList.add("hidden");
}

function overlayClick(event) {
    if (event.target.id === "popupOverlay") closePopup();
}

// LIKE POSTS
function likePost(button) {
    const post = button.closest(".post");
    const likes = Number(post.dataset.likes);

    if (button.dataset.liked === "true") {
        post.dataset.likes = likes - 1;
        button.dataset.liked = "false";
    } else {
        post.dataset.likes = likes + 1;
        button.dataset.liked = "true";
        notifications.unshift("You liked " + post.querySelector("h3").textContent);
    }

    button.textContent = "❤️ Like " + post.dataset.likes;
    saveData();
    updateProfile();
    updateLeaderboard();
}

// SAVE POSTS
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

    const posts = [...document.querySelectorAll("#feed .post")];

    posts.sort((a, b) => Number(b.dataset.likes) - Number(a.dataset.likes));

    posts.forEach(post => target.appendChild(post.cloneNode(true)));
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
            item.textContent = `${index + 1}. ${name} — ❤️ ${likes} likes`;
            target.appendChild(item);
        });
}

// SAVED POSTS
function updateSaved() {
    const target = document.getElementById("savedPosts");
    target.innerHTML = "";

    savedIds.forEach(id => {
        const original = document.querySelector(`#feed .post[data-id="${id}"]`);

        if (original) {
            const copy = original.cloneNode(true);
            copy.querySelectorAll(".like-button, .save-button").forEach(button => button.remove());

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove from saved";
            removeButton.onclick = () => {
                savedIds = savedIds.filter(savedId => savedId !== id);
                saveData();
                updateSaved();
            };

            copy.appendChild(removeButton);
            target.appendChild(copy);
        }
    });

    if (!target.children.length) {
        target.textContent = "You haven't saved any posts yet.";
    }
}

// NOTIFICATIONS
function updateNotifications() {
    const target = document.getElementById("notificationList");
    target.innerHTML = "";

    if (!notifications.length) {
        target.textContent = "No notifications yet. Try liking or saving a post!";
        return;
    }

    notifications.forEach(message => {
        const item = document.createElement("p");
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

    let totalLikes = 0;
    posts.forEach(post => totalLikes += Number(post.dataset.likes));

    document.getElementById("likeCount").textContent = totalLikes;
}

// SEARCH
function searchPosts() {
    const query = document.getElementById("searchInput").value.toLowerCase();

    document.querySelectorAll("#feed .post").forEach(post => {
        post.style.display = post.textContent.toLowerCase().includes(query)
            ? ""
            : "none";
    });
}

// CREATE NEW POST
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
    post.dataset.order = Date.now();

    post.innerHTML = `
        <h3></h3>
        <p>By You</p>
        <img>
        <p class="post-caption"></p>
        <button class="like-button">❤️ Like 0</button>
        <button class="save-button">🔖 Save</button>
    `;

    post.querySelector("h3").textContent = name;
    post.querySelector("img").src = url;
    post.querySelector(".post-caption").textContent = caption;

    document.getElementById("feed").prepend(post);

    this.reset();
    closePopup();
    showPage("home");
    updateProfile();
});

// BUTTON CLICK EVENTS
document.addEventListener("click", function(event) {
    const navButton = event.target.closest(".nav-button");

    if (navButton) {
        showPage(navButton.dataset.page);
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

// INITIALISE
updateProfile();
updateLeaderboard();
updateSaved();
```
