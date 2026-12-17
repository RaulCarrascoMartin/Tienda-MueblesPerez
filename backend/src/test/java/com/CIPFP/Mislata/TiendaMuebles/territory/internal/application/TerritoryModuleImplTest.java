package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.MunicipalityService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class TerritoryModuleImplTest {

	@Mock
	private MunicipalityService service;

	@InjectMocks
	private TerritoryModuleImpl module;

	@Test
	@DisplayName("municipalityExists devuelve lo que diga el servicio para un código válido")
	void municipalityExistsDelegatesToService() {
		when(service.municipalityExists(new MunicipalityCode("46250"))).thenReturn(true);

		assertThat(module.municipalityExists("46250")).isTrue();
	}

	@Test
	@DisplayName("municipalityExists devuelve false para un código con formato inválido, sin lanzar excepción")
	void municipalityExistsReturnsFalseForInvalidCode() {
		assertThat(module.municipalityExists("abc")).isFalse();
		assertThat(module.municipalityExists(null)).isFalse();
		verifyNoInteractions(service);
	}
}
