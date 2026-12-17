package com.reminder.app;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reminders")
@CrossOrigin(origins = "*")
public class ReminderController {

    private final ReminderRepository repo;
    public ReminderController(ReminderRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Reminder> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Reminder add(@RequestBody Reminder r) {
        return repo.save(r);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
