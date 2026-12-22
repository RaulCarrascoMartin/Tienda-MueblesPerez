package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.municipality;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province.Province;

public record Municipality(MunicipalityCode code, String name, Province province) {
}
