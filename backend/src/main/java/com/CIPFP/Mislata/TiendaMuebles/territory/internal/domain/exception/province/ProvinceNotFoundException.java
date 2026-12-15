package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.province;

public class ProvinceNotFoundException extends RuntimeException {

	public ProvinceNotFoundException(String code) {
		super("No existe la provincia con código " + code);
	}
}
