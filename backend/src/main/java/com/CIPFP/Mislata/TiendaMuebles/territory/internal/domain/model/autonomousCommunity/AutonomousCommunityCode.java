package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import java.util.regex.Pattern;

/** Código oficial del INE de comunidad autónoma: 2 dígitos, como texto para conservar los ceros a la izquierda. */
public record AutonomousCommunityCode(String value) {

	private static final Pattern FORMAT = Pattern.compile("\\d{2}");

	public AutonomousCommunityCode {
		if (value == null || !FORMAT.matcher(value).matches()) {
			throw new InvalidTerritoryCodeException(
					"El código de comunidad autónoma debe tener 2 dígitos y es " + value);
		}
	}
}
