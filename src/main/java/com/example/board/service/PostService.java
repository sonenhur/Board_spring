// src/main/java/com/example/board/service/PostService.java
package com.example.board.service;

import com.example.board.entity.Post;
import com.example.board.repository.PostRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostService {
    private final PostRepository repo;

    public PostService(PostRepository repo) {
        this.repo = repo;
    }

    public List<Post> findAll() {
        return repo.findAll();
    }

    public Post findById(Long id) {
        return repo.findById(id).orElseThrow(
                () -> new IllegalArgumentException("존재하지 않는 게시글: " + id));
    }

    public Post save(Post post) {
        return repo.save(post);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
