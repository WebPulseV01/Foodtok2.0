
/* FOODTOK - MAIN JAVASCRIPT */


/* SAVE AND LOAD WEBSITE DATA */

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveData() {
    try {
        localStorage.setItem("foodtokPosts", JSON.stringify(posts));
        localStorage.setItem("foodtokProfile", JSON.stringify(profile));
        localStorage.setItem("foodtokFollowing", JSON.stringify(following));
        localStorage.setItem("foodtokNotifications", JSON.stringify(notifications));
        localStorage.setItem("foodtokSettings", JSON.stringify(settings));
    } catch (error) {
        alert("Your browser could not save the latest changes.");
    }
}


/* SAMPLE POSTS */

const samplePosts = [
    {
        id: 1,
        name: "Delicious Pizza",
        caption: "Who doesn't love a cheesy pizza? 😋",
        category: "Pizza",
        media: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
        creator: "PizzaLover",
        likes: 24,
        liked: false,
        saved: false,
        comments: [],
        ingredients: "Pizza dough, tomato sauce, cheese",
        instructions: "Add toppings and bake until ready.",
        date: Date.now()
    },
    {
        id: 2,
        name: "Juicy Burger",
        caption: "This burger looks amazing!",
        category: "Burgers",
        media: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        creator: "BurgerFan",
        likes: 18,
        liked: false,
        saved: false,
        comments: [],
        ingredients: "Burger bun, patty, lettuce, tomato",
        instructions: "Cook the patty and assemble your burger.",
        date: Date.now() - 100
    },
    {
        id: 3,
        name: "Fresh Sushi",
        caption: "Sushi lovers, this one's for you!",
        category: "Sushi",
        media: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
        creator: "SushiStar",
        likes: 31,
        liked: false,
        saved: false,
        comments: [],
        ingredients: "Rice, seaweed and your favourite fillings",
        instructions: "Prepare the rice and carefully assemble.",
        date: Date.now() - 200
    },
    {
        id: 4,
        name: "Fluffy Pancakes",
        caption: "Perfect breakfast goals!",
        category: "Other",
        media: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800",
        creator: "BreakfastClub",
        likes: 15,
        liked: false,
        saved: false,
        comments: [],
        ingredients: "Flour, eggs, milk",
        instructions: "Mix ingredients and cook in a pan.",
        date: Date.now() - 300
    },
    {
        id: 5,
        name: "Sweet Donuts",
        caption: "A little sweetness never hurts!",
        category: "Desserts",
        media: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
        creator: "SweetTreats",
        likes: 27,
        liked: false,
        saved: false,
        comments: [],
        ingredients: "Flour, sugar, milk",
        instructions: "Prepare the dough and decorate.",
        date: Date.now() - 400
    },
    {
        id: 6,
        name: "Creamy Pasta",
        caption: "Pasta is always a good idea!",
        category: "Pasta",
        media: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
        creator: "PastaPal",
        likes: 19,
        liked: false,
        saved: false,
        comments: [],
        ingredients: "Pasta, sauce, cheese",
        instructions: "Cook pasta and mix with sauce.",
        date: Date.now() - 500
    }
];


let posts = loadData("foodtokPosts", samplePosts);

let profile = loadData("foodtokProfile", {
    name: "FoodTok User",
    bio: "Welcome to my food corner!",
    avatar: "👤"
});

let following = loadData("foodtokFollowing", []);

let notifications = loadData("foodtokNotifications", []);

let settings = loadData("foodtokSettings", {
    theme: "dark",
    notificationsEnabled: true
});

let currentCommentPost = null;


/* DAILY CHALLENGE */

const challenges = [
    "Share your favourite breakfast! 🥞",
    "Show us a colourful meal! 🌈",
    "Share a delicious dessert! 🍰",
    "Show us your favourite homemade food! 🍝",
    "Share a food you've never tried before! 🍜",
    "Show us your favourite snack! 🍓",
    "Share a creative food idea! 🍕"
];

function updateChallenge() {
    const day = Math.floor(Date.now() / 86400000);
    document.getElementById("dailyChallenge").textContent =
        challenges[day % challenges.length];
}


/* PAGE NAVIGATION */

