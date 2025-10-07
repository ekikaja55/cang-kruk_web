let commentForm;
let commentInput;
let commentsList;
let boldBtn;
let italicBtn;
let comments = [];
const key = "movie_comments";
const username = "Brenda Violint";

document.addEventListener("DOMContentLoaded", () => {
  commentForm = document.getElementById("commentForm");
  commentInput = document.getElementById("commentInput");
  commentsList = document.getElementById("commentsList");
  boldBtn = document.getElementById("boldBtn");
  italicBtn = document.getElementById("italicBtn");

  if (!commentForm || !commentInput || !commentsList) {
    return;
  }

  loadComments();

  renderComments();

  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSubmitComment();
  });

  boldBtn.addEventListener("click", () => {
    wrapText("**");
    boldBtn.classList.toggle("active");
  });

  italicBtn.addEventListener("click", () => {
    wrapText("*");
    italicBtn.classList.toggle("active");
  });

  commentInput.addEventListener("input", () => {
    commentInput.style.height = "auto";
    commentInput.style.height = commentInput.scrollHeight + "px";
  });
});

function loadComments() {
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      comments = JSON.parse(stored);
    } catch (e) {
      comments = [];
    }
  }
}

function saveComments() {
  localStorage.setItem(key, JSON.stringify(comments));
}

function handleSubmitComment() {
  const text = commentInput.value.trim();

  if (text === "") {
    return;
  }

  const newComment = {
    id: Date.now(),
    author: username,
    text: text,
    date: new Date().toISOString(),
  };

  comments.unshift(newComment);

  saveComments();

  renderComments();

  commentInput.value = "";
  commentInput.style.height = "auto";
  boldBtn.classList.remove("active");
  italicBtn.classList.remove("active");
}

function wrapText(wrapper) {
  const start = commentInput.selectionStart;
  const end = commentInput.selectionEnd;
  const text = commentInput.value;
  const selectedText = text.substring(start, end);

  if (selectedText) {
    const newText =
      text.substring(0, start) +
      wrapper +
      selectedText +
      wrapper +
      text.substring(end);
    commentInput.value = newText;
    commentInput.focus();
    commentInput.setSelectionRange(
      start + wrapper.length,
      end + wrapper.length
    );
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) {
    return "Just now";
  } else if (diff < 3600) {
    const minutes = Math.floor(diff / 60);
    return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  } else if (diff < 86400) {
    const hours = Math.floor(diff / 3600);
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  } else if (diff < 604800) {
    const days = Math.floor(diff / 86400);
    return `${days} day${days > 1 ? "s" : ""} ago`;
  } else {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }
}

function parseMarkdown(text) {
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  return text;
}

function renderComments() {
  if (comments.length === 0) {
    commentsList.innerHTML = `
      <div class="comments-empty">
        Tidak ada komentar, Jadilah yang pertama !
      </div>
    `;
    return;
  }

  commentsList.innerHTML = comments
    .map(
      (comment) => `
    <div class="comment-item" data-id="${comment.id}">
      <div class="comment-avatar">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="24" fill="currentColor" opacity="0.1"/>
          <circle cx="24" cy="18" r="8" fill="currentColor" opacity="0.3"/>
          <path d="M10 42C10 34 16 28 24 28C32 28 38 34 38 42" fill="currentColor" opacity="0.3"/>
        </svg>
      </div>
      <div class="comment-content">
        <div class="comment-header">
          <span class="comment-author">${comment.author}</span>
          <span class="comment-date">${formatDate(comment.date)}</span>
        </div>
        <div class="comment-text">${parseMarkdown(comment.text)}</div>
        <div class="comment-actions-footer">
          <button class="comment-delete-btn" onclick="deleteComment(${
            comment.id
          })">Delete</button>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

function deleteComment(id) {
  if (confirm("Are you sure you want to delete this comment?")) {
    comments = comments.filter((comment) => comment.id !== id);
    saveComments();
    renderComments();
  }
}

window.deleteComment = deleteComment;
