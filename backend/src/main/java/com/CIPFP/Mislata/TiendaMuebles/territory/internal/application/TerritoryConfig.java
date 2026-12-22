package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity.AutonomousCommunityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.municipality.MunicipalityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.AutonomousCommunityService;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.impl.AutonomousCommunityServiceImpl;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.MunicipalityService;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.impl.MunicipalityServiceImpl;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province.ProvinceService;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province.impl.ProvinceServiceImpl;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class TerritoryConfig {

	@Bean
	AutonomousCommunityService autonomousCommunityService(AutonomousCommunityRepository autonomousCommunityRepository, ProvinceRepository provinceRepository) {
		return new AutonomousCommunityServiceImpl(autonomousCommunityRepository, provinceRepository);
	}

	@Bean
	ProvinceService provinceService(AutonomousCommunityRepository autonomousCommunityRepository, ProvinceRepository provinceRepository, MunicipalityRepository municipalityRepository) {
		return new ProvinceServiceImpl(autonomousCommunityRepository, provinceRepository, municipalityRepository);
	}

	@Bean
	MunicipalityService municipalityService(ProvinceRepository provinceRepository, MunicipalityRepository municipalityRepository) {
		return new MunicipalityServiceImpl(provinceRepository, municipalityRepository);
	}
}
