package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.AutonomousCommunityService;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GetAutonomousCommunitiesUseCase {

	private final AutonomousCommunityService service;
	private final TerritoryDtoMapper mapper;

	public GetAutonomousCommunitiesUseCase(AutonomousCommunityService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional(readOnly = true)
	public List<AutonomousCommunityDto> execute() {
		return service.findAutonomousCommunities().stream().map(mapper::toDto).toList();
	}
}
