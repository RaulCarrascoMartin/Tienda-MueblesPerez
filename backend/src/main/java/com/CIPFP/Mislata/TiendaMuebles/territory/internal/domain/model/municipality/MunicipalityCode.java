package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.regex.Pattern;

public record MunicipalityCode(String value) {

	private static final Pattern FORMAT = Pattern.compile("\\d{5}");

	public MunicipalityCode {
		if (value == null || !FORMAT.matcher(value).matches()) {
			throw new InvalidTerritoryCodeException(
					"El código de municipio debe tener 5 dígitos y es " + value);
		}
	}

	
	public ProvinceCode provinceCode() {
		return new ProvinceCode(value.substring(0, 2));
	}

	
	public MunicipalityCode withProvinceCode(ProvinceCode provinceCode) {
		return new MunicipalityCode(provinceCode.value() + value.substring(2));
	}
}
