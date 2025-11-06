package com.example.user.services;


import com.example.user.dtos.UserDTO;
import com.example.user.dtos.UserDetailsDTO;
import com.example.user.dtos.builders.UserBuilder;
import com.example.user.entities.User;
//import com.example.user.handlers.exceptions.model.ResourceNotFoundException;
import com.example.user.repositories.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class UserService {
    private static final Logger LOGGER = LoggerFactory.getLogger(UserService.class);
    private final UserRepository personRepository;
    private final UserRepository userRepository;

    @Autowired
    public UserService(UserRepository personRepository, UserRepository userRepository) {
        this.personRepository = personRepository;
        this.userRepository = userRepository;
    }

    public List<UserDetailsDTO> findAllUsers() {
        List<User> userList = personRepository.findAll();
        return userList.stream()
                .map(UserBuilder::toUserDetailsDTO)
                .collect(Collectors.toList());
    }

    public UserDetailsDTO findPersonById(UUID id) {
        Optional<User> prosumerOptional = personRepository.findById(id);
        if (!prosumerOptional.isPresent()) {
            LOGGER.error("Person with id {} was not found in db", id);
//            throw new Exception(User.class.getSimpleName() + " with id: " + id);
        }
        return UserBuilder.toUserDetailsDTO(prosumerOptional.get());
    }

    public UserDetailsDTO findPersonByAddress(String address) {
        Optional<User> userOptional = personRepository.findByAddress(address);
//        if (!userOptional.isPresent())
//            throw new ResourceNotFoundException(User.class.getSimpleName() + " with address: " + address);
        return UserBuilder.toUserDetailsDTO(userOptional.get());
    }

    public UUID insert(UserDetailsDTO personDTO) {
        System.out.println("se creaza userul in user service");
        User user = UserBuilder.toEntity(personDTO);
        user = personRepository.save(user);
        LOGGER.debug("Person with id {} was inserted in db", user.getId());
        return user.getId();
    }

    public Optional<User> updateUser(UUID id, UserDetailsDTO updatedUser) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setName(updatedUser.getName());
                    user.setAddress(updatedUser.getAddress());
                    user.setRole(updatedUser.getRole());
                    user.setId(updatedUser.getId());
                    return userRepository.save(user);
                });
    }

    public void delete(UserDetailsDTO personDTO) {
        User user = UserBuilder.toEntity(personDTO);
        personRepository.delete(user);
    }

    public List<User> findUsersByName(String name) {
        return personRepository.findByName(name);
    }

}
