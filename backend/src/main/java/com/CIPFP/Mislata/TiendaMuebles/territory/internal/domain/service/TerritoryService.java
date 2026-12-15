package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;

public interface TerritoryService {

	List<AutonomousCommunity> findAutonomousCommunities();

	AutonomousCommunity getAutonomousCommunity(AutonomousCommunityCode code);

	AutonomousCommunity createAutonomousCommunity(AutonomousCommunityCode code, String name);

	AutonomousCommunity updateAutonomousCommunity(AutonomousCommunityCode code, String name);

	/** No se puede borrar una comunidad que aún tiene provincias. */
	void deleteAutonomousCommunity(AutonomousCommunityCode code);

	/** Si {@code autonomousCommunityCode} es nulo, devuelve todas las provincias. */
	List<Province> findProvinces(AutonomousCommunityCode autonomousCommunityCode);

	Province getProvince(ProvinceCode code);

	Province createProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode);

	Province updateProvince(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode);

	/** No se puede borrar una provincia que aún tiene municipios. */
	void deleteProvince(ProvinceCode code);

	List<Municipality> findMunicipalities(ProvinceCode provinceCode);

	Municipality getMunicipality(MunicipalityCode code);

	Municipality createMunicipality(MunicipalityCode code, String name, ProvinceCode provinceCode);

	Municipality updateMunicipality(MunicipalityCode code, String name, ProvinceCode provinceCode);

	void deleteMunicipality(MunicipalityCode code);

	boolean municipalityExists(MunicipalityCode code);
}
