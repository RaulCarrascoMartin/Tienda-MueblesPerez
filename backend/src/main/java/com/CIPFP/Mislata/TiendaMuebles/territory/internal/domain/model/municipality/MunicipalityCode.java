package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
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

	/** La provincia de un municipio son las dos primeras cifras de su código. */
	public ProvinceCode provinceCode() {
		return new ProvinceCode(value.substring(0, 2));
	}

	/** El mismo municipio renumerado en otra provincia: cambian las dos primeras cifras. */
	public MunicipalityCode withProvinceCode(ProvinceCode provinceCode) {
		return new MunicipalityCode(provinceCode.value() + value.substring(2));
	}
}
