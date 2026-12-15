package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.autonomousCommunity;

public class AutonomousCommunityNotFoundException extends RuntimeException {

	public AutonomousCommunityNotFoundException(String code) {
		super("No existe la comunidad autónoma con código " + code);
	}
}
