package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;

public interface ProvinceService {

	
	List<Province> findProvinces(AutonomousCommunityCode autonomousCommunityCode);

	Province getProvince(ProvinceCode code);

	Province createProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode);

	
	Province updateProvince(ProvinceCode currentCode, ProvinceCode newCode, String name,
			AutonomousCommunityCode autonomousCommunityCode);

	
	void deleteProvince(ProvinceCode code);
}
