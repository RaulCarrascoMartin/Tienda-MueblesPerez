package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.MunicipalityService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DeleteMunicipalityUseCase {

	private final MunicipalityService service;
	private final TerritoryDtoMapper mapper;

	public DeleteMunicipalityUseCase(MunicipalityService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public void execute(String code) {
		service.deleteMunicipality(new MunicipalityCode(code));
	}
}
