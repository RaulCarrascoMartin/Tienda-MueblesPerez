package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.impl;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.municipality.MunicipalityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.MunicipalityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.ProvinceDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.MunicipalityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.mapper.TerritoryPersistenceMapper;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class MunicipalityRepositoryImpl implements MunicipalityRepository {

	private final ProvinceDao provinceDao;
	private final MunicipalityDao municipalityDao;
	private final TerritoryPersistenceMapper mapper;

	public MunicipalityRepositoryImpl(ProvinceDao provinceDao, MunicipalityDao municipalityDao, TerritoryPersistenceMapper mapper) {
		this.provinceDao = provinceDao;
		this.municipalityDao = municipalityDao;
		this.mapper = mapper;
	}

	@Override
	public boolean provinceHasMunicipalities(ProvinceCode code) {
		return municipalityDao.existsByProvinceCode(code.value());
	}

	@Override
	public List<Municipality> findMunicipalitiesByProvinceCode(ProvinceCode provinceCode) {
		return municipalityDao.findByProvinceCodeOrderedByName(provinceCode.value()).stream().map(mapper::toModel).toList();
	}

	@Override
	public Optional<Municipality> findMunicipalityByCode(MunicipalityCode code) {
		return municipalityDao.findById(code.value()).map(mapper::toModel);
	}

	@Override
	public Municipality createMunicipality(Municipality municipality) {
		MunicipalityEntity entity = mapper.toNewEntity(municipality, loadProvince(municipality.province().code()));
		municipalityDao.insert(entity);
		municipalityDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public Municipality updateMunicipality(Municipality municipality) {
		MunicipalityEntity entity = loadMunicipality(municipality.code());
		mapper.updateManagedEntity(entity, municipality);
		municipalityDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public void deleteMunicipality(MunicipalityCode code) {
		municipalityDao.delete(loadMunicipality(code));
		municipalityDao.flush();
	}

	@Override
	public void changeMunicipalityCode(MunicipalityCode currentCode, MunicipalityCode newCode) {
		municipalityDao.updateCode(currentCode.value(), newCode.value(), loadProvince(newCode.provinceCode()));
	}

	private ProvinceEntity loadProvince(ProvinceCode code) {
		return provinceDao.findById(code.value()).orElseThrow(() -> new IllegalStateException("Provincia inexistente: " + code.value()));
	}

	private MunicipalityEntity loadMunicipality(MunicipalityCode code) {
		return municipalityDao.findById(code.value())
				.orElseThrow(() -> new IllegalStateException("Municipio inexistente: " + code.value()));
	}
}
