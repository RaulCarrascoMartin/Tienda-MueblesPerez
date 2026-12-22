package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.AutonomousCommunityEntity;
import java.util.List;
import java.util.Optional;

public interface AutonomousCommunityDao {

	Optional<AutonomousCommunityEntity> findById(String code);

	List<AutonomousCommunityEntity> findAllOrderedByName();

	void insert(AutonomousCommunityEntity entity);

	void delete(AutonomousCommunityEntity entity);

	void flush();

	
	void updateCode(String currentCode, String newCode);
}
