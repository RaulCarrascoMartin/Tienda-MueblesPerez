package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;
import java.util.Optional;

public interface ProvinceRepository {

	boolean autonomousCommunityHasProvinces(AutonomousCommunityCode code);

	List<Province> findAllProvinces();

	List<Province> findProvincesByAutonomousCommunityCode(AutonomousCommunityCode autonomousCommunityCode);

	Optional<Province> findProvinceByCode(ProvinceCode code);

	Province createProvince(Province province);

	Province updateProvince(Province province);

	void deleteProvince(ProvinceCode code);

	/** Cambia la clave: los municipios de la provincia siguen en ella (su código no cambia aquí). */
	void changeProvinceCode(ProvinceCode currentCode, ProvinceCode newCode);
}
