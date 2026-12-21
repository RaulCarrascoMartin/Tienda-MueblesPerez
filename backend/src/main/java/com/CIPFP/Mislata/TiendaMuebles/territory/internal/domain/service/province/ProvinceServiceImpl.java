package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryReferenceException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.province.ProvinceNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryInUseException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity.AutonomousCommunityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.municipality.MunicipalityRepository;
import java.util.List;

public class ProvinceServiceImpl implements ProvinceService {

	private final AutonomousCommunityRepository autonomousCommunityRepository;
	private final ProvinceRepository provinceRepository;
	private final MunicipalityRepository municipalityRepository;

	public ProvinceServiceImpl(AutonomousCommunityRepository autonomousCommunityRepository, ProvinceRepository provinceRepository, MunicipalityRepository municipalityRepository) {
		this.autonomousCommunityRepository = autonomousCommunityRepository;
		this.provinceRepository = provinceRepository;
		this.municipalityRepository = municipalityRepository;
	}

	@Override
	public List<Province> findProvinces(AutonomousCommunityCode autonomousCommunityCode) {
		if (autonomousCommunityCode == null) {
			return provinceRepository.findAllProvinces();
		}
		return provinceRepository.findProvincesByAutonomousCommunityCode(autonomousCommunityCode);
	}

	@Override
	public Province getProvince(ProvinceCode code) {
		return provinceRepository.findProvinceByCode(code).orElseThrow(() -> new ProvinceNotFoundException(code.value()));
	}

	@Override
	public Province createProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode) {
		requireFreeCode(code);
		requireAutonomousCommunity(autonomousCommunityCode);
		return provinceRepository.createProvince(new Province(code, name, autonomousCommunityCode));
	}

	@Override
	public Province updateProvince(ProvinceCode currentCode, ProvinceCode newCode, String name,
			AutonomousCommunityCode autonomousCommunityCode) {
		getProvince(currentCode);
		boolean codeChanges = !newCode.equals(currentCode);
		if (codeChanges) {
			requireFreeCode(newCode);
		}
		requireAutonomousCommunity(autonomousCommunityCode);
		if (codeChanges) {
			changeCode(currentCode, newCode);
		}
		return provinceRepository.updateProvince(new Province(newCode, name, autonomousCommunityCode));
	}

	@Override
	public void deleteProvince(ProvinceCode code) {
		getProvince(code);
		if (municipalityRepository.provinceHasMunicipalities(code)) {
			throw new TerritoryInUseException(
					"No se puede borrar la provincia " + code.value() + " porque tiene municipios");
		}
		provinceRepository.deleteProvince(code);
	}

	/** Las dos primeras cifras de un municipio son su provincia, así que sus códigos cambian con ella. */
	private void changeCode(ProvinceCode currentCode, ProvinceCode newCode) {
		List<Municipality> municipalities = municipalityRepository.findMunicipalitiesByProvinceCode(currentCode);
		provinceRepository.changeProvinceCode(currentCode, newCode);
		for (Municipality municipality : municipalities) {
			municipalityRepository.changeMunicipalityCode(municipality.code(),
					municipality.code().withProvinceCode(newCode));
		}
	}

	private void requireFreeCode(ProvinceCode code) {
		if (provinceRepository.findProvinceByCode(code).isPresent()) {
			throw new TerritoryCodeAlreadyExistsException("Ya existe la provincia con código " + code.value());
		}
	}

	private void requireAutonomousCommunity(AutonomousCommunityCode code) {
		if (autonomousCommunityRepository.findAutonomousCommunityByCode(code).isEmpty()) {
			throw new InvalidTerritoryReferenceException(
					"No existe la comunidad autónoma con código " + code.value());
		}
	}
}
