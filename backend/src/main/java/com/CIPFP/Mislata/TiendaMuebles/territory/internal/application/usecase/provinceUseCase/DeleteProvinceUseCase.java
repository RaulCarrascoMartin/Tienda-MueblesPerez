package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.TerritoryDtoMapper;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province.ProvinceService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DeleteProvinceUseCase {

	private final ProvinceService service;
	private final TerritoryDtoMapper mapper;

	public DeleteProvinceUseCase(ProvinceService service, TerritoryDtoMapper mapper) {
		this.service = service;
		this.mapper = mapper;
	}

	@Transactional
	public void execute(String code) {
		service.deleteProvince(new ProvinceCode(code));
	}
}
