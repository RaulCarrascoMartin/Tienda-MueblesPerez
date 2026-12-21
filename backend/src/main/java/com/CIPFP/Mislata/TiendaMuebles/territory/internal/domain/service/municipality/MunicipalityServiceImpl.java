package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryReferenceException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.municipality.MunicipalityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.municipality.MunicipalityRepository;
import java.util.List;

public class MunicipalityServiceImpl implements MunicipalityService {

	private final ProvinceRepository provinceRepository;
	private final MunicipalityRepository municipalityRepository;

	public MunicipalityServiceImpl(ProvinceRepository provinceRepository, MunicipalityRepository municipalityRepository) {
		this.provinceRepository = provinceRepository;
		this.municipalityRepository = municipalityRepository;
	}

	@Override
	public List<Municipality> findMunicipalities(ProvinceCode provinceCode) {
		return municipalityRepository.findMunicipalitiesByProvinceCode(provinceCode);
	}

	@Override
	public Municipality getMunicipality(MunicipalityCode code) {
		return municipalityRepository.findMunicipalityByCode(code)
				.orElseThrow(() -> new MunicipalityNotFoundException(code.value()));
	}

	@Override
	public Municipality createMunicipality(MunicipalityCode code, String name) {
		requireFreeCode(code);
		ProvinceCode provinceCode = code.provinceCode();
		requireProvince(provinceCode);
		return municipalityRepository.createMunicipality(new Municipality(code, name, provinceCode));
	}

	@Override
	public Municipality updateMunicipality(MunicipalityCode currentCode, MunicipalityCode newCode, String name) {
		Municipality current = getMunicipality(currentCode);
		ProvinceCode provinceCode = current.provinceCode();
		if (!newCode.equals(currentCode)) {
			requireFreeCode(newCode);
			provinceCode = newCode.provinceCode();
			requireProvince(provinceCode);
			municipalityRepository.changeMunicipalityCode(currentCode, newCode);
		}
		return municipalityRepository.updateMunicipality(new Municipality(newCode, name, provinceCode));
	}

	@Override
	public void deleteMunicipality(MunicipalityCode code) {
		getMunicipality(code);
		municipalityRepository.deleteMunicipality(code);
	}

	@Override
	public boolean municipalityExists(MunicipalityCode code) {
		return municipalityRepository.findMunicipalityByCode(code).isPresent();
	}

	private void requireFreeCode(MunicipalityCode code) {
		if (municipalityRepository.findMunicipalityByCode(code).isPresent()) {
			throw new TerritoryCodeAlreadyExistsException("Ya existe el municipio con código " + code.value());
		}
	}

	private void requireProvince(ProvinceCode code) {
		if (provinceRepository.findProvinceByCode(code).isEmpty()) {
			throw new InvalidTerritoryReferenceException("No existe la provincia con código " + code.value());
		}
	}
}
