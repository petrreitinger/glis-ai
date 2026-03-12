package com.glis.service.kling;

import com.glis.model.kling.KlingTask;
import com.glis.model.kling.KlingTaskStatusResponse;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.Collection;

// Pravidelně dotazuje Kling API na stav úloh a oznamuje frontend // Periodically polls Kling API for task status and notifies frontend
@Service
public class AsyncKlingPoller {

    private final KlingTaskRepository taskRepository;
    private final KlingClient klingClient;
    private final VideoStitcherService videoStitcher;
    private final SimpMessagingTemplate messagingTemplate;

    public AsyncKlingPoller(KlingTaskRepository taskRepository, KlingClient klingClient,
            VideoStitcherService videoStitcher, SimpMessagingTemplate messagingTemplate) {
        this.taskRepository = taskRepository;
        this.klingClient = klingClient;
        this.videoStitcher = videoStitcher;
        this.messagingTemplate = messagingTemplate;
    }

    // Kontrola každých 5 sekund // Check every 5 seconds
    @Scheduled(fixedRate = 5000)
    public void pollTasks() {
        Collection<KlingTask> tasks = taskRepository.findAll();

        for (KlingTask task : tasks) {
            if ("COMPLETED".equals(task.getStatus()) || "FAILED".equals(task.getStatus())) {
                continue;
            }

            try {
                KlingTaskStatusResponse response = klingClient.getTaskStatus(task.getKlingTaskId(), task.getType());
                if (response == null || response.data() == null) continue;

                String apiStatus = response.data().taskStatus();

                if ("succeed".equalsIgnoreCase(apiStatus)) {
                    String videoUrl = response.data().taskResult().videos().get(0).url();
                    task.setVideoUrl(videoUrl);
                    task.setStatus("SUCCEEDED");
                    videoStitcher.handleTaskCompletion(task);

                    // Notifikace frontendu po dokončení // Notify frontend on completion
                    if ("COMPLETED".equals(task.getStatus())) {
                        notifyFrontend(task);
                    }
                } else if ("failed".equalsIgnoreCase(apiStatus)) {
                    task.setStatus("FAILED");
                    notifyFrontend(task);
                }

            } catch (Exception e) {
                // Chyba při dotazování – přeskočit a zkusit příště // Polling error – skip and retry next cycle
            }
        }
    }

    private void notifyFrontend(KlingTask task) {
        messagingTemplate.convertAndSend("/topic/video-status", task);
    }
}
