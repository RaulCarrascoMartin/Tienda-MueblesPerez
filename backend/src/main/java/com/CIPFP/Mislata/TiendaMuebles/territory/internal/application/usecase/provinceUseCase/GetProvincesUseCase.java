package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province.ProvinceService;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GetProvincesUseCase {

	private final ProvinceService service;
	private final TerritoryDtoMapper mapper;

	public GetProvincesUseCase(ProvinceService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional(readOnly = true)
	public List<ProvinceDto> execute(String communityCode) {
		return service.findProvinces(communityCode == null ? null : new AutonomousCommunityCode(communityCode)).stream().map(mapper::toDto).toList();
	}
}
