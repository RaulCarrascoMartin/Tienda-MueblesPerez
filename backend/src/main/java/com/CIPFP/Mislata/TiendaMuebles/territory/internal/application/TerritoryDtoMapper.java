package com.CIPFP.Mislata.TiendaMuebles.territory.internal.application;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import org.springframework.stereotype.Component;

@Component
public class TerritoryDtoMapper {

	public AutonomousCommunityDto toDto(AutonomousCommunity model) {
		return new AutonomousCommunityDto(model.code().value(), model.name());
	}

	public ProvinceDto toDto(Province model) {
		return new ProvinceDto(model.code().value(), model.name(), model.autonomousCommunity().code().value());
	}

	public MunicipalityDto toDto(Municipality model) {
		return new MunicipalityDto(model.code().value(), model.name(), model.province().code().value());
	}
}
