package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service;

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

public class TerritoryServiceImpl implements TerritoryService {

	private final TerritoryRepository repository;

	public TerritoryServiceImpl(TerritoryRepository repository) {
		this.repository = repository;
	}

	@Override
	public List<AutonomousCommunity> findAutonomousCommunities() {
		return repository.findAllAutonomousCommunities();
	}

	@Override
	public AutonomousCommunity getAutonomousCommunity(AutonomousCommunityCode code) {
		return repository.findAutonomousCommunityByCode(code)
				.orElseThrow(() -> new AutonomousCommunityNotFoundException(code.value()));
	}

	@Override
	public AutonomousCommunity createAutonomousCommunity(AutonomousCommunityCode code, String name) {
		if (repository.findAutonomousCommunityByCode(code).isPresent()) {
			throw new TerritoryCodeAlreadyExistsException(
					"Ya existe la comunidad autónoma con código " + code.value());
		}
		return repository.createAutonomousCommunity(new AutonomousCommunity(code, name));
	}

	@Override
	public AutonomousCommunity updateAutonomousCommunity(AutonomousCommunityCode code, String name) {
		getAutonomousCommunity(code);
		return repository.updateAutonomousCommunity(new AutonomousCommunity(code, name));
	}

	@Override
	public void deleteAutonomousCommunity(AutonomousCommunityCode code) {
		getAutonomousCommunity(code);
		if (repository.autonomousCommunityHasProvinces(code)) {
			throw new TerritoryInUseException(
					"No se puede borrar la comunidad autónoma " + code.value() + " porque tiene provincias");
		}
		repository.deleteAutonomousCommunity(code);
	}

	@Override
	public List<Province> findProvinces(AutonomousCommunityCode autonomousCommunityCode) {
		if (autonomousCommunityCode == null) {
			return repository.findAllProvinces();
		}
		return repository.findProvincesByAutonomousCommunityCode(autonomousCommunityCode);
	}

	@Override
	public Province getProvince(ProvinceCode code) {
		return repository.findProvinceByCode(code).orElseThrow(() -> new ProvinceNotFoundException(code.value()));
	}

	@Override
	public Province createProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode) {
		if (repository.findProvinceByCode(code).isPresent()) {
			throw new TerritoryCodeAlreadyExistsException("Ya existe la provincia con código " + code.value());
		}
		requireAutonomousCommunity(autonomousCommunityCode);
		return repository.createProvince(new Province(code, name, autonomousCommunityCode));
	}

	@Override
	public Province updateProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode) {
		getProvince(code);
		requireAutonomousCommunity(autonomousCommunityCode);
		return repository.updateProvince(new Province(code, name, autonomousCommunityCode));
	}

	@Override
	public void deleteProvince(ProvinceCode code) {
		getProvince(code);
		if (repository.provinceHasMunicipalities(code)) {
			throw new TerritoryInUseException(
					"No se puede borrar la provincia " + code.value() + " porque tiene municipios");
		}
		repository.deleteProvince(code);
	}

	@Override
	public List<Municipality> findMunicipalities(ProvinceCode provinceCode) {
		return repository.findMunicipalitiesByProvinceCode(provinceCode);
	}

	@Override
	public Municipality getMunicipality(MunicipalityCode code) {
		return repository.findMunicipalityByCode(code)
				.orElseThrow(() -> new MunicipalityNotFoundException(code.value()));
	}

	@Override
	public Municipality createMunicipality(MunicipalityCode code, String name, ProvinceCode provinceCode) {
		if (repository.findMunicipalityByCode(code).isPresent()) {
			throw new TerritoryCodeAlreadyExistsException("Ya existe el municipio con código " + code.value());
		}
		requireProvince(provinceCode);
		return repository.createMunicipality(new Municipality(code, name, provinceCode));
	}

	@Override
	public Municipality updateMunicipality(MunicipalityCode code, String name, ProvinceCode provinceCode) {
		getMunicipality(code);
		requireProvince(provinceCode);
		return repository.updateMunicipality(new Municipality(code, name, provinceCode));
	}

	@Override
	public void deleteMunicipality(MunicipalityCode code) {
		getMunicipality(code);
		repository.deleteMunicipality(code);
	}

	@Override
	public boolean municipalityExists(MunicipalityCode code) {
		return repository.findMunicipalityByCode(code).isPresent();
	}

	private void requireAutonomousCommunity(AutonomousCommunityCode code) {
		if (repository.findAutonomousCommunityByCode(code).isEmpty()) {
			throw new InvalidTerritoryReferenceException(
					"No existe la comunidad autónoma con código " + code.value());
		}
	}

	private void requireProvince(ProvinceCode code) {
		if (repository.findProvinceByCode(code).isEmpty()) {
			throw new InvalidTerritoryReferenceException("No existe la provincia con código " + code.value());
		}
	}
}
