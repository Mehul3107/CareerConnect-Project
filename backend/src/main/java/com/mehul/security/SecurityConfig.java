package com.mehul.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
            .cors(cors -> {}) 
            .csrf(csrf -> csrf.disable())
            .formLogin(form -> form.disable())          
            .httpBasic(basic -> basic.disable())        
            .sessionManagement(session -> session       
                .sessionCreationPolicy(
                    org.springframework.security.config.http.SessionCreationPolicy.STATELESS
                )
            )
            .authorizeHttpRequests(auth -> auth
            		.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                    .requestMatchers("/auth/**").permitAll()
                    .requestMatchers("/admin/**").hasRole("ADMIN")
                    .requestMatchers("/company/**").hasRole("COMPANY")
                    .requestMatchers("/jobseeker/**").hasRole("JOB_SEEKER")
                    .requestMatchers("/api/v1/company/**").authenticated()
                    .requestMatchers("/api/v1/profile/**").authenticated()
                    .requestMatchers("/api/v1/certification/**").authenticated()
                    .requestMatchers("/api/v1/education/**").authenticated()
                    .requestMatchers("/api/v1/experience/**").authenticated()
                    .requestMatchers("/api/v1/skill/**").authenticated()   
                    .requestMatchers("/api/v1/job/**").authenticated()     
                    .requestMatchers("/api/v1/stats/**").authenticated()
                    .requestMatchers("/api/v1/rating/**").authenticated()
                    .requestMatchers("/api/v1/notification/**").authenticated()
                    .requestMatchers("/auth/otp/**").permitAll()
                    .anyRequest().authenticated()
            );

        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}