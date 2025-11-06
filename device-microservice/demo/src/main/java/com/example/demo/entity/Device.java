package com.example.demo.entity;

import jakarta.persistence.*;

import java.util.UUID;
@Entity
@Table(name="devices")
public class Device {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID uuid;

    private String name;
    private String description;
    private UUID userId;
    private float maxConsumptionValue;

    public Device(UUID uuid, String name, String description, UUID userId, float maxConsumptionValue) {
        this.uuid = uuid;
        this.name = name;
        this.description = description;
        this.userId = userId;
        this.maxConsumptionValue = maxConsumptionValue;
    }

    public Device() {
    }

    public UUID getUuid() {
        return uuid;
    }

    public void setUuid(UUID uuid) {
        this.uuid = uuid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public float getMaxConsumptionValue() {
        return maxConsumptionValue;
    }

    public void setMaxConsumptionValue(float maxConsumptionValue) {
        this.maxConsumptionValue = maxConsumptionValue;
    }
}
