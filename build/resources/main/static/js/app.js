import { createPost, deletePost, fetchPosts, updatePost } from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    const postListEl = document.getElementById("post-list");
    const titleInput = document.getElementById("title");
    const contentInput = document.getElementById("content");
    const submitBtn = document.getElementById("submit-btn");

    // 게시글 DOM 생성
    function createPostElement(post) {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${post.id}. ${post.title}</strong>
            <p>${post.content}</p>
            <button class="edit-btn" data-id="${post.id}">수정</button>
            <button class="delete-btn" data-id="${post.id}">삭제</button>
        `;
        return li;
    }

    // 게시글 목록 로드
    async function loadPosts() {
        try {
            const posts = await fetchPosts();
            postListEl.innerHTML = "";
            posts.forEach(post => postListEl.appendChild(createPostElement(post)));
        } catch (error) {
            console.error("❌ 글 목록 로드 중 오류:", error);
            alert("글 목록을 불러오지 못했습니다.");
        }
    }

    // 게시글 생성 핸들러
    async function handleCreatePost() {
        const title = titleInput.value.trim();
        const content = contentInput.value.trim();

        if (!title || !content) {
            alert("제목과 내용을 입력해주세요.");
            return;
        }

        try {
            const newPost = await createPost({ title, content });
            if (newPost) {
                postListEl.prepend(createPostElement(newPost));
            } else {
                await loadPosts();
            }
            titleInput.value = "";
            contentInput.value = "";
            contentInput.style.height = "80px";
        } catch (error) {
            console.error("❌ 글 작성 중 오류:", error);
            alert("글 작성에 실패했습니다.");
        }
    }

    // 게시글 수정 핸들러
    async function handleEditPost(id) {
        const newTitle = prompt("새 제목을 입력하세요", "");
        const newContent = prompt("새 내용을 입력하세요", "");
        if (newTitle && newContent) {
            try {
                await updatePost(id, { title: newTitle, content: newContent });
                await loadPosts();
            } catch (error) {
                console.error("❌ 글 수정 중 오류:", error);
                alert("글 수정에 실패했습니다.");
            }
        }
    }

    // 게시글 삭제 핸들러
    async function handleDeletePost(id) {
        if (!id || isNaN(id)) {
            alert("삭제할 게시글의 ID가 잘못되었습니다.");
            return;
        }

        if (confirm("삭제하시겠습니까?")) {
            try {
                await deletePost(id);
                await loadPosts();
            } catch (error) {
                console.error("❌ 글 삭제 중 오류:", error);
                alert("글 삭제에 실패했습니다.");
            }
        }
    }

    // 입력창 높이 자동 조절 이벤트
    contentInput.addEventListener("input", () => {
        contentInput.style.height = "auto";
        contentInput.style.height = `${contentInput.scrollHeight}px`;
    });

    // 리스트 버튼 이벤트 위임
    postListEl.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.matches(".edit-btn")) {
            await handleEditPost(id);
        } else if (e.target.matches(".delete-btn")) {
            await handleDeletePost(id);
        }
    });

    // 글 작성 버튼에 핸들러 함수 연결
    submitBtn.addEventListener("click", handleCreatePost);

    // 페이지 초기 로드
    loadPosts();
});