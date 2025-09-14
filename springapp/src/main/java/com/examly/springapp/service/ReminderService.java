package com.examly.springapp.service;

import com.examly.springapp.model.Reminder;
import com.examly.springapp.model.Task;
import com.examly.springapp.repository.ReminderRepository;
import com.examly.springapp.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReminderService {

    private final ReminderRepository reminderRepository;
    private final TaskRepository taskRepository;

    public ReminderService(ReminderRepository reminderRepository, TaskRepository taskRepository) {
        this.reminderRepository = reminderRepository;
        this.taskRepository = taskRepository;
    }

    // ✅ Create Reminder with Task validation
    public Reminder createReminder(Reminder reminder) {
        if (reminder.getTask() == null || reminder.getTask().getId() == null) {
            throw new IllegalArgumentException("Task ID is required for creating a reminder.");
        }

        Optional<Task> taskOpt = taskRepository.findById(reminder.getTask().getId());
        if (taskOpt.isEmpty()) {
            throw new IllegalArgumentException("Task with ID " + reminder.getTask().getId() + " does not exist.");
        }

        reminder.setTask(taskOpt.get()); // attach managed Task entity
        return reminderRepository.save(reminder);
    }

    public List<Reminder> getAllReminders() {
        return reminderRepository.findAll();
    }
}
