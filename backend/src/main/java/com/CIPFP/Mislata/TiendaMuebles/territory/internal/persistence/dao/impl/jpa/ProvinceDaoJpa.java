package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.impl.jpa;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.ProvinceDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class ProvinceDaoJpa implements ProvinceDao {

	@PersistenceContext
	private EntityManager entityManager;

	@Override
	public Optional<ProvinceEntity> findById(String code) {
		return entityManager
				.createQuery("select p from ProvinceEntity p join fetch p.autonomousCommunity where p.code = :code",
						ProvinceEntity.class)
				.setParameter("code", code)
				.getResultStream()
				.findFirst();
	}

	@Override
	public List<ProvinceEntity> findAllOrderedByName() {
		return entityManager
				.createQuery("select p from ProvinceEntity p join fetch p.autonomousCommunity order by p.name",
						ProvinceEntity.class)
				.getResultList();
	}

	@Override
	public List<ProvinceEntity> findByAutonomousCommunityCodeOrderedByName(String autonomousCommunityCode) {
		return entityManager
				.createQuery("select p from ProvinceEntity p join fetch p.autonomousCommunity c "
						+ "where c.code = :autonomousCommunityCode order by p.name", ProvinceEntity.class)
				.setParameter("autonomousCommunityCode", autonomousCommunityCode)
				.getResultList();
	}

	@Override
	public boolean existsByAutonomousCommunityCode(String autonomousCommunityCode) {
		return entityManager
				.createQuery("select count(p) from ProvinceEntity p where p.autonomousCommunity.code = :code",
						Long.class)
				.setParameter("code", autonomousCommunityCode)
				.getSingleResult() > 0;
	}

	@Override
	public void insert(ProvinceEntity entity) {
		entityManager.persist(entity);
	}

	@Override
	public void delete(ProvinceEntity entity) {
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
				.createQuery("update ProvinceEntity e set e.code = :newCode where e.code = :currentCode")
				.setParameter("newCode", newCode)
				.setParameter("currentCode", currentCode)
				.executeUpdate();
		entityManager.clear();
	}
}
