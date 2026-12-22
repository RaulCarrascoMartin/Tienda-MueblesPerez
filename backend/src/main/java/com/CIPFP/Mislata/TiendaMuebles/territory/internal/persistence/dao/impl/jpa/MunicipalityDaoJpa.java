package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.impl.jpa;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.MunicipalityDao;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.MunicipalityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class MunicipalityDaoJpa implements MunicipalityDao {

	@PersistenceContext
	private EntityManager entityManager;

	@Override
	public Optional<MunicipalityEntity> findById(String code) {
		return entityManager
				.createQuery("select m from MunicipalityEntity m join fetch m.province p join fetch p.autonomousCommunity where m.code = :code",
						MunicipalityEntity.class)
				.setParameter("code", code)
				.getResultStream()
				.findFirst();
	}

	@Override
	public List<MunicipalityEntity> findByProvinceCodeOrderedByName(String provinceCode) {
		return entityManager
				.createQuery("select m from MunicipalityEntity m join fetch m.province p "
						+ "join fetch p.autonomousCommunity where p.code = :provinceCode order by m.name", MunicipalityEntity.class)
				.setParameter("provinceCode", provinceCode)
				.getResultList();
	}

	@Override
	public boolean existsByProvinceCode(String provinceCode) {
		return entityManager
				.createQuery("select count(m) from MunicipalityEntity m where m.province.code = :code", Long.class)
				.setParameter("code", provinceCode)
				.getSingleResult() > 0;
	}

	@Override
	public void insert(MunicipalityEntity entity) {
		entityManager.persist(entity);
	}

	@Override
	public void delete(MunicipalityEntity entity) {
		entityManager.remove(entity);
	}

	@Override
	public void flush() {
		entityManager.flush();
	}

	@Override
	public void updateCode(String currentCode, String newCode, ProvinceEntity province) {
		entityManager.flush();
		entityManager
				.createQuery("update MunicipalityEntity e set e.code = :newCode, e.province = :province where e.code = :currentCode")
				.setParameter("newCode", newCode)
				.setParameter("currentCode", currentCode)
				.setParameter("province", province)
				.executeUpdate();
		entityManager.clear();
	}
}
