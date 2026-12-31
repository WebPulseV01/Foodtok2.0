let nextOrder = Date.now();

// OPEN AND CLOSE THE POP-UP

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

// CLOSE POP-UP WITH ESCAPE KEY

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
    } else {
        const buttons = document.querySelectorAll(".nav-button");
        buttons[0].classList.add("active");
    }

    const heading = document.querySelector("#homePage > h2");

    if (page === "trending") {
        heading.textContent = "🔥 Trending Food Posts";
    } else {
        heading.textContent = "🍕 Your Food Feed";
    }
}


// LIKE AND UNLIKE POSTS

function likePost(button) {
    const post = button.closest(".post");
    const countSpan = button.querySelector("span");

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


// SORT POSTS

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


// ADD A NEW POST

function addPost(event) {
    event.preventDefault();

    const name = document.getElementById("foodName").value.trim();
    const imageURL = document.getElementById("imageURL").value.trim();
    const caption = document.getElementById("caption").value.trim();

    if (!name || !imageURL || !caption) {
        alert("Please fill in all the boxes!");
        return;
    }

    // Check that the link is a valid web address
    let validURL;

    try {
        validURL = new URL(imageURL);

        if (!["http:", "https:"].includes(validURL.protocol)) {
            throw new Error("Invalid image URL");
        }
    } catch (error) {
        alert("Please enter a valid image URL.");
        return;
    }

    const post = document.createElement("article");
    post.className = "post";
    post.dataset.likes = "0";
    post.dataset.order = nextOrder++;

    const heading = document.createElement("h2");
    heading.textContent = "🍴 " + name;

    const image = document.createElement("img");
    image.src = validURL.href;
    image.alt = name;

    image.onerror = function() {
        image.alt = "Image could not be loaded. Check the image URL.";
    };

    const description = document.createElement("p");
    description.textContent = caption;

    const likeButton = document.createElement("button");
    likeButton.className = "like-button";
    likeButton.innerHTML = '❤️ Like (<span>0</span>)';

    likeButton.onclick = function() {
        likePost(likeButton);
    };

    post.append(heading, image, description, likeButton);

    document.getElementById("feed").prepend(post);

    // Clear the form
    document.getElementById("postForm").reset();

    // Close the pop-up
    closePopup();

    // Return to Home so the new post is visible
    const homeButton = document.querySelectorAll(".nav-button")[0];
    showPage("home", homeButton);

    updateProfile();
}


// UPDATE PROFILE NUMBERS

function updateProfile() {
    const posts = document.querySelectorAll("#feed .post");

    let totalLikes = 0;

    posts.forEach(function(post) {
        totalLikes += Number(post.dataset.likes);
    });

    document.getElementById("postCount").textContent = posts.length;
    document.getElementById("likeCount").textContent = totalLikes;
}


// SET INITIAL PROFILE NUMBERS

updateProfile();
