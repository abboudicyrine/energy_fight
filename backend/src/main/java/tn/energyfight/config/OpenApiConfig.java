package tn.energyfight.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI energyFightOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("ENERGY FIGHT — REST API")
                        .version("1.0.0")
                        .description("Public showcase and protected administration REST API for ENERGY FIGHT (El Mourouj 6, Tunisia)."));
    }
}
