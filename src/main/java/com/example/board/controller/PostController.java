// src/main/java/com/example/board/controller/PostController.java
package com.example.board.controller;

import com.example.board.entity.Post;
import com.example.board.service.PostService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*")  // 개발 편의를 위해 전체 허용
public class PostController {
    private final PostService service;

    public PostController(PostService service) {
        this.service = service;
    }

    @GetMapping
    public List<Post> list() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Post detail(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ResponseEntity<Post> create(@RequestBody Post post) {
        Post savedPost = service.save(post);
        return new ResponseEntity<>(savedPost, HttpStatus.CREATED); // 201 Created 상태 코드와 함께 Post 객체 반환
    }


    @PutMapping("/{id}")
    public Post update(@PathVariable Long id, @RequestBody Post post) {
        Post existing = service.findById(id);
        existing.setTitle(post.getTitle());
        existing.setContent(post.getContent());
        return service.save(existing);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
