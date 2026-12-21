package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.impl.jpa;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.AutonomousCommunityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.AutonomousCommunityEntity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class AutonomousCommunityDaoJpa implements AutonomousCommunityDao {

	@PersistenceContext
	private EntityManager entityManager;

	@Override
	public List<AutonomousCommunityEntity> findAllOrderedByName() {
		return entityManager
				.createQuery("select c from AutonomousCommunityEntity c order by c.name", AutonomousCommunityEntity.class)
				.getResultList();
	}

	@Override
	public Optional<AutonomousCommunityEntity> findById(String code) {
		return Optional.ofNullable(entityManager.find(AutonomousCommunityEntity.class, code));
	}

	@Override
	public void insert(AutonomousCommunityEntity entity) {
		entityManager.persist(entity);
	}

	@Override
	public void delete(AutonomousCommunityEntity entity) {
		entityManager.remove(entity);
	}

	@Override
	public void flush() {
		entityManager.flush();
	}

	@Override
	public void updateCode(String currentCode, String newCode) {
		entityManager.flush();
		entityManager
				.createQuery("update AutonomousCommunityEntity e set e.code = :newCode where e.code = :currentCode")
				.setParameter("newCode", newCode)
				.setParameter("currentCode", currentCode)
				.executeUpdate();
		entityManager.clear();
	}
}
