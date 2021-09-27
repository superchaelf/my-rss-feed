package com.rss.feed.rss.service;

import com.rss.feed.rss.error.UserNotFoundException;
import com.rss.feed.rss.model.ERole;
import com.rss.feed.rss.model.Role;
import com.rss.feed.rss.model.User;
import com.rss.feed.rss.payload.request.SignupRequest;
import com.rss.feed.rss.repository.RoleRepository;
import com.rss.feed.rss.repository.UserRepository;
import com.rss.feed.rss.security.jwt.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

/**
 * @author chaimaeelassaoui
 * User Service imlementation
 *
 */
@Service
public class UserServiceImpl implements UserService{

    @Autowired
    private UserRepository userRepository;

    @Autowired
    AuthenticationManager authenticationManager;


    @Autowired
    RoleRepository roleRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @Override
    public User save(SignupRequest user) {

        User user_to_insert  = new User();
        user_to_insert.setUsername(user.getUsername());
        user_to_insert.setUserEmail(user.getUserEmail());
        user_to_insert.setPassword(encoder.encode(user.getPassword()));


        String strRoles = user.getRoles();
        Set<Role> roles = new HashSet<>();

        if (strRoles == null) {
            Role userRole = roleRepository.findByName(ERole.ROLE_USER)
                    .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
            roles.add(userRole);
        } else {

                switch (strRoles) {
                    case "admin":
                        Role adminRole = roleRepository.findByName(ERole.ROLE_ADMIN)
                                .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
                        roles.add(adminRole);

                        break;
                    default:
                        Role userRole = roleRepository.findByName(ERole.ROLE_USER)
                                .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
                        roles.add(userRole);
                }
        }

        user_to_insert.setRoles(roles);
        return this.userRepository.save(user_to_insert);
    }

    @Override
    public List<User> getUsers() {
        return this.userRepository.findAll();
    }

    @Override
    public User getUserById(String id) {
        Optional<User> userOptional = this.userRepository.findById(id);
        if(userOptional.isPresent()){
            return  userOptional.get();
        }
         throw new UserNotFoundException("User fot found");
    }
}
