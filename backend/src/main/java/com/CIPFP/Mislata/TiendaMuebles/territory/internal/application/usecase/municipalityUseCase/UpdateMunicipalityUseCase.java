package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityUpdateDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.MunicipalityService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UpdateMunicipalityUseCase {

	private final MunicipalityService service;
	private final TerritoryDtoMapper mapper;

	public UpdateMunicipalityUseCase(MunicipalityService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public MunicipalityDto execute(String code, MunicipalityUpdateDto request) {
		MunicipalityCode currentCode = new MunicipalityCode(code);
		MunicipalityCode newCode = request.getCode() == null ? currentCode : new MunicipalityCode(request.getCode());
		return mapper.toDto(service.updateMunicipality(currentCode, newCode, request.getName()));
	}
}
