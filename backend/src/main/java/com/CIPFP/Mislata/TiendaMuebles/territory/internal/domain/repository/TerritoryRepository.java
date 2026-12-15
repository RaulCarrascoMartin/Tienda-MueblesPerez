package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;
import java.util.Optional;

public interface TerritoryRepository {

	List<AutonomousCommunity> findAllAutonomousCommunities();

	Optional<AutonomousCommunity> findAutonomousCommunityByCode(AutonomousCommunityCode code);

	AutonomousCommunity createAutonomousCommunity(AutonomousCommunity community);

	AutonomousCommunity updateAutonomousCommunity(AutonomousCommunity community);

	void deleteAutonomousCommunity(AutonomousCommunityCode code);

	boolean autonomousCommunityHasProvinces(AutonomousCommunityCode code);

	List<Province> findAllProvinces();

	List<Province> findProvincesByAutonomousCommunityCode(AutonomousCommunityCode autonomousCommunityCode);

	Optional<Province> findProvinceByCode(ProvinceCode code);

	Province createProvince(Province province);

	Province updateProvince(Province province);

	void deleteProvince(ProvinceCode code);

	boolean provinceHasMunicipalities(ProvinceCode code);

	List<Municipality> findMunicipalitiesByProvinceCode(ProvinceCode provinceCode);

	Optional<Municipality> findMunicipalityByCode(MunicipalityCode code);

	Municipality createMunicipality(Municipality municipality);

	Municipality updateMunicipality(Municipality municipality);

	void deleteMunicipality(MunicipalityCode code);
}
