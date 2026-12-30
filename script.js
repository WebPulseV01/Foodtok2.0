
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

    // Display a video or photo depending on the URL
    let media;

    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(image)) {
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

    document.getElementById("name").value = "";
    document.getElementById("image").value = "";
    document.getElementById("caption").value = "";
}
