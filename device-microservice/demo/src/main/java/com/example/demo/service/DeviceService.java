package com.example.demo.service;

import com.example.demo.entity.Device;
import com.example.demo.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;

    @Autowired
    public DeviceService(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    public Device createDevice(Device device) {
        device.setUuid(null);
        return deviceRepository.save(device);
    }


    public Optional<Device> getDeviceById(UUID id) {
        return deviceRepository.findById(id);
    }


    public List<Device> getAllDevices() {
        return deviceRepository.findAll();
    }


    public Optional<Device> updateDevice(UUID id, Device updatedDevice) {
        return deviceRepository.findById(id)
                .map(device -> {
                    device.setName(updatedDevice.getName());
                    device.setDescription(updatedDevice.getDescription());
                    device.setMaxConsumptionValue(updatedDevice.getMaxConsumptionValue());
                    device.setUserId(updatedDevice.getUserId());
                    return deviceRepository.save(device);
                });
    }

    public boolean deleteDevice(UUID id) {
        if (deviceRepository.existsById(id)) {
            deviceRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public Optional<Device> assignDeviceToUser(UUID deviceId, UUID userId) {
        return deviceRepository.findById(deviceId)
                .map(device -> {
                    device.setUserId(userId);
                    return deviceRepository.save(device);
                });
    }

    public List<Device> getDevicesByUserId(UUID userId) {
        return deviceRepository.findAllByUserId(userId);
    }
}