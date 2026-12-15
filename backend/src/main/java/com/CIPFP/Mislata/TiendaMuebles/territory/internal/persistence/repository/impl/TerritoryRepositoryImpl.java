package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.impl;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.TerritoryRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.AutonomousCommunityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.MunicipalityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.ProvinceDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.AutonomousCommunityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.MunicipalityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.mapper.TerritoryPersistenceMapper;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class TerritoryRepositoryImpl implements TerritoryRepository {

	private final AutonomousCommunityDao autonomousCommunityDao;
	private final ProvinceDao provinceDao;
	private final MunicipalityDao municipalityDao;
	private final TerritoryPersistenceMapper mapper;

	public TerritoryRepositoryImpl(AutonomousCommunityDao autonomousCommunityDao, ProvinceDao provinceDao,
			MunicipalityDao municipalityDao, TerritoryPersistenceMapper mapper) {
		this.autonomousCommunityDao = autonomousCommunityDao;
		this.provinceDao = provinceDao;
		this.municipalityDao = municipalityDao;
		this.mapper = mapper;
	}

	@Override
	public List<AutonomousCommunity> findAllAutonomousCommunities() {
		return autonomousCommunityDao.findAllOrderedByName().stream().map(mapper::toModel).toList();
	}

	@Override
	public Optional<AutonomousCommunity> findAutonomousCommunityByCode(AutonomousCommunityCode code) {
		return autonomousCommunityDao.findById(code.value()).map(mapper::toModel);
	}

	@Override
	public AutonomousCommunity createAutonomousCommunity(AutonomousCommunity community) {
		AutonomousCommunityEntity entity = mapper.toNewEntity(community);
		autonomousCommunityDao.insert(entity);
		autonomousCommunityDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public AutonomousCommunity updateAutonomousCommunity(AutonomousCommunity community) {
		AutonomousCommunityEntity entity = loadCommunity(community.code());
		mapper.updateManagedEntity(entity, community);
		autonomousCommunityDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public void deleteAutonomousCommunity(AutonomousCommunityCode code) {
		autonomousCommunityDao.delete(loadCommunity(code));
		autonomousCommunityDao.flush();
	}

	@Override
	public boolean autonomousCommunityHasProvinces(AutonomousCommunityCode code) {
		return provinceDao.existsByAutonomousCommunityCode(code.value());
	}

	@Override
	public List<Province> findAllProvinces() {
		return provinceDao.findAllOrderedByName().stream().map(mapper::toModel).toList();
	}

	@Override
	public List<Province> findProvincesByAutonomousCommunityCode(AutonomousCommunityCode autonomousCommunityCode) {
		return provinceDao.findByAutonomousCommunityCodeOrderedByName(autonomousCommunityCode.value()).stream()
				.map(mapper::toModel).toList();
	}

	@Override
	public Optional<Province> findProvinceByCode(ProvinceCode code) {
		return provinceDao.findById(code.value()).map(mapper::toModel);
	}

	@Override
	public Province createProvince(Province province) {
		ProvinceEntity entity = mapper.toNewEntity(province, loadCommunity(province.autonomousCommunityCode()));
		provinceDao.insert(entity);
		provinceDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public Province updateProvince(Province province) {
		ProvinceEntity entity = loadProvince(province.code());
		mapper.updateManagedEntity(entity, province, loadCommunity(province.autonomousCommunityCode()));
		provinceDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public void deleteProvince(ProvinceCode code) {
		provinceDao.delete(loadProvince(code));
		provinceDao.flush();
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
		MunicipalityEntity entity = mapper.toNewEntity(municipality, loadProvince(municipality.provinceCode()));
		municipalityDao.insert(entity);
		municipalityDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public Municipality updateMunicipality(Municipality municipality) {
		MunicipalityEntity entity = loadMunicipality(municipality.code());
		mapper.updateManagedEntity(entity, municipality, loadProvince(municipality.provinceCode()));
		municipalityDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public void deleteMunicipality(MunicipalityCode code) {
		municipalityDao.delete(loadMunicipality(code));
		municipalityDao.flush();
	}

	private AutonomousCommunityEntity loadCommunity(AutonomousCommunityCode code) {
		return autonomousCommunityDao.findById(code.value())
				.orElseThrow(() -> new IllegalStateException("Comunidad autónoma inexistente: " + code.value()));
	}

	private ProvinceEntity loadProvince(ProvinceCode code) {
		return provinceDao.findById(code.value()).orElseThrow(() -> new IllegalStateException("Provincia inexistente: " + code.value()));
	}

	private MunicipalityEntity loadMunicipality(MunicipalityCode code) {
		return municipalityDao.findById(code.value())
				.orElseThrow(() -> new IllegalStateException("Municipio inexistente: " + code.value()));
	}
}
