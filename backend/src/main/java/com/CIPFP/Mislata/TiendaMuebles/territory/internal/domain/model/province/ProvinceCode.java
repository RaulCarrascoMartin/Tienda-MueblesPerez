package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import java.util.regex.Pattern;

public record ProvinceCode(String value) {

	private static final Pattern FORMAT = Pattern.compile("\\d{2}");

	public ProvinceCode {
		if (value == null || !FORMAT.matcher(value).matches()) {
			throw new InvalidTerritoryCodeException(
					"El código de provincia debe tener 2 dígitos y es " + value);
		}
	}
}
