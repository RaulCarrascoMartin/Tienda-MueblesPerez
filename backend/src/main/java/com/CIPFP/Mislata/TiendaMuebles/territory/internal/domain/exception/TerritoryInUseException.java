package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception;

/** Se intenta borrar un elemento del que aún dependen otros (provincias o municipios). */
public class TerritoryInUseException extends RuntimeException {

	public TerritoryInUseException(String message) {
		super(message);
	}
}
