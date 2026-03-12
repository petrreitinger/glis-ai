package com.glis.service;

import com.glis.model.kling.KlingTask;
import com.glis.service.kling.KlingTaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

// Testy in-memory úložiště úloh // Tests for in-memory task repository
class KlingTaskRepositoryTest {

    private KlingTaskRepository repository;

    @BeforeEach
    void setUp() {
        repository = new KlingTaskRepository();
    }

    @Test
    void save_andFindById_returnsTask() {
        KlingTask task = new KlingTask("t1", "kling-123", "STORY", "A sunset scene", 10, "user1");
        repository.save(task);

        Optional<KlingTask> found = repository.findById("t1");
        assertTrue(found.isPresent());
        assertEquals("STORY", found.get().getType());
        assertEquals("A sunset scene", found.get().getPrompt());
    }

    @Test
    void findById_nonExistent_returnsEmpty() {
        assertTrue(repository.findById("nonexistent").isEmpty());
    }

    @Test
    void findByKlingTaskId_returnsCorrectTask() {
        KlingTask task = new KlingTask("t1", "kling-456", "DIARY", "My day", 10, "user1");
        repository.save(task);

        Optional<KlingTask> found = repository.findByKlingTaskId("kling-456");
        assertTrue(found.isPresent());
        assertEquals("t1", found.get().getId());
    }

    @Test
    void findAll_returnsAllSavedTasks() {
        repository.save(new KlingTask("t1", "k1", "STORY", "prompt1", 10, "user1"));
        repository.save(new KlingTask("t2", "k2", "DIARY", "prompt2", 10, "user1"));
        repository.save(new KlingTask("t3", "k3", "STORY", "prompt3", 30, "user1"));

        assertEquals(3, repository.findAll().size());
    }

    @Test
    void save_updatesExistingTask() {
        KlingTask task = new KlingTask("t1", "k1", "STORY", "original", 10, "user1");
        repository.save(task);

        task.setStatus("COMPLETED");
        task.setVideoUrl("https://example.com/video.mp4");
        repository.save(task);

        Optional<KlingTask> found = repository.findById("t1");
        assertTrue(found.isPresent());
        assertEquals("COMPLETED", found.get().getStatus());
        assertEquals("https://example.com/video.mp4", found.get().getVideoUrl());
    }

    @Test
    void newTask_hasCorrectDefaults() {
        KlingTask task = new KlingTask("t1", "k1", "STORY", "test", 30, "user1");
        assertEquals("PENDING", task.getStatus());
        assertEquals(0, task.getExtensionCount());
        assertNull(task.getVideoUrl());
    }
}
