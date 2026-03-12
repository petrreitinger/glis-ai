package com.glis.service.kling;

import com.glis.model.kling.KlingTask;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

// In-memory úložiště úloh, bezpečné pro více vláken // Thread-safe in-memory task store
@Repository
public class KlingTaskRepository {

    private final Map<String, KlingTask> tasks = new ConcurrentHashMap<>();

    public void save(KlingTask task) {
        tasks.put(task.getId(), task);
    }

    public Optional<KlingTask> findById(String id) {
        return Optional.ofNullable(tasks.get(id));
    }

    public Optional<KlingTask> findByKlingTaskId(String klingTaskId) {
        return tasks.values().stream()
                .filter(t -> t.getKlingTaskId().equals(klingTaskId))
                .findFirst();
    }

    public Collection<KlingTask> findAll() {
        return tasks.values();
    }
}
