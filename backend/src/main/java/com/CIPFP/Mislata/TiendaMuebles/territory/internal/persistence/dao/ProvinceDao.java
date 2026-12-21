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

	/**
	 * Cambia la clave primaria con una actualización directa: JPA no permite cambiarla en una entidad
	 * cargada. Guarda antes lo pendiente y después olvida las entidades cargadas.
	 */
	void updateCode(String currentCode, String newCode);
}
