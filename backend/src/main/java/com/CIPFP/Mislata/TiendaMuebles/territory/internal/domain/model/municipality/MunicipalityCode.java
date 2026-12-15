package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import java.util.regex.Pattern;

/** Código oficial del INE de municipio: 5 dígitos, como texto para conservar los ceros a la izquierda. */
public record MunicipalityCode(String value) {

	private static final Pattern FORMAT = Pattern.compile("\\d{5}");

	public MunicipalityCode {
		if (value == null || !FORMAT.matcher(value).matches()) {
			throw new InvalidTerritoryCodeException(
					"El código de municipio debe tener 5 dígitos y es " + value);
		}
	}
}
