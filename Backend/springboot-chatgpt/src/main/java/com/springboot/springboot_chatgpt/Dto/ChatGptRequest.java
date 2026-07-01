package com.springboot.springboot_chatgpt.Dto;



import java.util.List;

public record ChatGptRequest(String model, List<Message>messages) {

    public static record Message(String role,String content){

    }
}
