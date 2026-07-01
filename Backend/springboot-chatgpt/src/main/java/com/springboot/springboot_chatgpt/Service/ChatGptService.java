package com.springboot.springboot_chatgpt.Service;

import com.springboot.springboot_chatgpt.Dto.ChatGptRequest;
import com.springboot.springboot_chatgpt.Dto.ChatGptResponse;
import com.springboot.springboot_chatgpt.Dto.PromptRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
public class ChatGptService {

    private final RestClient restClient;

    public ChatGptService(RestClient restClient) {
        this.restClient = restClient;
    }

    @Value("${openai.api.key}")
    private String apiKey;

    @Value("${openai.api.model}")
    private String model;

    public String getChatResponse(PromptRequest promptRequest) {

        ChatGptRequest request = new ChatGptRequest(
                model,
                List.of(new ChatGptRequest.Message(
                        "user",
                        promptRequest.prompt()
                ))
        );

        ChatGptResponse response = restClient.post()
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .body(request)
                .retrieve()
                .body(ChatGptResponse.class);

        return response.choices().get(0).message().content();
    }
}
