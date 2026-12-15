package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.municipality;

public class MunicipalityNotFoundException extends RuntimeException {

	public MunicipalityNotFoundException(String code) {
		super("No existe el municipio con código " + code);
	}
}
