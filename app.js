const feed = document.getElementById("feed");
const notificationList = document.getElementById("notificationList");
const friendList = document.getElementById("friendList");

let friends = [];
let socketMessages = [];

/* ===== REAL-TIME SIMULATION ===== */
setInterval(() => {
    if (socketMessages.length > 0) {
        const msg = socketMessages.shift();
        addNotification(msg);
    }
}, 1000);

/* ===== POSTS ===== */
function createPost() {
    const text = document.getElementById("postText").value;
    const imageInput = document.getElementById("postImage");
    const privacy = document.getElementById("privacy").value;

    if (!text) return;

    const post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <p><strong>You</strong> (${privacy})</p>
        <p>${text}</p>
        ${imageInput.files[0] ? `<img src="${URL.createObjectURL(imageInput.files[0])}">` : ""}
        <div class="actions">
            <button onclick="likePost(this)">👍 Like</button>
            <button onclick="commentPost(this)">💬 Comment</button>
        </div>
        <div class="comments"></div>
    `;

    feed.prepend(post);
    document.getElementById("postText").value = "";
}

/* ===== LIKE ===== */
function likePost(btn) {
    btn.innerText = "❤️ Liked";
    socketMessages.push("Someone liked your post");
}

/* ===== COMMENT ===== */
function commentPost(btn) {
    const comment = prompt("Enter comment");
    if (!comment) return;

    const commentsDiv = btn.parentElement.nextElementSibling;
    const p = document.createElement("p");
    p.innerText = "💬 " + comment;
    commentsDiv.appendChild(p);

    socketMessages.push("New comment on your post");
}

/* ===== FRIEND REQUEST ===== */
function sendFriendRequest() {
    socketMessages.push("New friend request received");

    setTimeout(() => {
        friends.push("Friend " + (friends.length + 1));
        renderFriends();
    }, 1500);
}

function renderFriends() {
    friendList.innerHTML = "";
    friends.forEach(f => {
        const li = document.createElement("li");
        li.innerText = f + " ✔";
        friendList.appendChild(li);
    });
}

/* ===== NOTIFICATIONS ===== */
function addNotification(text) {
    const li = document.createElement("li");
    li.innerText = text;
    notificationList.prepend(li);
}
