package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.impl;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity.AutonomousCommunityRepository;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.AutonomousCommunityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.AutonomousCommunityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.mapper.TerritoryPersistenceMapper;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class AutonomousCommunityRepositoryImpl implements AutonomousCommunityRepository {

	private final AutonomousCommunityDao autonomousCommunityDao;
	private final TerritoryPersistenceMapper mapper;

	public AutonomousCommunityRepositoryImpl(AutonomousCommunityDao autonomousCommunityDao, TerritoryPersistenceMapper mapper) {
		this.autonomousCommunityDao = autonomousCommunityDao;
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
	public void changeAutonomousCommunityCode(AutonomousCommunityCode currentCode, AutonomousCommunityCode newCode) {
		autonomousCommunityDao.updateCode(currentCode.value(), newCode.value());
	}

	private AutonomousCommunityEntity loadCommunity(AutonomousCommunityCode code) {
		return autonomousCommunityDao.findById(code.value())
				.orElseThrow(() -> new IllegalStateException("Comunidad autónoma inexistente: " + code.value()));
	}
}
