
function likePost(button) {
    let span = button.querySelector("span");
    let count = Number(span.textContent);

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
}

// Find the ID of a YouTube video
function getYouTubeId(url) {
    try {
        let link = new URL(url);
        let host = link.hostname.replace(/^www\./, "");

        if (host === "youtu.be") {
            return link.pathname.split("/")[1];
        }

        if (host === "youtube.com" || host === "m.youtube.com") {
            if (link.pathname === "/watch") {
                return link.searchParams.get("v");
            }

            let parts = link.pathname.split("/");

            if (["shorts", "embed"].includes(parts[1])) {
                return parts[2];
            }
        }
    } catch (error) {
        return null;
    }

    return null;
}

// Add a new food post
function addPost() {
    let name = document.getElementById("name").value.trim();
    let image = document.getElementById("image").value.trim();
    let caption = document.getElementById("caption").value.trim();

    if (!name || !image || !caption) {
        alert("Please fill in all the boxes!");
        return;
    }

    let post = document.createElement("div");
    post.className = "post";

    let heading = document.createElement("h2");
    heading.textContent = "🍴 " + name;

    let media;
    let youtubeId = getYouTubeId(image);

    if (youtubeId) {
        media = document.createElement("iframe");
        media.src = "https://www.youtube.com/embed/" + encodeURIComponent(youtubeId);
        media.title = "Food video";
        media.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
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

    let description = document.createElement("p");
    description.textContent = caption;

    let rating = document.createElement("p");
    rating.textContent = "⭐ New food discovery!";

    let button = document.createElement("button");
    button.innerHTML = '❤️ Like (<span>0</span>)';

    button.onclick = function() {
        likePost(button);
    };

    post.append(heading, media, description, rating, button);

    document.getElementById("feed").prepend(post);

    // Clear the boxes
    document.getElementById("name").value = "";
    document.getElementById("image").value = "";
    document.getElementById("caption").value = "";
}
