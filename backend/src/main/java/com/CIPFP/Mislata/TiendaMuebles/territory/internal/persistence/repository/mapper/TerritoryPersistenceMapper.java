package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.repository.mapper;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.AutonomousCommunityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.MunicipalityEntity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity.ProvinceEntity;
import org.springframework.stereotype.Component;

@Component
public class TerritoryPersistenceMapper {

	public AutonomousCommunity toModel(AutonomousCommunityEntity entity) {
		return new AutonomousCommunity(new AutonomousCommunityCode(entity.getCode()), entity.getName());
	}

	public Province toModel(ProvinceEntity entity) {
		return new Province(new ProvinceCode(entity.getCode()), entity.getName(),
				new AutonomousCommunityCode(entity.getAutonomousCommunity().getCode()));
	}

	public Municipality toModel(MunicipalityEntity entity) {
		return new Municipality(new MunicipalityCode(entity.getCode()), entity.getName(),
				new ProvinceCode(entity.getProvince().getCode()));
	}

	public AutonomousCommunityEntity toNewEntity(AutonomousCommunity model) {
		return new AutonomousCommunityEntity(model.code().value(), model.name());
	}

	public ProvinceEntity toNewEntity(Province model, AutonomousCommunityEntity autonomousCommunity) {
		return new ProvinceEntity(model.code().value(), model.name(), autonomousCommunity);
	}

	public MunicipalityEntity toNewEntity(Municipality model, ProvinceEntity province) {
		return new MunicipalityEntity(model.code().value(), model.name(), province);
	}

	public void updateManagedEntity(AutonomousCommunityEntity entity, AutonomousCommunity model) {
		entity.rename(model.name());
	}

	public void updateManagedEntity(ProvinceEntity entity, Province model,
			AutonomousCommunityEntity autonomousCommunity) {
		entity.update(model.name(), autonomousCommunity);
	}

	public void updateManagedEntity(MunicipalityEntity entity, Municipality model, ProvinceEntity province) {
		entity.update(model.name(), province);
	}
}
