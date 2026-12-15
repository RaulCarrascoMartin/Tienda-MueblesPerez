package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception;

/** Un código del INE no cumple su formato (dos dígitos para comunidad y provincia, cinco para municipio). */
public class InvalidTerritoryCodeException extends RuntimeException {

	public InvalidTerritoryCodeException(String message) {
		super(message);
	}
}
