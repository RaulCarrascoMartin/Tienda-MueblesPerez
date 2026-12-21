package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;

public interface ProvinceService {

	/** Si {@code autonomousCommunityCode} es nulo, devuelve todas las provincias. */
	List<Province> findProvinces(AutonomousCommunityCode autonomousCommunityCode);

	Province getProvince(ProvinceCode code);

	Province createProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode);

	/** Si cambia el código, los municipios de la provincia se renumeran con él. */
	Province updateProvince(ProvinceCode currentCode, ProvinceCode newCode, String name,
			AutonomousCommunityCode autonomousCommunityCode);

	/** No se puede borrar una provincia que aún tiene municipios. */
	void deleteProvince(ProvinceCode code);
}
