	package com.mehul.security;
	
	import java.util.Collection;
	import java.util.Collections;
	
	import org.springframework.beans.factory.annotation.Autowired;
	import org.springframework.security.core.GrantedAuthority;
	import org.springframework.security.core.authority.SimpleGrantedAuthority;
	import org.springframework.security.core.userdetails.*;
	import org.springframework.stereotype.Service;
	
	import com.mehul.entities.User;
	import com.mehul.repositories.UserRepository;
	
	@Service
	public class CustomUserDetailsService implements UserDetailsService {
	
	    @Autowired
	    private UserRepository userRepository;
	
	    @Override
	    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
	
	        
	        User user = userRepository.findByEmail(email)
	                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
	
	        
	        Collection<? extends GrantedAuthority> authorities =
	                Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()));
	
	        
	        return new org.springframework.security.core.userdetails.User(
	                user.getEmail(),
	                user.getPassword(),
	                authorities
	        );
	    }
	}