function showPage(page, button) {

    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    const pageElement = document.getElementById(page + "Page");

    if (pageElement) {
        pageElement.classList.remove("hidden");
    }

    document.querySelectorAll(".nav-button").forEach(item => {
        item.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    if (page === "home") {
        renderPosts();
    }

    if (page === "trending") {
        renderTrending();
    }

    if (page === "saved") {
        renderSaved();
    }

    if (page === "leaderboard") {
        renderLeaderboard();
    }

    if (page === "notifications") {
        renderNotifications();
    }

    if (page === "profile") {
        renderProfile();
    }

    if (page === "settings") {
        loadSettings();
    }
}


/* FIND A POST */

function findPost(id) {
    return posts.find(post => post.id === Number(id));
}


/* CREATE POST HTML */

function createPostHTML(post) {

    const mediaURL = escapeHTML(post.media);

    let media = "";

    const youtube = getYouTubeId(post.media);

    if (youtube) {
        media = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtube)}" title="Food video" allowfullscreen></iframe>`;
    } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(post.media)) {
        media = `<video src="${mediaURL}" controls playsinline></video>`;
    } else {
        media = `<img src="${mediaURL}" alt="${escapeHTML(post.name)}" loading="lazy">`;
    }

    const recipe = post.ingredients || post.instructions
        ? `<details class="recipe">
            <summary>📖 View Recipe</summary>
            <h3>Ingredients</h3>
            <p>${escapeHTML(post.ingredients || "Not provided")}</p>
            <h3>Instructions</h3>
            <p>${escapeHTML(post.instructions || "Not provided")}</p>
           </details>`
        : "";

    return `
        <article class="post">

            <div class="creator">
                👤 ${escapeHTML(post.creator)}
            </div>

            <h2>🍴 ${escapeHTML(post.name)}</h2>

            ${media}

            <p>${escapeHTML(post.caption)}</p>

            <p class="creator">Category: ${escapeHTML(post.category)}</p>

            ${recipe}

            <div class="post-actions">

                <button class="${post.liked ? "liked" : ""}"
                    onclick="toggleLike(${post.id})">
                    ❤️ ${post.liked ? "Liked" : "Like"} (${post.likes})
                </button>

                <button class="${post.saved ? "saved" : ""}"
                    onclick="toggleSave(${post.id})">
                    🔖 ${post.saved ? "Saved" : "Save"}
                </button>

                <button onclick="openComments(${post.id})">
                    💬 Comments (${post.comments.length})
                </button>

                <button onclick="followCreator('${escapeHTML(post.creator)}')">
                    ${following.includes(post.creator) ? "✓ Following" : "➕ Follow"}
                </button>

            </div>

            <p class="creator">
                ❤️ ${post.likes} likes · 💬 ${post.comments.length} comments
            </p>

        </article>
    `;
}


/* BASIC TEXT SAFETY */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


/* RENDER HOME FEED */

function renderPosts() {

    const search = document.getElementById("searchInput").value.toLowerCase();

    const category = document.getElementById("categoryFilter").value;

    let filtered = posts.filter(post => {

        const matchesSearch =
            post.name.toLowerCase().includes(search) ||
            post.caption.toLowerCase().includes(search) ||
            post.creator.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || post.category === category;

        return matchesSearch && matchesCategory;
    });

    document.getElementById("feed").innerHTML =
        filtered.length
            ? filtered.map(createPostHTML).join("")
            : "<p>No posts found. Try another search!</p>";

    renderFeatured();
}


/* TRENDING */

function renderTrending() {

    const sorted = [...posts].sort((a, b) => b.likes - a.likes);

    document.getElementById("trendingFeed").innerHTML =
        sorted.map(createPostHTML).join("");
}


/* SAVED POSTS */

function renderSaved() {

    const savedPosts = posts.filter(post => post.saved);

    document.getElementById("savedFeed").innerHTML =
        savedPosts.length
            ? savedPosts.map(createPostHTML).join("")
            : "<p>You haven't saved any posts yet.</p>";
}


/* FEATURED POST */

function renderFeatured() {

    const featured = [...posts].sort((a, b) => b.likes - a.likes)[0];

    document.getElementById("featuredPost").innerHTML =
        featured ? createPostHTML(featured) : "No posts yet!";
}


/* LIKE AND UNLIKE */

