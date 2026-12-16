package project.dailytodo.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@MapperScan("project.dailytodo.dao")
public class MyBatisConfig {
}
