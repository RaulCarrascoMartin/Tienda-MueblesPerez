package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullSource;
import org.junit.jupiter.params.provider.ValueSource;

class AutonomousCommunityCodeTest {

	@Test
	@DisplayName("acepta un código de comunidad autónoma con 2 dígitos y conserva los ceros a la izquierda")
	void acceptsValidCode() {
		assertThat(new AutonomousCommunityCode("10").value()).isEqualTo("10");
		assertThat(new AutonomousCommunityCode("00").value()).isEqualTo("00");
	}

	@ParameterizedTest
	@NullSource
	@ValueSource(strings = {"", " ", "1", "111", "1a", "1 ", "11\n", "-1"})
	@DisplayName("rechaza un código nulo o con un formato distinto de 2 dígitos")
	void rejectsInvalidCode(String value) {
		assertThatThrownBy(() -> new AutonomousCommunityCode(value)).isInstanceOf(InvalidTerritoryCodeException.class);
	}
}