function toggleLike(id) {

    const post = findPost(id);

    if (!post) return;

    post.liked = !post.liked;

    post.likes += post.liked ? 1 : -1;

    if (post.liked && post.creator !== profile.name) {
        addNotification("You liked " + post.creator + "'s post.");
    }

    saveData();
    refreshCurrentPage();
}


/* SAVE AND UNSAVE */

function toggleSave(id) {

    const post = findPost(id);

    if (!post) return;

    post.saved = !post.saved;

    saveData();
    refreshCurrentPage();
}


/* COMMENTS */

function openComments(id) {

    currentCommentPost = id;

    const post = findPost(id);

    if (!post) return;

    document.getElementById("commentsContent").innerHTML =
        post.comments.length
            ? post.comments.map(comment =>
                `<div class="notification-item">
                    <strong>${escapeHTML(comment.author)}</strong>
                    <p>${escapeHTML(comment.text)}</p>
                </div>`
            ).join("")
            : "<p>No comments yet. Start the conversation!</p>";

    document.getElementById("commentsOverlay").classList.add("active");
}


function closeComments() {
    document.getElementById("commentsOverlay").classList.remove("active");
}


function commentsOverlayClick(event) {
    if (event.target.id === "commentsOverlay") {
        closeComments();
    }
}


function addComment(event) {

    event.preventDefault();

    const post = findPost(currentCommentPost);

    if (!post) return;

    const input = document.getElementById("commentInput");

    const text = input.value.trim();

    if (!text) return;

    post.comments.push({
        author: profile.name,
        text: text
    });

    if (post.creator !== profile.name) {
        addNotification(profile.name + " commented on your post.");
    }

    input.value = "";

    saveData();

    openComments(currentCommentPost);

    refreshCurrentPage();
}


/* FOLLOW CREATORS */

function followCreator(name) {

    if (name === profile.name) {
        alert("That's your own profile!");
        return;
    }

    if (following.includes(name)) {

        following = following.filter(user => user !== name);

    } else {

        following.push(name);

        addNotification("You followed " + name + ".");

    }

    saveData();
    refreshCurrentPage();
}


/* LEADERBOARD */

function renderLeaderboard() {

    const creators = {};

    posts.forEach(post => {

        if (!creators[post.creator]) {
            creators[post.creator] = 0;
        }

        creators[post.creator] += post.likes;

    });

    const sorted = Object.entries(creators)
        .sort((a, b) => b[1] - a[1]);

    document.getElementById("leaderboard").innerHTML =
        sorted.map((creator, index) => `
            <div class="leaderboard-item">
                <strong>${index + 1}. ${escapeHTML(creator[0])}</strong>
                <span>❤️ ${creator[1]} likes</span>
            </div>
        `).join("");
}


/* PROFILE */

function renderProfile() {

    const ownPosts = posts.filter(post => post.creator === profile.name);

    const totalLikes = ownPosts.reduce(
        (total, post) => total + post.likes, 0
    );

    document.getElementById("profileAvatar").textContent = profile.avatar;
    document.getElementById("profileName").textContent = profile.name;
    document.getElementById("profileBio").textContent = profile.bio;

    document.getElementById("postCount").textContent = ownPosts.length;
    document.getElementById("likeCount").textContent = totalLikes;
    document.getElementById("followingCount").textContent = following.length;

    document.getElementById("followerCount").textContent =
        posts.filter(post => following.includes(post.creator)).length;

    document.getElementById("myPosts").innerHTML =
        ownPosts.length
            ? ownPosts.map(createPostHTML).join("")
            : "<p>You haven't shared a post yet!</p>";
}


/* PROFILE EDITING */

function saveProfile() {

    profile.name =
        document.getElementById("editName").value.trim() || "FoodTok User";

    profile.bio =
        document.getElementById("editBio").value.trim() || "Welcome to my food corner!";

    profile.avatar =
        document.getElementById("editAvatar").value;

    saveData();

    renderProfile();

    alert("Your profile has been updated!");

}


/* NOTIFICATIONS */

function addNotification(message) {

    if (!settings.notificationsEnabled) return;

    notifications.unshift({
        message: message,
        date: new Date().toLocaleString(),
        read: false
    });

    notifications = notifications.slice(0, 50);

    saveData();

    updateNotificationBadge();
}


