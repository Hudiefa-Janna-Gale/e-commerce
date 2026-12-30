package com.nightfold.shop.contact;

import com.nightfold.shop.common.NotFoundException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactRepository repository;

    public ContactController(ContactRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submit(@Valid @RequestBody ContactRequest req) {
        ContactMessage msg = new ContactMessage();
        msg.setName(req.name());
        msg.setEmail(req.email());
        msg.setSubject(req.subject());
        msg.setMessage(req.message());
        ContactMessage saved = repository.save(msg);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("id", saved.getId(), "message", "Thanks — we'll get back to you soon."));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<ContactMessage> all() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    @PutMapping("/{id}/handled")
    @PreAuthorize("hasRole('ADMIN')")
    public ContactMessage markHandled(@PathVariable Long id) {
        ContactMessage msg = repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Message not found: " + id));
        msg.setHandled(true);
        return repository.save(msg);
    }
}
