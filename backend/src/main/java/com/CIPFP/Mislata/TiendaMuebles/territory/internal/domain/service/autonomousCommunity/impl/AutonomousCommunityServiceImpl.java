package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.impl;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity.AutonomousCommunityService;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.autonomousCommunity.AutonomousCommunityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryInUseException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity.AutonomousCommunityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
import java.util.List;

public class AutonomousCommunityServiceImpl implements AutonomousCommunityService {

	private final AutonomousCommunityRepository autonomousCommunityRepository;
	private final ProvinceRepository provinceRepository;

	public AutonomousCommunityServiceImpl(AutonomousCommunityRepository autonomousCommunityRepository, ProvinceRepository provinceRepository) {
		this.autonomousCommunityRepository = autonomousCommunityRepository;
		this.provinceRepository = provinceRepository;
	}

	@Override
	public List<AutonomousCommunity> findAutonomousCommunities() {
		return autonomousCommunityRepository.findAllAutonomousCommunities();
	}

	@Override
	public AutonomousCommunity getAutonomousCommunity(AutonomousCommunityCode code) {
		return autonomousCommunityRepository.findAutonomousCommunityByCode(code)
				.orElseThrow(() -> new AutonomousCommunityNotFoundException(code.value()));
	}

	@Override
	public AutonomousCommunity createAutonomousCommunity(AutonomousCommunityCode code, String name) {
		requireFreeCode(code);
		return autonomousCommunityRepository.createAutonomousCommunity(new AutonomousCommunity(code, name));
	}

	@Override
	public AutonomousCommunity updateAutonomousCommunity(AutonomousCommunityCode currentCode,
			AutonomousCommunityCode newCode, String name) {
		requireExistingAutonomousCommunity(currentCode);
		if (!newCode.equals(currentCode)) {
			requireFreeCode(newCode);
			autonomousCommunityRepository.changeAutonomousCommunityCode(currentCode, newCode);
		}
		return autonomousCommunityRepository.updateAutonomousCommunity(new AutonomousCommunity(newCode, name));
	}

	@Override
	public void deleteAutonomousCommunity(AutonomousCommunityCode code) {
		requireExistingAutonomousCommunity(code);
		if (provinceRepository.autonomousCommunityHasProvinces(code)) {
			throw new TerritoryInUseException(
					"No se puede borrar la comunidad autónoma " + code.value() + " porque tiene provincias");
		}
		autonomousCommunityRepository.deleteAutonomousCommunity(code);
	}

	private void requireExistingAutonomousCommunity(AutonomousCommunityCode code) {
		getAutonomousCommunity(code);
	}

	private void requireFreeCode(AutonomousCommunityCode code) {
		if (autonomousCommunityRepository.findAutonomousCommunityByCode(code).isPresent()) {
			throw new TerritoryCodeAlreadyExistsException(
					"Ya existe la comunidad autónoma con código " + code.value());
		}
	}
}
