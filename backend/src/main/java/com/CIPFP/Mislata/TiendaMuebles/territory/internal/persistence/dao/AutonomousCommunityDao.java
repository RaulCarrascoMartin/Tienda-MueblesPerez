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

	/**
	 * Cambia la clave primaria con una actualización directa: JPA no permite cambiarla en una entidad
	 * cargada. Guarda antes lo pendiente y después olvida las entidades cargadas.
	 */
	void updateCode(String currentCode, String newCode);
}
