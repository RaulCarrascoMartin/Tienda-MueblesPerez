package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoMoreInteractions;
import static org.mockito.Mockito.when;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.autonomousCommunity.AutonomousCommunityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryReferenceException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.municipality.MunicipalityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.province.ProvinceNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryInUseException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.TerritoryRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class TerritoryServiceImplTest {

	private static final AutonomousCommunity VALENCIA_COMMUNITY = new AutonomousCommunity(new AutonomousCommunityCode("10"), "Comunitat Valenciana");
	private static final Province VALENCIA_PROVINCE = new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10"));

	@Mock
	private TerritoryRepository repository;

	@InjectMocks
	private TerritoryServiceImpl service;

	@Test
	@DisplayName("findProvinces sin comunidad devuelve todas las provincias")
	void findProvincesWithoutCommunityReturnsAll() {
		List<Province> provinces = List.of(new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10")));
		when(repository.findAllProvinces()).thenReturn(provinces);

		assertThat(service.findProvinces(null)).isEqualTo(provinces);
		verify(repository).findAllProvinces();
		verifyNoMoreInteractions(repository);
	}

	@Test
	@DisplayName("findProvinces con comunidad filtra por ella")
	void findProvincesWithCommunityFilters() {
		List<Province> provinces = List.of(new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10")));
		when(repository.findProvincesByAutonomousCommunityCode(new AutonomousCommunityCode("10"))).thenReturn(provinces);

		assertThat(service.findProvinces(new AutonomousCommunityCode("10"))).isEqualTo(provinces);
	}

	@Test
	@DisplayName("findProvinces con una comunidad inexistente devuelve una lista vacía")
	void findProvincesWithUnknownCommunityReturnsEmptyList() {
		when(repository.findProvincesByAutonomousCommunityCode(new AutonomousCommunityCode("99"))).thenReturn(List.of());

		assertThat(service.findProvinces(new AutonomousCommunityCode("99"))).isEmpty();
	}

	@Test
	@DisplayName("getProvince devuelve la provincia si existe")
	void getProvinceReturnsExistingProvince() {
		Province province = new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10"));
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(province));

		assertThat(service.getProvince(new ProvinceCode("46"))).isEqualTo(province);
	}

	@Test
	@DisplayName("getProvince lanza ProvinceNotFoundException si no existe")
	void getProvinceThrowsWhenMissing() {
		when(repository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.getProvince(new ProvinceCode("99"))).isInstanceOf(ProvinceNotFoundException.class);
	}

	@Test
	@DisplayName("getMunicipality devuelve el municipio si existe")
	void getMunicipalityReturnsExistingMunicipality() {
		Municipality municipality = new Municipality(new MunicipalityCode("46250"), "Valencia", new ProvinceCode("46"));
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250"))).thenReturn(Optional.of(municipality));

		assertThat(service.getMunicipality(new MunicipalityCode("46250"))).isEqualTo(municipality);
	}

	@Test
	@DisplayName("getMunicipality lanza MunicipalityNotFoundException si no existe")
	void getMunicipalityThrowsWhenMissing() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.getMunicipality(new MunicipalityCode("00000"))).isInstanceOf(MunicipalityNotFoundException.class);
	}

	@Test
	@DisplayName("findMunicipalities con una provincia inexistente devuelve una lista vacía")
	void findMunicipalitiesWithUnknownProvinceReturnsEmptyList() {
		when(repository.findMunicipalitiesByProvinceCode(new ProvinceCode("99"))).thenReturn(List.of());

		assertThat(service.findMunicipalities(new ProvinceCode("99"))).isEmpty();
	}

	@Test
	@DisplayName("municipalityExists indica si el municipio existe")
	void municipalityExistsReflectsRepository() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "Valencia", new ProvinceCode("46"))));
		when(repository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThat(service.municipalityExists(new MunicipalityCode("46250"))).isTrue();
		assertThat(service.municipalityExists(new MunicipalityCode("00000"))).isFalse();
	}

	@Test
	@DisplayName("createAutonomousCommunity guarda la comunidad si el código es nuevo")
	void createAutonomousCommunitySavesWhenCodeIsNew() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.empty());
		when(repository.createAutonomousCommunity(VALENCIA_COMMUNITY)).thenReturn(VALENCIA_COMMUNITY);

		assertThat(service.createAutonomousCommunity(new AutonomousCommunityCode("10"), "Comunitat Valenciana")).isEqualTo(VALENCIA_COMMUNITY);
	}

	@Test
	@DisplayName("createAutonomousCommunity lanza TerritoryCodeAlreadyExistsException si el código existe")
	void createAutonomousCommunityRejectsDuplicatedCode() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));

		assertThatThrownBy(() -> service.createAutonomousCommunity(new AutonomousCommunityCode("10"), "Otra"))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
		verify(repository, never()).createAutonomousCommunity(any());
	}

	@Test
	@DisplayName("updateAutonomousCommunity lanza AutonomousCommunityNotFoundException si no existe")
	void updateAutonomousCommunityThrowsWhenMissing() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateAutonomousCommunity(new AutonomousCommunityCode("99"), "X"))
				.isInstanceOf(AutonomousCommunityNotFoundException.class);
	}

	@Test
	@DisplayName("deleteAutonomousCommunity lanza TerritoryInUseException si tiene provincias")
	void deleteAutonomousCommunityRejectsWhenItHasProvinces() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(repository.autonomousCommunityHasProvinces(new AutonomousCommunityCode("10"))).thenReturn(true);

		assertThatThrownBy(() -> service.deleteAutonomousCommunity(new AutonomousCommunityCode("10"))).isInstanceOf(TerritoryInUseException.class);
		verify(repository, never()).deleteAutonomousCommunity(any());
	}

	@Test
	@DisplayName("deleteAutonomousCommunity borra la comunidad si no tiene provincias")
	void deleteAutonomousCommunityDeletesWhenEmpty() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(repository.autonomousCommunityHasProvinces(new AutonomousCommunityCode("10"))).thenReturn(false);

		service.deleteAutonomousCommunity(new AutonomousCommunityCode("10"));

		verify(repository).deleteAutonomousCommunity(new AutonomousCommunityCode("10"));
	}

	@Test
	@DisplayName("createProvince guarda la provincia si el código es nuevo y la comunidad existe")
	void createProvinceSavesWhenValid() {
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.empty());
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(repository.createProvince(VALENCIA_PROVINCE)).thenReturn(VALENCIA_PROVINCE);

		assertThat(service.createProvince(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10"))).isEqualTo(VALENCIA_PROVINCE);
	}

	@Test
	@DisplayName("createProvince lanza TerritoryCodeAlreadyExistsException si el código existe")
	void createProvinceRejectsDuplicatedCode() {
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));

		assertThatThrownBy(() -> service.createProvince(new ProvinceCode("46"), "X", new AutonomousCommunityCode("10")))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
	}

	@Test
	@DisplayName("createProvince lanza InvalidTerritoryReferenceException si la comunidad no existe")
	void createProvinceRejectsUnknownCommunity() {
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.empty());
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.createProvince(new ProvinceCode("46"), "X", new AutonomousCommunityCode("99")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(repository, never()).createProvince(any());
	}

	@Test
	@DisplayName("updateProvince permite cambiar de comunidad si la nueva existe")
	void updateProvinceCanMoveToAnotherCommunity() {
		Province moved = new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("01"));
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("01")))
				.thenReturn(Optional.of(new AutonomousCommunity(new AutonomousCommunityCode("01"), "Andalucía")));
		when(repository.updateProvince(moved)).thenReturn(moved);

		assertThat(service.updateProvince(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("01"))).isEqualTo(moved);
	}

	@Test
	@DisplayName("deleteProvince lanza TerritoryInUseException si tiene municipios")
	void deleteProvinceRejectsWhenItHasMunicipalities() {
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(repository.provinceHasMunicipalities(new ProvinceCode("46"))).thenReturn(true);

		assertThatThrownBy(() -> service.deleteProvince(new ProvinceCode("46"))).isInstanceOf(TerritoryInUseException.class);
		verify(repository, never()).deleteProvince(any());
	}

	@Test
	@DisplayName("createMunicipality lanza InvalidTerritoryReferenceException si la provincia no existe")
	void createMunicipalityRejectsUnknownProvince() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250"))).thenReturn(Optional.empty());
		when(repository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.createMunicipality(new MunicipalityCode("46250"), "X", new ProvinceCode("99")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
	}

	@Test
	@DisplayName("createMunicipality lanza TerritoryCodeAlreadyExistsException si el código existe")
	void createMunicipalityRejectsDuplicatedCode() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"))));

		assertThatThrownBy(() -> service.createMunicipality(new MunicipalityCode("46250"), "X", new ProvinceCode("46")))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
	}

	@Test
	@DisplayName("deleteMunicipality borra el municipio sin más comprobaciones")
	void deleteMunicipalityDeletes() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"))));

		service.deleteMunicipality(new MunicipalityCode("46250"));

		verify(repository).deleteMunicipality(new MunicipalityCode("46250"));
	}

	@Test
	@DisplayName("deleteMunicipality lanza MunicipalityNotFoundException si no existe")
	void deleteMunicipalityThrowsWhenMissing() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.deleteMunicipality(new MunicipalityCode("00000"))).isInstanceOf(MunicipalityNotFoundException.class);
	}

	@Test
	@DisplayName("findAutonomousCommunities devuelve las comunidades del repositorio")
	void findAutonomousCommunitiesReturnsRepositoryList() {
		when(repository.findAllAutonomousCommunities()).thenReturn(List.of(VALENCIA_COMMUNITY));

		assertThat(service.findAutonomousCommunities()).containsExactly(VALENCIA_COMMUNITY);
	}

	@Test
	@DisplayName("getAutonomousCommunity devuelve la comunidad si existe")
	void getAutonomousCommunityReturnsExisting() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));

		assertThat(service.getAutonomousCommunity(new AutonomousCommunityCode("10"))).isEqualTo(VALENCIA_COMMUNITY);
	}

	@Test
	@DisplayName("getAutonomousCommunity lanza AutonomousCommunityNotFoundException si no existe")
	void getAutonomousCommunityThrowsWhenMissing() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.getAutonomousCommunity(new AutonomousCommunityCode("99")))
				.isInstanceOf(AutonomousCommunityNotFoundException.class);
	}

	@Test
	@DisplayName("updateAutonomousCommunity devuelve la comunidad actualizada")
	void updateAutonomousCommunityReturnsUpdated() {
		AutonomousCommunity renamed = new AutonomousCommunity(new AutonomousCommunityCode("10"), "Valenciana");
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(repository.updateAutonomousCommunity(renamed)).thenReturn(renamed);

		assertThat(service.updateAutonomousCommunity(new AutonomousCommunityCode("10"), "Valenciana")).isEqualTo(renamed);
	}

	@Test
	@DisplayName("deleteAutonomousCommunity lanza AutonomousCommunityNotFoundException si no existe")
	void deleteAutonomousCommunityThrowsWhenMissing() {
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.deleteAutonomousCommunity(new AutonomousCommunityCode("99")))
				.isInstanceOf(AutonomousCommunityNotFoundException.class);
	}

	@Test
	@DisplayName("updateProvince lanza ProvinceNotFoundException si no existe")
	void updateProvinceThrowsWhenMissing() {
		when(repository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateProvince(new ProvinceCode("99"), "X", new AutonomousCommunityCode("10"))).isInstanceOf(ProvinceNotFoundException.class);
	}

	@Test
	@DisplayName("updateProvince lanza InvalidTerritoryReferenceException si la nueva comunidad no existe")
	void updateProvinceRejectsUnknownCommunity() {
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(repository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateProvince(new ProvinceCode("46"), "X", new AutonomousCommunityCode("99")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(repository, never()).updateProvince(any());
	}

	@Test
	@DisplayName("deleteProvince borra la provincia si no tiene municipios")
	void deleteProvinceDeletesWhenEmpty() {
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(repository.provinceHasMunicipalities(new ProvinceCode("46"))).thenReturn(false);

		service.deleteProvince(new ProvinceCode("46"));

		verify(repository).deleteProvince(new ProvinceCode("46"));
	}

	@Test
	@DisplayName("deleteProvince lanza ProvinceNotFoundException si no existe")
	void deleteProvinceThrowsWhenMissing() {
		when(repository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.deleteProvince(new ProvinceCode("99"))).isInstanceOf(ProvinceNotFoundException.class);
	}

	@Test
	@DisplayName("createMunicipality guarda el municipio si el código es nuevo y la provincia existe")
	void createMunicipalitySavesWhenValid() {
		Municipality municipality = new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"));
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250"))).thenReturn(Optional.empty());
		when(repository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(repository.createMunicipality(municipality)).thenReturn(municipality);

		assertThat(service.createMunicipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"))).isEqualTo(municipality);
	}

	@Test
	@DisplayName("updateMunicipality devuelve el municipio actualizado y permite cambiar de provincia")
	void updateMunicipalityReturnsUpdated() {
		Municipality moved = new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("03"));
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"))));
		when(repository.findProvinceByCode(new ProvinceCode("03"))).thenReturn(Optional.of(new Province(new ProvinceCode("03"), "Alicante/Alacant", new AutonomousCommunityCode("10"))));
		when(repository.updateMunicipality(moved)).thenReturn(moved);

		assertThat(service.updateMunicipality(new MunicipalityCode("46250"), "València", new ProvinceCode("03"))).isEqualTo(moved);
	}

	@Test
	@DisplayName("updateMunicipality lanza MunicipalityNotFoundException si no existe")
	void updateMunicipalityThrowsWhenMissing() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("00000"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateMunicipality(new MunicipalityCode("00000"), "X", new ProvinceCode("46")))
				.isInstanceOf(MunicipalityNotFoundException.class);
	}

	@Test
	@DisplayName("updateMunicipality lanza InvalidTerritoryReferenceException si la nueva provincia no existe")
	void updateMunicipalityRejectsUnknownProvince() {
		when(repository.findMunicipalityByCode(new MunicipalityCode("46250")))
				.thenReturn(Optional.of(new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"))));
		when(repository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateMunicipality(new MunicipalityCode("46250"), "X", new ProvinceCode("99")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
	}
}
