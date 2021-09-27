package com.rss.feed.rss;

import com.rss.feed.rss.model.ERole;
import com.rss.feed.rss.model.Role;
import com.rss.feed.rss.repository.RoleRepository;
import org.springframework.beans.factory.InitializingBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
/**
 * @author chaimaeelassaoui
 * Main App
 *
 */
@SpringBootApplication
public class RssApplication {

	@Autowired
	private RoleRepository roleRepository;

	public  static void main(String[] args) {

		SpringApplication.run(RssApplication.class, args);

	}
	/* Init of roles in the data base */
	public  void initRoles(){
		if(this.roleRepository.count() == 0){
			Role role_admin = new Role(ERole.ROLE_ADMIN);
			this.roleRepository.save(role_admin);

			Role role_user = new Role(ERole.ROLE_USER);
			this.roleRepository.save(role_user);
		}
	}
	/* Adding CORD configuration */
	@Bean
	public WebMvcConfigurer corsConfigurer() {
		return new WebMvcConfigurer() {
			@Override
			public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**").allowedMethods("HEAD", "GET", "PUT", "POST", "DELETE", "PATCH");
			}
		};
	}

	@Bean
	InitializingBean sendDatabase() {
		return () -> {
			this.initRoles();
		};
	}

}
