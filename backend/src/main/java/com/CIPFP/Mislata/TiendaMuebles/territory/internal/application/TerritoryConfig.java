package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.TerritoryRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.TerritoryService;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.TerritoryServiceImpl;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** El dominio no usa Spring, así que su servicio se declara como bean aquí. */
@Configuration
class TerritoryConfig {

	@Bean
	TerritoryService territoryService(TerritoryRepository repository) {
		return new TerritoryServiceImpl(repository);
	}
}
