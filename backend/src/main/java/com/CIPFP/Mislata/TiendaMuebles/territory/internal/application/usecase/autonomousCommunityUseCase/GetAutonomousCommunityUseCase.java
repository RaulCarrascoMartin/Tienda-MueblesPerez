package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.AutonomousCommunityService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GetAutonomousCommunityUseCase {

	private final AutonomousCommunityService service;
	private final TerritoryDtoMapper mapper;

	public GetAutonomousCommunityUseCase(AutonomousCommunityService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional(readOnly = true)
	public AutonomousCommunityDto execute(String code) {
		return mapper.toDto(service.getAutonomousCommunity(new AutonomousCommunityCode(code)));
	}
}
