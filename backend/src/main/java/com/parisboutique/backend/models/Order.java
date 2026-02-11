package com.parisboutique.backend.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "orders")
public class Order {
    @Id
    private String id;
    private String userId; // Can be null for guest checkout if allowed
    private List<OrderItem> items;
    private Double total;
    private String status; // PENDING, PAID, SHIPPED, DELIVERED
    private LocalDateTime createdAt = LocalDateTime.now();

    @Data
    public static class OrderItem {
        private String productId;
        private String productName;
        private Integer quantity;
        private Double price;
    }
}
