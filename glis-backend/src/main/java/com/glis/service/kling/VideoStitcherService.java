package com.glis.service.kling;

import com.glis.model.kling.KlingTask;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.UUID;

// Spouštění úloh a automatické prodlužování videí dokud nedosáhnou cílové délky // Start tasks and auto-extend videos until they reach target duration
@Service
public class VideoStitcherService {

    private final KlingClient klingClient;
    private final KlingTaskRepository taskRepository;

    public VideoStitcherService(KlingClient klingClient, KlingTaskRepository taskRepository) {
        this.klingClient = klingClient;
        this.taskRepository = taskRepository;
    }

    public String startStoryTask(String prompt, String style, int targetDuration, String model, String mode,
            Boolean enableAudio) {
        // Krátké úlohy začínají 5s klipy, ostatní 10s // Short tasks start with 5s clips, others with 10s
        int initialDuration = (targetDuration == 5) ? 5 : 10;
        String klingTaskId = klingClient.generateTextToVideo(prompt, style, initialDuration + "s", model, mode, enableAudio);

        KlingTask task = new KlingTask(UUID.randomUUID().toString(), klingTaskId, "STORY", prompt, targetDuration, "default-user");
        task.setCurrentDuration(initialDuration);
        taskRepository.save(task);
        return task.getId();
    }

    public String startDiaryTask(String prompt, String imageUrl) {
        // Výchozí délka 10s pro lepší kvalitu s identitou // Default 10s for better quality with identity
        String klingTaskId = klingClient.generateImageToVideo(prompt, imageUrl, "10s");
        KlingTask task = new KlingTask(UUID.randomUUID().toString(), klingTaskId, "DIARY", prompt, 10, "default-user");
        taskRepository.save(task);
        return task.getId();
    }

    public void handleTaskCompletion(KlingTask task) {
        // Cílová délka dosažena nebo max. prodloužení // Target duration reached or max extensions hit
        if (task.getCurrentDuration() >= task.getTargetDuration() || task.getExtensionCount() >= 3) {
            task.setStatus("COMPLETED");
            taskRepository.save(task);
            return;
        }

        try {
            // Prodloužení videa o dalších 10s // Extend video by another 10s
            String newKlingTaskId = klingClient.extendVideo(task.getKlingTaskId(), task.getPrompt(), "10s");
            task.setKlingTaskId(newKlingTaskId);
            task.incrementExtensionCount();
            task.setCurrentDuration(task.getCurrentDuration() + 10);
            task.setStatus("EXTENDING");
            taskRepository.save(task);
        } catch (Exception e) {
            task.setStatus("FAILED");
            taskRepository.save(task);
        }
    }

    public Collection<KlingTask> getUserTasks() {
        return taskRepository.findAll();
    }
}
