// home/script.js

document.addEventListener("DOMContentLoaded", async () => {
    let currentUser = "you";
    let currentUserEmail = null;
    try {
        const pu = JSON.parse(localStorage.getItem("pu_user"));
        currentUserEmail = pu ? pu.email : null;
        currentUser = (pu && (pu.displayName || pu.email.split("@")[0])) || "you";
    } catch (err) {
        console.error("User data not found in local storage.");
    }

    const createBtn = document.querySelector('.create-post-btn');
    const modal = document.getElementById('createPostModal');
    const closeModal = document.getElementById('closeModal');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const postText = document.getElementById('postText');
    const postTitle = document.getElementById('postTitle');
    const submitPostBtn = document.getElementById('submitPost');
    const postFeed = document.getElementById("postFeed");

    let postContainer = document.getElementById("postContainer");
    if (!postContainer && postFeed) {
        postContainer = document.createElement("div");
        postContainer.id = "postContainer";
        postFeed.prepend(postContainer);
    }

    let base64Image = "";

    // The modal should only be shown on click
    if (createBtn && modal) {
        createBtn.addEventListener("click", () => {
            modal.classList.remove("hidden");
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener("click", () => {
            resetModal();
        });
    }

    imageInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                base64Image = e.target.result;
                imagePreview.src = base64Image;
                imagePreview.classList.remove("hidden");
                console.log("Image data loaded. Length:", base64Image.length);
            };
            reader.readAsDataURL(file);
        }
    });

    function isCurrentUserAuthor(postAuthorEmail) {
        return currentUserEmail && currentUserEmail === postAuthorEmail;
    }

    async function deletePost(postId) {
        if (confirm("Are you sure you want to delete this post?")) {
            console.log(`Attempting to delete post with ID: ${postId}`);
            try {
                const response = await fetch(`http://localhost:3000/api/posts/${postId}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    console.log(`Post ${postId} deleted successfully.`);
                    document.querySelector(`.post[data-post-id="${postId}"]`).remove();
                } else {
                    console.error("Failed to delete post.");
                    alert("Failed to delete post. Please try again.");
                }
            } catch (error) {
                console.error("Error deleting post:", error);
                alert("An error occurred. Could not delete post.");
            }
        }
    }

    async function editPost(postId, newContent) {
        console.log(`Attempting to edit post with ID: ${postId}`);
        try {
            const response = await fetch(`http://localhost:3000/api/posts/${postId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: newContent })
            });

            if (response.ok) {
                console.log(`Post ${postId} edited successfully.`);
                document.querySelector(`.post[data-post-id="${postId}"] .post-body h3`).textContent = newContent;
            } else {
                console.error("Failed to edit post.");
                alert("Failed to edit post. Please try again.");
            }
        } catch (error) {
            console.error("Error editing post:", error);
            alert("An error occurred. Could not edit post.");
        }
    }

    function createPostElement(postData) {
        console.log("Post data for rendering:", postData);

        const imageUrl = postData.image_url && postData.image_url.startsWith('data:image') ? postData.image_url : null;
        
        const post = document.createElement("div");
        post.className = "post";
        post.dataset.postId = postData.id;
        post.dataset.userId = postData.author_email; 
        
        post.innerHTML = `
            <div class="vote-bar">
                <button class="upvote">▲</button>
                <span class="vote-count">0</span>
                <button class="downvote">▼</button>
            </div>
            <div class="post-body">
                <div class="post-header">
                    <h3>${postData.title.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</h3>
                    <div class="post-actions hidden">
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                    </div>
                </div>
                <p class="meta">Posted by @${(postData.author_email || '').split('@')[0]}</p>
                <p class="content">${postData.content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
                ${imageUrl ? `<img src="${imageUrl}" style="max-width:100%; margin-top:8px; border-radius:8px;" />` : ""}
                <button class="toggle-comments">💬 0 Comments</button>
                <div class="comments hidden">
                    <div class="comment-list"></div>
                    <div class="comment-input">
                        <input type="text" placeholder="Add a comment..." />
                        <button class="send-comment">Send</button>
                    </div>
                </div>
            </div>
        `;
        return post;
    }

    async function fetchCommentsForPost(postId, commentListElement, commentCountElement) {
        try {
            const response = await fetch(`http://localhost:3000/api/comments/${postId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch comments.');
            }
            const comments = await response.json();
            
            commentListElement.innerHTML = '';
            
            comments.forEach(commentData => {
                const newComment = document.createElement("p");
                const safeText = commentData.content.replace(/</g, "&lt;").replace(/>/g, "&gt;");
                newComment.innerHTML = `<strong>@${commentData.author_email.split('@')[0]}:</strong> ${safeText}`;
                commentListElement.appendChild(newComment);
            });
            commentCountElement.textContent = `💬 ${comments.length} Comment${comments.length !== 1 ? "s" : ""}`;

        } catch (error) {
            console.error('Error fetching comments:', error);
        }
    }


    async function fetchAndDisplayPosts() {
        try {
            const response = await fetch('http://localhost:3000/api/posts');
            if (!response.ok) {
                throw new Error('Failed to fetch posts from the server.');
            }
            const posts = await response.json();
            console.log("Fetched Posts:", posts);
            
            postContainer.innerHTML = '';
            
            if (posts.length === 0) {
                const noPostsMessage = document.createElement("p");
                noPostsMessage.textContent = "No posts yet. Be the first to post!";
                postContainer.appendChild(noPostsMessage);
            } else {
                posts.forEach(postData => {
                    const postElement = createPostElement(postData);
                    postContainer.prepend(postElement);
                    applyPostLogic(postElement);

                    if (isCurrentUserAuthor(postData.author_email)) {
                        postElement.querySelector('.post-actions').classList.remove('hidden');
                    }
                });
            }
        } catch (error) {
            console.error('Error fetching posts:', error);
            const errorMessage = document.createElement("p");
            errorMessage.textContent = "An error occurred while loading posts.";
            postContainer.appendChild(errorMessage);
        }
    }

    submitPostBtn.addEventListener("click", async () => {
        const text = postText.value.trim();
        const title = postTitle.value.trim();
        
        if (!text && !base64Image) {
            alert("Post cannot be empty!");
            return;
        }

        if (!title) {
            alert("Please enter a title for your post.");
            return;
        }

        if (!currentUserEmail) {
            alert("You must be logged in to create a post.");
            return;
        }

        console.log("Sending post data. Image length:", base64Image.length);

        const postData = {
            author_email: currentUserEmail,
            content: text,
            title: title,
            image_url: base64Image
        };

        try {
            const response = await fetch('http://localhost:3000/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData)
            });

            if (!response.ok) {
                throw new Error('Failed to create post on the server.');
            }

            await fetchAndDisplayPosts();
            resetModal();
            alert("Post saved successfully!");

        } catch (error) {
            console.error('Error creating post:', error);
            alert('An error occurred while saving your post. Please try again.');
        }
    });
    
    function resetModal() {
        modal.classList.add("hidden");
        modal.classList.remove("visible");
        postTitle.value = "";
        postText.value = "";
        imageInput.value = "";
        imagePreview.src = "#";
        imagePreview.classList.add("hidden");
        base64Image = "";
    }
    
    function applyPostLogic(post) {
      const upvoteBtn = post.querySelector(".upvote");
      const downvoteBtn = post.querySelector(".downvote");
      const voteCountElem = post.querySelector(".vote-count");
      const toggleBtn = post.querySelector(".toggle-comments");
      const commentsSection = post.querySelector(".comments");
      const commentList = post.querySelector(".comment-list");
      const inputField = post.querySelector(".comment-input input");
      const sendBtn = post.querySelector(".send-comment");

      const postId = post.dataset.postId;

      let voteState = 0;
      let voteCount = 0;

      const updateVoteUI = () => {
        voteCountElem.textContent = voteCount;
        upvoteBtn.classList.toggle("active", voteState === 1);
        downvoteBtn.classList.toggle("active", voteState === -1);
      };

      if (upvoteBtn && voteCountElem) {
        upvoteBtn.addEventListener("click", () => {
          if (voteState === 1) {
            voteState = 0;
            voteCount -= 1;
          } else if (voteState === -1) {
            voteState = 1;
            voteCount += 2;
          } else {
            voteState = 1;
            voteCount += 1;
          }
          updateVoteUI();
        });
      }

      if (downvoteBtn && voteCountElem) {
        downvoteBtn.addEventListener("click", () => {
          if (voteState === -1) {
            voteState = 0;
            voteCount += 1;
          } else if (voteState === 1) {
            voteState = -1;
            voteCount -= 2;
          } else {
            voteState = -1;
            voteCount -= 1;
          }
          updateVoteUI();
        });
      }

      const updateCommentCountText = () => {
        const count = commentList ? commentList.querySelectorAll("p").length : 0;
        if (toggleBtn) toggleBtn.textContent = `💬 ${count} Comment${count !== 1 ? "s" : ""}`;
      };

      if (toggleBtn && commentsSection) {
        toggleBtn.addEventListener("click", () => {
          commentsSection.classList.toggle("hidden");
          if (!commentsSection.classList.contains("hidden") && postId) {
              fetchCommentsForPost(postId, commentList, toggleBtn);
          }
        });
      }
    
      const addComment = async (text) => {
        if (!commentList) return;

        if (!currentUserEmail) {
            alert("You must be logged in to add a comment.");
            return;
        }
        
        const commentData = {
            post_id: postId,
            author_email: currentUserEmail,
            content: text
        };

        try {
            const response = await fetch('http://localhost:3000/api/comments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(commentData)
            });

            if (!response.ok) {
                throw new Error('Failed to post comment.');
            }

            await fetchCommentsForPost(postId, commentList, toggleBtn);
            
        } catch (error) {
            console.error('Error posting comment:', error);
            alert('An error occurred while posting your comment.');
        }
      };

      if (sendBtn && inputField) {
        sendBtn.addEventListener("click", () => {
          const val = inputField.value.trim();
          if (val) {
            addComment(val);
            inputField.value = "";
          }
        });

        inputField.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            const val = inputField.value.trim();
            if (val) {
              addComment(val);
              inputField.value = "";
            }
          }
        });
      }

      updateCommentCountText();
      updateVoteUI();
      if (postId) {
          fetchCommentsForPost(postId, commentList, toggleBtn);
      }
    }

    document.querySelectorAll(".post").forEach((post) => {
      applyPostLogic(post);
    });

    await fetchAndDisplayPosts();

    const headerUsername = document.getElementById("header-username");
    if (headerUsername) {
        headerUsername.textContent = currentUser;
    }

    const profilePic = document.getElementById("profilePic");
    const dropdown = document.querySelector(".dropdown");
    
    if (profilePic && dropdown) {
        profilePic.addEventListener("click", (e) => {
            e.stopPropagation();
            dropdown.classList.toggle("hidden");
        });
        document.addEventListener("click", (e) => {
            if (!profilePic.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.add("hidden");
            }
        });
    }
});