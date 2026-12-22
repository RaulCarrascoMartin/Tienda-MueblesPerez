package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import java.util.List;
import java.util.Optional;

public interface ProvinceDao {

	Optional<ProvinceEntity> findById(String code);

	List<ProvinceEntity> findAllOrderedByName();

	List<ProvinceEntity> findByAutonomousCommunityCodeOrderedByName(String autonomousCommunityCode);

	boolean existsByAutonomousCommunityCode(String autonomousCommunityCode);

	void insert(ProvinceEntity entity);

	void delete(ProvinceEntity entity);

	void flush();

	
	void updateCode(String currentCode, String newCode);
}
