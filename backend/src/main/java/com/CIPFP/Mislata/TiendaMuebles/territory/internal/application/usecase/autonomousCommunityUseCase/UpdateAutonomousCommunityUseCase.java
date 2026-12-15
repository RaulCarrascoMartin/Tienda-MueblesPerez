package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityUpdateDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.TerritoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UpdateAutonomousCommunityUseCase {

	private final TerritoryService service;
	private final TerritoryDtoMapper mapper;

	public UpdateAutonomousCommunityUseCase(TerritoryService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public AutonomousCommunityDto execute(String code, AutonomousCommunityUpdateDto request) {
		return mapper.toDto(service.updateAutonomousCommunity(new AutonomousCommunityCode(code), request.getName()));
	}
}
