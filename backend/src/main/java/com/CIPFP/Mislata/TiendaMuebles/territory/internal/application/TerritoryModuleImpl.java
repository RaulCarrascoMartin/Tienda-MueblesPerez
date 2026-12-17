package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application;

import com.CIPFP.Mislata.TiendaMuebles.territory.TerritoryModule;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.MunicipalityService;
import org.springframework.stereotype.Service;

@Service
class TerritoryModuleImpl implements TerritoryModule {

	private final MunicipalityService service;

	TerritoryModuleImpl(MunicipalityService service) {
		this.service = service;
	}

	/** Un código con formato inválido no es de ningún municipio: la excepción de dominio no sale del módulo. */
	@Override
	public boolean municipalityExists(String municipalityCode) {
		try {
			return service.municipalityExists(new MunicipalityCode(municipalityCode));
		} catch (InvalidTerritoryCodeException e) {
			return false;
		}
	}
}
