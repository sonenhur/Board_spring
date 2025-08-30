const API_URL = "http://localhost:8080/api/posts";

/**
 * 공통 fetch 요청 함수
 */
async function request(url, method = "GET", data = null) {
    const options = {
        method,
        headers: { "Content-Type": "application/json" }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const res = await fetch(url, options);

        if (!res.ok) {
            throw new Error(`API 요청 실패: ${res.status} ${res.statusText}`);
        }

        // 응답 본문이 비어있을 수 있으므로 JSON 파싱을 시도하고 실패하면 null 반환
        try {
            return await res.json();
        } catch (jsonError) {
            // JSON 파싱 실패(예: 응답 본문이 비어있는 경우)
            return null;
        }

    } catch (fetchError) {
        console.error("❌ API 요청 에러:", fetchError);
        throw fetchError;
    }
}

// 게시글 목록 조회
export function fetchPosts() {
    return request(API_URL);
}

// 게시글 생성
export function createPost(post) {
    return request(API_URL, "POST", post);
}

// 게시글 수정
export function updatePost(id, post) {
    return request(`${API_URL}/${id}`, "PUT", post);
}

// 게시글 삭제
export function deletePost(id) {
    return request(`${API_URL}/${id}`, "DELETE");
}