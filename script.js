// Data posting
let posts = [
    { id: 1, user: 'John Doe', text: 'Halo, apa kabar?', likes: 10 },
    { id: 2, user: 'Jane Doe', text: 'Sedang makan siang', likes: 5 }
];

// Fungsi untuk menampilkan posting
function displayPosts() {
    let postContainer = document.getElementById('posts');
    postContainer.innerHTML = '';
    posts.forEach(post => {
        let postHTML = `
            <div class="post">
                <h2>${post.user}</h2>
                <p>${post.text}</p>
                <button onclick="likePost(${post.id})">Like (${post.likes})</button>
            </div>
        `;
        postContainer.innerHTML += postHTML;
    });
}

// Fungsi untuk menambahkan posting baru
function addPost() {
    let newText = document.getElementById('new-post').value;
    let newPost = {
        id: posts.length + 1,
        user: 'Anda',
        text: newText,
        likes: 0
    };
    posts.push(newPost);
    displayPosts();
    document.getElementById('new-post').value = '';
}

// Fungsi untuk like posting
function likePost(id) {
    let post = posts.find(post => post.id === id);
    post.likes++;
    displayPosts();
}

// Tampilkan posting awal
displayPosts();
