package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.TerritoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CreateProvinceUseCase {

	private final TerritoryService service;
	private final TerritoryDtoMapper mapper;

	public CreateProvinceUseCase(TerritoryService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public ProvinceDto execute(ProvinceDto request) {
		return mapper.toDto(service.createProvince(new ProvinceCode(request.getCode()), request.getName(), new AutonomousCommunityCode(request.getCommunityCode())));
	}
}
