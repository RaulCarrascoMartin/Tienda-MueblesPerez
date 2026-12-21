package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.Municipality;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality.MunicipalityCode;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.ProvinceCode;
import java.util.List;

public interface MunicipalityService {

	List<Municipality> findMunicipalities(ProvinceCode provinceCode);

	Municipality getMunicipality(MunicipalityCode code);

	Municipality createMunicipality(MunicipalityCode code, String name);

	/** Si cambian las dos primeras cifras del código, el municipio pasa a esa provincia. */
	Municipality updateMunicipality(MunicipalityCode currentCode, MunicipalityCode newCode, String name);

	void deleteMunicipality(MunicipalityCode code);

	boolean municipalityExists(MunicipalityCode code);
}
