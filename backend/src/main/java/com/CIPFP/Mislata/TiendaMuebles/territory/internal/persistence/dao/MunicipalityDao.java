package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.MunicipalityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import java.util.List;
import java.util.Optional;

public interface MunicipalityDao {

	Optional<MunicipalityEntity> findById(String code);

	List<MunicipalityEntity> findByProvinceCodeOrderedByName(String provinceCode);

	boolean existsByProvinceCode(String provinceCode);

	void insert(MunicipalityEntity entity);

	void delete(MunicipalityEntity entity);

	void flush();

	
	void updateCode(String currentCode, String newCode, ProvinceEntity province);
}
