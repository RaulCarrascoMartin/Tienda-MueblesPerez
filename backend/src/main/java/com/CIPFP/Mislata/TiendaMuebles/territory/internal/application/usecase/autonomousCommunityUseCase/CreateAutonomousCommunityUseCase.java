package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.AutonomousCommunityService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CreateAutonomousCommunityUseCase {

	private final AutonomousCommunityService service;
	private final TerritoryDtoMapper mapper;

	public CreateAutonomousCommunityUseCase(AutonomousCommunityService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public AutonomousCommunityDto execute(AutonomousCommunityDto request) {
		return mapper.toDto(service.createAutonomousCommunity(new AutonomousCommunityCode(request.getCode()), request.getName()));
	}
}
