package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception;

/** Se indica como padre una comunidad autónoma o una provincia que no existe. */
public class InvalidTerritoryReferenceException extends RuntimeException {

	public InvalidTerritoryReferenceException(String message) {
		super(message);
	}
}