function renderNotifications() {

    document.getElementById("notificationsList").innerHTML =
        notifications.length
            ? notifications.map(note => `
                <div class="notification-item">
                    ${note.read ? "📩" : "🔔"}
                    ${escapeHTML(note.message)}
                    <p class="creator">${escapeHTML(note.date)}</p>
                </div>
            `).join("")
            : "<p>No notifications yet.</p>";
}


function clearNotifications() {

    notifications.forEach(note => {
        note.read = true;
    });

    saveData();

    renderNotifications();
    updateNotificationBadge();
}


function updateNotificationBadge() {

    const unread = notifications.filter(note => !note.read).length;

    document.getElementById("notificationBadge").textContent =
        unread ? "(" + unread + ")" : "";

}


/* SETTINGS */

function loadSettings() {

    document.getElementById("editName").value = profile.name;
    document.getElementById("editBio").value = profile.bio;
    document.getElementById("editAvatar").value = profile.avatar;

    document.getElementById("themeSelect").value = settings.theme;

    document.getElementById("notificationsEnabled").checked =
        settings.notificationsEnabled;

}


function changeTheme() {

    const theme = document.getElementById("themeSelect").value;

    document.body.classList.remove("light-theme", "purple-theme");

    if (theme === "light") {
        document.body.classList.add("light-theme");
    }

    if (theme === "purple") {
        document.body.classList.add("purple-theme");
    }

}


function saveSettings() {

    settings.theme = document.getElementById("themeSelect").value;

    settings.notificationsEnabled =
        document.getElementById("notificationsEnabled").checked;

    changeTheme();

    saveData();

    alert("Settings saved!");

}


/* ADD NEW POSTS */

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

            if (["shorts", "embed", "live"].includes(parts[1])) {
                return parts[2] || null;
            }
        }

    } catch (error) {
        return null;
    }

    return null;
}


function addPost(event) {

    event.preventDefault();

    const name = document.getElementById("foodName").value.trim();
    const media = document.getElementById("imageURL").value.trim();
    const caption = document.getElementById("caption").value.trim();

    const category = document.getElementById("postCategory").value;

    const ingredients = document.getElementById("ingredients").value.trim();

    const instructions = document.getElementById("instructions").value.trim();

    let url;

    try {

        url = new URL(media);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid URL");
        }

    } catch (error) {

        alert("Please enter a valid image or video URL.");
        return;

    }

    if (!name || !caption) {
        alert("Please complete the required boxes.");
        return;
    }

    const youtubeId = getYouTubeId(url.href);

    const isVideo =
        youtubeId || /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.href);

    const isImage =
        /\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(url.href);

    if (!isVideo && !isImage) {
        alert("Please use an image URL, direct video URL or YouTube link.");
        return;
    }

    const post = {
        id: Date.now(),
        name: name,
        caption: caption,
        category: category,
        media: url.href,
        creator: profile.name,
        likes: 0,
        liked: false,
        saved: false,
        comments: [],
        ingredients: ingredients,
        instructions: instructions,
        date: Date.now()
    };

    posts.unshift(post);

    saveData();

    document.getElementById("postForm").reset();

    closePopup();

    const homeButton = document.querySelectorAll(".nav-button")[0];

    showPage("home", homeButton);

    alert("Your food post has been shared!");

}


/* REFRESH CURRENT PAGE */

function refreshCurrentPage() {

    const visiblePage = [...document.querySelectorAll(".page")]
        .find(page => !page.classList.contains("hidden"));

    if (!visiblePage) return;

    const pageName = visiblePage.id.replace("Page", "");

    if (pageName === "home") renderPosts();
    if (pageName === "trending") renderTrending();
    if (pageName === "saved") renderSaved();
    if (pageName === "leaderboard") renderLeaderboard();
    if (pageName === "profile") renderProfile();

}


/* ESCAPE KEY CLOSES POPUPS */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closePopup();
        closeComments();
    }

});


/* START WEBSITE */

function startFoodTok() {

    updateChallenge();

    renderPosts();

    renderFeatured();

    updateNotificationBadge();

    loadSettings();

    changeTheme();

    renderProfile();

}

startFoodTok();

