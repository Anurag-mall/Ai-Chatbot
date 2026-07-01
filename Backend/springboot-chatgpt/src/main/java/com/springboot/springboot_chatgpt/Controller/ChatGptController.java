package com.springboot.springboot_chatgpt.Controller;

import com.springboot.springboot_chatgpt.Dto.PromptRequest;
import com.springboot.springboot_chatgpt.Service.ChatGptService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")

public class ChatGptController {

    private final ChatGptService chatGptService;

    public ChatGptController(ChatGptService chatGptService) {
        this.chatGptService = chatGptService;
    }

    @PostMapping
    public String chat(@RequestBody PromptRequest promptRequest){
        return chatGptService.getChatResponse(promptRequest);
    }
}
