package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.impl;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province.ProvinceRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.AutonomousCommunityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.ProvinceDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.AutonomousCommunityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.mapper.TerritoryPersistenceMapper;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class ProvinceRepositoryImpl implements ProvinceRepository {

	private final AutonomousCommunityDao autonomousCommunityDao;
	private final ProvinceDao provinceDao;
	private final TerritoryPersistenceMapper mapper;

	public ProvinceRepositoryImpl(AutonomousCommunityDao autonomousCommunityDao, ProvinceDao provinceDao, TerritoryPersistenceMapper mapper) {
		this.autonomousCommunityDao = autonomousCommunityDao;
		this.provinceDao = provinceDao;
		this.mapper = mapper;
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
		ProvinceEntity entity = mapper.toNewEntity(province, loadCommunity(province.autonomousCommunity().code()));
		provinceDao.insert(entity);
		provinceDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public Province updateProvince(Province province) {
		ProvinceEntity entity = loadProvince(province.code());
		mapper.updateManagedEntity(entity, province, loadCommunity(province.autonomousCommunity().code()));
		provinceDao.flush();
		return mapper.toModel(entity);
	}

	@Override
	public void deleteProvince(ProvinceCode code) {
		provinceDao.delete(loadProvince(code));
		provinceDao.flush();
	}

	@Override
	public void changeProvinceCode(ProvinceCode currentCode, ProvinceCode newCode) {
		provinceDao.updateCode(currentCode.value(), newCode.value());
	}

	private AutonomousCommunityEntity loadCommunity(AutonomousCommunityCode code) {
		return autonomousCommunityDao.findById(code.value())
				.orElseThrow(() -> new IllegalStateException("Comunidad autónoma inexistente: " + code.value()));
	}

	private ProvinceEntity loadProvince(ProvinceCode code) {
		return provinceDao.findById(code.value()).orElseThrow(() -> new IllegalStateException("Provincia inexistente: " + code.value()));
	}
}
