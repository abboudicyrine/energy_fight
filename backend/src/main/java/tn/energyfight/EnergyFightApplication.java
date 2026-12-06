package tn.energyfight;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class EnergyFightApplication {

    public static void main(String[] args) {
        SpringApplication.run(EnergyFightApplication.class, args);
    }
}
