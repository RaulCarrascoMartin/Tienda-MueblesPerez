package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.TerritoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GetMunicipalityUseCase {

	private final TerritoryService service;
	private final TerritoryDtoMapper mapper;

	public GetMunicipalityUseCase(TerritoryService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional(readOnly = true)
	public MunicipalityDto execute(String code) {
		return mapper.toDto(service.getMunicipality(new MunicipalityCode(code)));
	}
}
