package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.impl;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.inOrder;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.autonomousCommunity.AutonomousCommunityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryInUseException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity.AutonomousCommunityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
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
class AutonomousCommunityServiceImplTest {

	private static final AutonomousCommunity VALENCIA_COMMUNITY = new AutonomousCommunity(new AutonomousCommunityCode("10"), "Comunitat Valenciana");

	@Mock
	private AutonomousCommunityRepository autonomousCommunityRepository;

	@Mock
	private ProvinceRepository provinceRepository;

	@InjectMocks
	private AutonomousCommunityServiceImpl service;

	@Test
	@DisplayName("createAutonomousCommunity guarda la comunidad si el código es nuevo")
	void createAutonomousCommunitySavesWhenCodeIsNew() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.empty());
		when(autonomousCommunityRepository.createAutonomousCommunity(VALENCIA_COMMUNITY)).thenReturn(VALENCIA_COMMUNITY);

		assertThat(service.createAutonomousCommunity(new AutonomousCommunityCode("10"), "Comunitat Valenciana")).isEqualTo(VALENCIA_COMMUNITY);
	}

	@Test
	@DisplayName("createAutonomousCommunity lanza TerritoryCodeAlreadyExistsException si el código existe")
	void createAutonomousCommunityRejectsDuplicatedCode() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));

		assertThatThrownBy(() -> service.createAutonomousCommunity(new AutonomousCommunityCode("10"), "Otra"))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
		verify(autonomousCommunityRepository, never()).createAutonomousCommunity(any());
	}

	@Test
	@DisplayName("updateAutonomousCommunity lanza AutonomousCommunityNotFoundException si no existe")
	void updateAutonomousCommunityThrowsWhenMissing() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.updateAutonomousCommunity(new AutonomousCommunityCode("99"), new AutonomousCommunityCode("99"), "X"))
				.isInstanceOf(AutonomousCommunityNotFoundException.class);
	}

	@Test
	@DisplayName("deleteAutonomousCommunity lanza TerritoryInUseException si tiene provincias")
	void deleteAutonomousCommunityRejectsWhenItHasProvinces() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(provinceRepository.autonomousCommunityHasProvinces(new AutonomousCommunityCode("10"))).thenReturn(true);

		assertThatThrownBy(() -> service.deleteAutonomousCommunity(new AutonomousCommunityCode("10"))).isInstanceOf(TerritoryInUseException.class);
		verify(autonomousCommunityRepository, never()).deleteAutonomousCommunity(any());
	}

	@Test
	@DisplayName("deleteAutonomousCommunity borra la comunidad si no tiene provincias")
	void deleteAutonomousCommunityDeletesWhenEmpty() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(provinceRepository.autonomousCommunityHasProvinces(new AutonomousCommunityCode("10"))).thenReturn(false);

		service.deleteAutonomousCommunity(new AutonomousCommunityCode("10"));

		verify(autonomousCommunityRepository).deleteAutonomousCommunity(new AutonomousCommunityCode("10"));
	}

	@Test
	@DisplayName("findAutonomousCommunities devuelve las comunidades del repositorio")
	void findAutonomousCommunitiesReturnsRepositoryList() {
		when(autonomousCommunityRepository.findAllAutonomousCommunities()).thenReturn(List.of(VALENCIA_COMMUNITY));

		assertThat(service.findAutonomousCommunities()).containsExactly(VALENCIA_COMMUNITY);
	}

	@Test
	@DisplayName("getAutonomousCommunity devuelve la comunidad si existe")
	void getAutonomousCommunityReturnsExisting() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));

		assertThat(service.getAutonomousCommunity(new AutonomousCommunityCode("10"))).isEqualTo(VALENCIA_COMMUNITY);
	}

	@Test
	@DisplayName("getAutonomousCommunity lanza AutonomousCommunityNotFoundException si no existe")
	void getAutonomousCommunityThrowsWhenMissing() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.getAutonomousCommunity(new AutonomousCommunityCode("99")))
				.isInstanceOf(AutonomousCommunityNotFoundException.class);
	}

	@Test
	@DisplayName("updateAutonomousCommunity devuelve la comunidad actualizada")
	void updateAutonomousCommunityReturnsUpdated() {
		AutonomousCommunity renamed = new AutonomousCommunity(new AutonomousCommunityCode("10"), "Valenciana");
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(autonomousCommunityRepository.updateAutonomousCommunity(renamed)).thenReturn(renamed);

		assertThat(service.updateAutonomousCommunity(new AutonomousCommunityCode("10"), new AutonomousCommunityCode("10"), "Valenciana")).isEqualTo(renamed);
	}

	@Test
	@DisplayName("deleteAutonomousCommunity lanza AutonomousCommunityNotFoundException si no existe")
	void deleteAutonomousCommunityThrowsWhenMissing() {
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("99"))).thenReturn(Optional.empty());

		assertThatThrownBy(() -> service.deleteAutonomousCommunity(new AutonomousCommunityCode("99")))
				.isInstanceOf(AutonomousCommunityNotFoundException.class);
	}

	@Test
	@DisplayName("updateAutonomousCommunity con un código nuevo libre cambia la clave y devuelve la comunidad")
	void updateAutonomousCommunityChangesCode() {
		AutonomousCommunityCode newCode = new AutonomousCommunityCode("30");
		AutonomousCommunity changed = new AutonomousCommunity(newCode, "Valenciana");
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(newCode)).thenReturn(Optional.empty());
		when(autonomousCommunityRepository.updateAutonomousCommunity(changed)).thenReturn(changed);

		assertThat(service.updateAutonomousCommunity(new AutonomousCommunityCode("10"), newCode, "Valenciana")).isEqualTo(changed);
		InOrder order = inOrder(autonomousCommunityRepository);
		order.verify(autonomousCommunityRepository).changeAutonomousCommunityCode(new AutonomousCommunityCode("10"), newCode);
		order.verify(autonomousCommunityRepository).updateAutonomousCommunity(changed);
	}

	@Test
	@DisplayName("updateAutonomousCommunity lanza TerritoryCodeAlreadyExistsException si el código nuevo está ocupado")
	void updateAutonomousCommunityRejectsDuplicatedCode() {
		AutonomousCommunityCode newCode = new AutonomousCommunityCode("01");
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(new AutonomousCommunityCode("10"))).thenReturn(Optional.of(VALENCIA_COMMUNITY));
		when(autonomousCommunityRepository.findAutonomousCommunityByCode(newCode))
				.thenReturn(Optional.of(new AutonomousCommunity(newCode, "Andalucía")));

		assertThatThrownBy(() -> service.updateAutonomousCommunity(new AutonomousCommunityCode("10"), newCode, "X"))
				.isInstanceOf(TerritoryCodeAlreadyExistsException.class);
		verify(autonomousCommunityRepository, never()).changeAutonomousCommunityCode(any(), any());
		verify(autonomousCommunityRepository, never()).updateAutonomousCommunity(any());
	}
}
