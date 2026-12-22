package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality.impl;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.inOrder;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryReferenceException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.municipality.MunicipalityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.municipality.MunicipalityRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class MunicipalityServiceImplTest {

	private static final AutonomousCommunity VALENCIA_COMMUNITY = new AutonomousCommunity(new AutonomousCommunityCode("10"), "Comunitat Valenciana");
	private static final Province VALENCIA_PROVINCE = new Province(new ProvinceCode("46"), "Valencia/València", VALENCIA_COMMUNITY);

	private static final Province CASTELLON_PROVINCE = new Province(new ProvinceCode("12"), "Castellón/Castelló", VALENCIA_COMMUNITY);

	@Mock
	private ProvinceRepository provinceRepository;

	@Mock
	private MunicipalityRepository municipalityRepository;

	@InjectMocks
	private MunicipalityServiceImpl service;

	@Test
	@DisplayName("getMunicipality devuelve el municipio si existe")
	void getMunicipalityReturnsExistingMunicipality() {
		Municipality municipality = new Municipality(new MunicipalityCode("46250"), "Valencia", VALENCIA_PROVINCE);
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250"))).thenReturn(Optional.of(municipality));

		assertThat(service.getMunicipality(new MunicipalityCode("46250"))).isEqualTo(municipality);
	}

	@Test
	@DisplayName("getMunicipality lanza MunicipalityNotFoundException si no existe")
	void getMunicipalityThrowsWhenMissing() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.getMunicipality(new MunicipalityCode("00000"))).isInstanceOf(MunicipalityNotFoundException.class);
	}

	@Test
	@DisplayName("findMunicipalities devuelve los municipios de la provincia")
	void findMunicipalitiesReturnsThoseOfTheProvince() {
		List<Municipality> municipalities = List.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE));
		when(municipalityRepository.findMunicipalitiesByProvinceCode(new ProvinceCode("46"))).thenReturn(municipalities);

		assertThat(service.findMunicipalities(new ProvinceCode("46"))).isEqualTo(municipalities);
	}

	@Test
	@DisplayName("findMunicipalities con una provincia inexistente devuelve una lista vacía")
	void findMunicipalitiesWithUnknownProvinceReturnsEmptyList() {
		when(municipalityRepository.findMunicipalitiesByProvinceCode(new ProvinceCode("99"))).thenReturn(List.of());

		assertThat(service.findMunicipalities(new ProvinceCode("99"))).isEmpty();
	}

	@Test
	@DisplayName("municipalityExists indica si el municipio existe")
	void municipalityExistsReflectsRepository() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "Valencia", VALENCIA_PROVINCE)));
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThat(service.municipalityExists(new MunicipalityCode("46250"))).isTrue();
		assertThat(service.municipalityExists(new MunicipalityCode("00000"))).isFalse();
	}

	@Test
	@DisplayName("createMunicipality lanza InvalidTerritoryReferenceException si no existe la provincia de su código")
	void createMunicipalityRejectsUnknownProvince() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("99001"))).thenReturn(Optional.empty());
		when(provinceRepository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.createMunicipality(new MunicipalityCode("99001"), "X"))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(municipalityRepository, never()).createMunicipality(any());
	}

	@Test
	@DisplayName("createMunicipality lanza TerritoryCodeAlreadyExistsException si el código existe")
	void createMunicipalityRejectsDuplicatedCode() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE)));

		assertThatThrownBy(() -> service.createMunicipality(new MunicipalityCode("46250"), "X"))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
	}

	@Test
	@DisplayName("deleteMunicipality borra el municipio sin más comprobaciones")
	void deleteMunicipalityDeletes() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE)));

		service.deleteMunicipality(new MunicipalityCode("46250"));

		verify(municipalityRepository).deleteMunicipality(new MunicipalityCode("46250"));
	}

	@Test
	@DisplayName("deleteMunicipality lanza MunicipalityNotFoundException si no existe")
	void deleteMunicipalityThrowsWhenMissing() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.deleteMunicipality(new MunicipalityCode("00000"))).isInstanceOf(MunicipalityNotFoundException.class);
	}

	@Test
	@DisplayName("createMunicipality guarda el municipio en la provincia de las dos primeras cifras de su código")
	void createMunicipalitySavesWhenValid() {
		Municipality municipality = new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE);
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250"))).thenReturn(Optional.empty());
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(municipalityRepository.createMunicipality(municipality)).thenReturn(municipality);

		assertThat(service.createMunicipality(new MunicipalityCode("46250"), "València")).isEqualTo(municipality);
	}

	@Test
	@DisplayName("updateMunicipality cambia el nombre y conserva la provincia")
	void updateMunicipalityReturnsUpdated() {
		Municipality renamed = new Municipality(new MunicipalityCode("46250"), "Valencia", VALENCIA_PROVINCE);
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE)));
		when(municipalityRepository.updateMunicipality(renamed)).thenReturn(renamed);

		assertThat(service.updateMunicipality(new MunicipalityCode("46250"), new MunicipalityCode("46250"), "Valencia")).isEqualTo(renamed);
	}

	@Test
	@DisplayName("updateMunicipality lanza MunicipalityNotFoundException si no existe")
	void updateMunicipalityThrowsWhenMissing() {
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateMunicipality(new MunicipalityCode("00000"), new MunicipalityCode("00000"), "X"))
				.isInstanceOf(MunicipalityNotFoundException.class);
	}

	@Test
	@DisplayName("updateMunicipality con las dos primeras cifras de otra provincia lo pasa a ella")
	void updateMunicipalityMovesToAnotherProvince() {
		MunicipalityCode newCode = new MunicipalityCode("12999");
		Municipality moved = new Municipality(newCode, "València", CASTELLON_PROVINCE);
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE)));
		when(municipalityRepository.findMunicipalityByCode(newCode)).thenReturn(Optional.empty());
		when(provinceRepository.findProvinceByCode(new ProvinceCode("12")))
				.thenReturn(Optional.of(CASTELLON_PROVINCE));
		when(municipalityRepository.updateMunicipality(moved)).thenReturn(moved);

		assertThat(service.updateMunicipality(new MunicipalityCode("46250"), newCode, "València")).isEqualTo(moved);
		InOrder order = inOrder(municipalityRepository);
		order.verify(municipalityRepository).changeMunicipalityCode(new MunicipalityCode("46250"), newCode);
		order.verify(municipalityRepository).updateMunicipality(moved);
	}

	@Test
	@DisplayName("updateMunicipality lanza TerritoryCodeAlreadyExistsException si el código nuevo está ocupado")
	void updateMunicipalityRejectsDuplicatedCode() {
		MunicipalityCode newCode = new MunicipalityCode("46001");
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE)));
		when(municipalityRepository.findMunicipalityByCode(newCode))
				.thenReturn(Optional.of(new Municipality(newCode, "Ademuz", VALENCIA_PROVINCE)));

		assertThatThrownBy(() -> service.updateMunicipality(new MunicipalityCode("46250"), newCode, "X"))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
		verify(municipalityRepository, never()).changeMunicipalityCode(any(), any());
		verify(municipalityRepository, never()).updateMunicipality(any());
	}

	@Test
	@DisplayName("updateMunicipality lanza InvalidTerritoryReferenceException si no existe la provincia del código nuevo")
	void updateMunicipalityRejectsUnknownProvince() {
		MunicipalityCode newCode = new MunicipalityCode("99001");
		when(municipalityRepository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", VALENCIA_PROVINCE)));
		when(municipalityRepository.findMunicipalityByCode(newCode)).thenReturn(Optional.empty());
		when(provinceRepository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateMunicipality(new MunicipalityCode("46250"), newCode, "X"))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(municipalityRepository, never()).changeMunicipalityCode(any(), any());
		verify(municipalityRepository, never()).updateMunicipality(any());
	}
}
