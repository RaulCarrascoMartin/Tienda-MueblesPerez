package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;
import java.util.Optional;

public interface MunicipalityRepository {

	boolean provinceHasMunicipalities(ProvinceCode code);

	List<Municipality> findMunicipalitiesByProvinceCode(ProvinceCode provinceCode);

	Optional<Municipality> findMunicipalityByCode(MunicipalityCode code);

	Municipality createMunicipality(Municipality municipality);

	Municipality updateMunicipality(Municipality municipality);

	void deleteMunicipality(MunicipalityCode code);

	/** Cambia la clave: pasa a la provincia de las dos primeras cifras del código nuevo. */
	void changeMunicipalityCode(MunicipalityCode currentCode, MunicipalityCode newCode);
}
