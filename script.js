
document.addEventListener("DOMContentLoaded", function () {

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
            alert("Page not found: " + page);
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
    window.openPopup = function () {
        document.getElementById("popupOverlay").classList.remove("hidden");
    };

    window.closePopup = function () {
        document.getElementById("popupOverlay").classList.add("hidden");
    };

    window.overlayClick = function (event) {
        if (event.target.id === "popupOverlay") window.closePopup();
    };

    // LIKE BUTTON
    function likePost(button) {
        const post = button.closest(".post");
        if (!post) return;

        let likes = Number(post.dataset.likes) || 0;
        const isLiked = button.dataset.liked === "true";

        if (isLiked) {
            likes = Math.max(0, likes - 1);
            button.dataset.liked = "false";
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        } else {
            likes++;
            button.dataset.liked = "true";
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            const heading = post.querySelector("h3");
            notifications.unshift("You liked " + (heading ? heading.textContent : "a post"));
        }

        post.dataset.likes = likes;
        button.textContent = "❤️ Like " + likes;

        saveData();
        updateProfile();
        updateLeaderboard();
    }

    // SAVE BUTTON
    function toggleSave(button) {
        const post = button.closest(".post");
        if (!post) return;

        const id = post.dataset.id;
        if (!id) return;

        const isSaved = savedIds.includes(id);

        if (isSaved) {
            savedIds = savedIds.filter(item => item !== id);
            button.textContent = "🔖 Save";
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        } else {
            savedIds.push(id);
            button.textContent = "✅ Saved";
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            const heading = post.querySelector("h3");
            notifications.unshift("You saved " + (heading ? heading.textContent : "a post"));
        }

        saveData();
        updateSaved();
    }

    // RESTORE BUTTON STATES
    function restoreButtonStates(container) {
        container.querySelectorAll(".post").forEach(post => {
            const like = post.querySelector(".like-button");
            const save = post.querySelector(".save-button");

            if (like && like.dataset.liked === "true") {
                like.classList.add("active");
                like.setAttribute("aria-pressed", "true");
            }

            if (save && savedIds.includes(post.dataset.id)) {
                save.textContent = "✅ Saved";
                save.classList.add("active");
                save.setAttribute("aria-pressed", "true");
            }
        });
    }

    // TRENDING
    function updateTrending() {
        const target = document.getElementById("trendingFeed");
        target.innerHTML = "";

        [...document.querySelectorAll("#feed .post")]
            .sort((a, b) => Number(b.dataset.likes) - Number(a.dataset.likes))
            .forEach(post => target.appendChild(post.cloneNode(true)));

        restoreButtonStates(target);
    }

    // LEADERBOARD
    function updateLeaderboard() {
        const target = document.getElementById("leaderboardList");
        target.innerHTML = "";

        const creators = {};

        document.querySelectorAll("#feed .post").forEach(post => {
            const name = post.dataset.author;
            creators[name] = (creators[name] || 0) + Number(post.dataset.likes);
        });

        Object.entries(creators)
            .sort((a, b) => b[1] - a[1])
            .forEach(([name, likes], index) => {
                const item = document.createElement("div");
                item.className = "leaderboard-item";
                item.textContent = `🏆 ${index + 1}. ${name} — ❤️ ${likes} likes`;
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

            if (!original) return;

            const copy = original.cloneNode(true);
            copy.querySelectorAll(".like-button, .save-button").forEach(button => button.remove());

            const remove = document.createElement("button");
            remove.className = "save-button";
            remove.textContent = "Remove saved post";

            remove.addEventListener("click", () => {
                savedIds = savedIds.filter(item => item !== id);
                saveData();
                updateSaved();

                const originalSave = [...document.querySelectorAll("#feed .post")]
                    .find(post => post.dataset.id === id);

                if (originalSave) {
                    const button = originalSave.querySelector(".save-button");
                    if (button) {
                        button.textContent = "🔖 Save";
                        button.classList.remove("active");
                        button.setAttribute("aria-pressed", "false");
                    }
                }
            });

            copy.appendChild(remove);
            target.appendChild(copy);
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
            target.textContent = "No notifications yet. Like or save a post!";
            return;
        }

        notifications.forEach(message => {
            const item = document.createElement("div");
            item.className = "notification-item";
            item.textContent = "🔔 " + message;
            target.appendChild(item);
        });
    }

    window.clearNotifications = function () {
        notifications = [];
        saveData();
        updateNotifications();
    };

    // PROFILE
    function updateProfile() {
        const posts = document.querySelectorAll("#feed .post");
        const postCount = document.getElementById("postCount");
        const likeCount = document.getElementById("likeCount");

        if (postCount) postCount.textContent = posts.length;

        let total = 0;
        posts.forEach(post => total += Number(post.dataset.likes) || 0);

        if (likeCount) likeCount.textContent = total;
    }

    // SEARCH
    window.searchPosts = function () {
        const input = document.getElementById("searchInput");
        const query = input.value.toLowerCase();

        document.querySelectorAll("#feed .post").forEach(post => {
            post.style.display = post.textContent.toLowerCase().includes(query) ? "" : "none";
        });
    };

    // CREATE POST
    const form = document.getElementById("postForm");

    if (form) {
        form.addEventListener("submit", function (event) {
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
            like.dataset.liked = "false";
            like.setAttribute("aria-pressed", "false");
            like.textContent = "❤️ Like 0";

            const save = document.createElement("button");
            save.className = "save-button";
            save.setAttribute("aria-pressed", "false");
            save.textContent = "🔖 Save";

            post.append(heading, author, image, description, like, save);
            document.getElementById("feed").prepend(post);

            form.reset();
            window.closePopup();
            showPage("home");

            updateProfile();
            updateLeaderboard();
        });
    }

    // CONNECT BUTTONS
    document.addEventListener("click", function (event) {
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

    // INITIAL SETUP
    document.querySelectorAll("#feed .post").forEach(post => {
        const like = post.querySelector(".like-button");
        const save = post.querySelector(".save-button");

        if (like) {
            like.dataset.liked = like.dataset.liked || "false";

            if (like.dataset.liked === "true") {
                like.classList.add("active");
            }
        }

        if (save && savedIds.includes(post.dataset.id)) {
            save.textContent = "✅ Saved";
            save.classList.add("active");
            save.setAttribute("aria-pressed", "true");
        }
    });

    updateProfile();
    updateLeaderboard();
    updateSaved();

});
