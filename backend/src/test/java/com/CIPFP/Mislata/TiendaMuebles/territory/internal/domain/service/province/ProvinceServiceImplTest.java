package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.inOrder;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoMoreInteractions;
import static org.mockito.Mockito.when;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryReferenceException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.province.ProvinceNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryInUseException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity.AutonomousCommunityRepository;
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
class ProvinceServiceImplTest {

	private static final AutonomousCommunity VALENCIA_COMMUNITY = new AutonomousCommunity(new AutonomousCommunityCode("10"), "Comunitat Valenciana");
	private static final Province VALENCIA_PROVINCE = new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10"));

	@Mock
	private AutonomousCommunityRepository autonomousCommunityRepository;

	@Mock
	private ProvinceRepository provinceRepository;

	@Mock
	private MunicipalityRepository municipalityRepository;

	@InjectMocks
	private ProvinceServiceImpl service;

	@Test
	@DisplayName("findProvinces sin comunidad devuelve todas las provincias")
	void findProvincesWithoutCommunityReturnsAll() {
		List<Province> provinces = List.of(new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10")));
		when(provinceRepository.findAllProvinces()).thenReturn(provinces);

		assertThat(service.findProvinces(null)).isEqualTo(provinces);
		verify(provinceRepository).findAllProvinces();
		verifyNoMoreInteractions(autonomousCommunityRepository, provinceRepository, municipalityRepository);
	}

	@Test
	@DisplayName("findProvinces con comunidad filtra por ella")
	void findProvincesWithCommunityFilters() {
		List<Province> provinces = List.of(new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10")));
		when(provinceRepository.findProvincesByAutonomousCommunityCode(new AutonomousCommunityCode("10"))).thenReturn(provinces);

		assertThat(service.findProvinces(new AutonomousCommunityCode("10"))).isEqualTo(provinces);
	}

	@Test
	@DisplayName("findProvinces con una comunidad inexistente devuelve una lista vacía")
	void findProvincesWithUnknownCommunityReturnsEmptyList() {
		when(provinceRepository.findProvincesByAutonomousCommunityCode(new AutonomousCommunityCode("99"))).thenReturn(List.of());

		assertThat(service.findProvinces(new AutonomousCommunityCode("99"))).isEmpty();
	}

	@Test
	@DisplayName("getProvince devuelve la provincia si existe")
	void getProvinceReturnsExistingProvince() {
		Province province = new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10"));
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(province));

		assertThat(service.getProvince(new ProvinceCode("46"))).isEqualTo(province);
	}

	@Test
	@DisplayName("getProvince lanza ProvinceNotFoundException si no existe")
	void getProvinceThrowsWhenMissing() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.getProvince(new ProvinceCode("99"))).isInstanceOf(ProvinceNotFoundException.class);
	}

	@Test
	@DisplayName("createProvince guarda la provincia si el código es nuevo y la comunidad existe")
	void createProvinceSavesWhenValid() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.empty());
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(provinceRepository.createProvince(VALENCIA_PROVINCE)).thenReturn(VALENCIA_PROVINCE);

		assertThat(service.createProvince(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("10"))).isEqualTo(VALENCIA_PROVINCE);
	}

	@Test
	@DisplayName("createProvince lanza TerritoryCodeAlreadyExistsException si el código existe")
	void createProvinceRejectsDuplicatedCode() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));

		assertThatThrownBy(() -> service.createProvince(new ProvinceCode("46"), "X", new AutonomousCommunityCode("10")))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
	}

	@Test
	@DisplayName("createProvince lanza InvalidTerritoryReferenceException si la comunidad no existe")
	void createProvinceRejectsUnknownCommunity() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.empty());
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.createProvince(new ProvinceCode("46"), "X", new AutonomousCommunityCode("99")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(provinceRepository, never()).createProvince(any());
	}

	@Test
	@DisplayName("updateProvince permite cambiar de comunidad si la nueva existe")
	void updateProvinceCanMoveToAnotherCommunity() {
		Province moved = new Province(new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("01"));
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("01")))
				.thenReturn(Optional.of(new AutonomousCommunity(new AutonomousCommunityCode("01"), "Andalucía")));
		when(provinceRepository.updateProvince(moved)).thenReturn(moved);

		assertThat(service.updateProvince(new ProvinceCode("46"), new ProvinceCode("46"), "Valencia/València", new AutonomousCommunityCode("01"))).isEqualTo(moved);
	}

	@Test
	@DisplayName("deleteProvince lanza TerritoryInUseException si tiene municipios")
	void deleteProvinceRejectsWhenItHasMunicipalities() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(municipalityRepository.provinceHasMunicipalities(new ProvinceCode("46"))).thenReturn(true);

		assertThatThrownBy(() -> service.deleteProvince(new ProvinceCode("46"))).isInstanceOf(TerritoryInUseException.class);
		verify(provinceRepository, never()).deleteProvince(any());
	}

	@Test
	@DisplayName("updateProvince lanza ProvinceNotFoundException si no existe")
	void updateProvinceThrowsWhenMissing() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateProvince(new ProvinceCode("99"), new ProvinceCode("99"), "X", new AutonomousCommunityCode("10"))).isInstanceOf(ProvinceNotFoundException.class);
	}

	@Test
	@DisplayName("updateProvince lanza InvalidTerritoryReferenceException si la nueva comunidad no existe")
	void updateProvinceRejectsUnknownCommunity() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateProvince(new ProvinceCode("46"), new ProvinceCode("46"), "X", new AutonomousCommunityCode("99")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(provinceRepository, never()).updateProvince(any());
	}

	@Test
	@DisplayName("deleteProvince borra la provincia si no tiene municipios")
	void deleteProvinceDeletesWhenEmpty() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(municipalityRepository.provinceHasMunicipalities(new ProvinceCode("46"))).thenReturn(false);

		service.deleteProvince(new ProvinceCode("46"));

		verify(provinceRepository).deleteProvince(new ProvinceCode("46"));
	}

	@Test
	@DisplayName("deleteProvince lanza ProvinceNotFoundException si no existe")
	void deleteProvinceThrowsWhenMissing() {
		when(provinceRepository.findProvinceByCode(new ProvinceCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.deleteProvince(new ProvinceCode("99"))).isInstanceOf(ProvinceNotFoundException.class);
	}

	@Test
	@DisplayName("updateProvince con un código nuevo cambia la clave y renumera los municipios")
	void updateProvinceChangesCodeAndRenumbersMunicipalities() {
		ProvinceCode newCode = new ProvinceCode("99");
		Province changed = new Province(newCode, "Valencia", new AutonomousCommunityCode("10"));
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(provinceRepository.findProvinceByCode(newCode)).thenReturn(Optional.empty());
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(municipalityRepository.findMunicipalitiesByProvinceCode(new ProvinceCode("46"))).thenReturn(List.of(
				new Municipality(new MunicipalityCode("46017"), "Alzira", new ProvinceCode("46")),
				new Municipality(new MunicipalityCode("46250"), "València", new ProvinceCode("46"))));
		when(provinceRepository.updateProvince(changed)).thenReturn(changed);

		assertThat(service.updateProvince(new ProvinceCode("46"), newCode, "Valencia", new AutonomousCommunityCode("10"))).isEqualTo(changed);
		InOrder order = inOrder(provinceRepository, municipalityRepository);
		order.verify(provinceRepository).changeProvinceCode(new ProvinceCode("46"), newCode);
		order.verify(municipalityRepository).changeMunicipalityCode(new MunicipalityCode("46017"), new MunicipalityCode("99017"));
		order.verify(municipalityRepository).changeMunicipalityCode(new MunicipalityCode("46250"), new MunicipalityCode("99250"));
		order.verify(provinceRepository).updateProvince(changed);
	}

	@Test
	@DisplayName("updateProvince lanza TerritoryCodeAlreadyExistsException si el código nuevo está ocupado")
	void updateProvinceRejectsDuplicatedCode() {
		ProvinceCode newCode = new ProvinceCode("03");
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(provinceRepository.findProvinceByCode(newCode))
				.thenReturn(Optional.of(new Province(newCode, "Alicante/Alacant", new AutonomousCommunityCode("10"))));

		assertThatThrownBy(() -> service.updateProvince(new ProvinceCode("46"), newCode, "X", new AutonomousCommunityCode("10")))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
		verify(provinceRepository, never()).changeProvinceCode(any(), any());
		verify(municipalityRepository, never()).changeMunicipalityCode(any(), any());
		verify(provinceRepository, never()).updateProvince(any());
	}

	@Test
	@DisplayName("updateProvince no cambia ningún código si la comunidad no existe")
	void updateProvinceKeepsCodesWhenCommunityIsUnknown() {
		ProvinceCode newCode = new ProvinceCode("99");
		when(provinceRepository.findProvinceByCode(new ProvinceCode("46"))).thenReturn(Optional.of(VALENCIA_PROVINCE));
		when(provinceRepository.findProvinceByCode(newCode)).thenReturn(Optional.empty());
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("77"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateProvince(new ProvinceCode("46"), newCode, "X", new AutonomousCommunityCode("77")))
				.isInstanceOf(InvalidTerritoryReferenceException.class);
		verify(provinceRepository, never()).changeProvinceCode(any(), any());
		verify(municipalityRepository, never()).changeMunicipalityCode(any(), any());
		verify(provinceRepository, never()).updateProvince(any());
	}
}
