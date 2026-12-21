package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullSource;
import org.junit.jupiter.params.provider.ValueSource;

class MunicipalityCodeTest {

	@Test
	@DisplayName("acepta un código de municipio con 5 dígitos y conserva los ceros a la izquierda")
	void acceptsValidCode() {
		assertThat(new MunicipalityCode("46250").value()).isEqualTo("46250");
		assertThat(new MunicipalityCode("00000").value()).isEqualTo("00000");
	}

	@Test
	@DisplayName("provinceCode devuelve las dos primeras cifras, con sus ceros a la izquierda")
	void provinceCodeIsTheFirstTwoDigits() {
		assertThat(new MunicipalityCode("03014").provinceCode()).isEqualTo(new ProvinceCode("03"));
	}

	@Test
	@DisplayName("withProvinceCode cambia las dos primeras cifras y conserva las tres últimas")
	void withProvinceCodeReplacesTheFirstTwoDigits() {
		assertThat(new MunicipalityCode("46017").withProvinceCode(new ProvinceCode("03")))
				.isEqualTo(new MunicipalityCode("03017"));
	}

	@ParameterizedTest
	@NullSource
	@ValueSource(strings = {"", " ", "1111", "111111", "1111a", "1111 ", "11111\n", "-1111"})
	@DisplayName("rechaza un código nulo o con un formato distinto de 5 dígitos")
	void rejectsInvalidCode(String value) {
		assertThatThrownBy(() -> new MunicipalityCode(value)).isInstanceOf(InvalidTerritoryCodeException.class);
	}
}
