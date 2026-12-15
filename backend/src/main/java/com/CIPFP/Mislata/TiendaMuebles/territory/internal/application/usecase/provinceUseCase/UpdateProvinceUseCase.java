package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceUpdateDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.TerritoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UpdateProvinceUseCase {

	private final TerritoryService service;
	private final TerritoryDtoMapper mapper;

	public UpdateProvinceUseCase(TerritoryService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public ProvinceDto execute(String code, ProvinceUpdateDto request) {
		return mapper.toDto(service.updateProvince(new ProvinceCode(code), request.getName(), new AutonomousCommunityCode(request.getCommunityCode())));
	}
}
