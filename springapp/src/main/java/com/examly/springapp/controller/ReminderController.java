package com.examly.springapp.controller;

import com.examly.springapp.model.Reminder;
import com.examly.springapp.service.ReminderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reminders")
@CrossOrigin(origins = "http://localhost:3000") // adjust if frontend port differs
public class ReminderController {

    private final ReminderService reminderService;

    public ReminderController(ReminderService reminderService) {
        this.reminderService = reminderService;
    }

    // ✅ POST /api/reminders
    @PostMapping
    public ResponseEntity<?> createReminder(@RequestBody Reminder reminder) {
        try {
            Reminder saved = reminderService.createReminder(reminder);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // ✅ GET /api/reminders
    @GetMapping
    public List<Reminder> getAllReminders() {
        return reminderService.getAllReminders();
    }
}
