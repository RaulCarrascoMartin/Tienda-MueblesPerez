package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;

public record Province(ProvinceCode code, String name, AutonomousCommunity autonomousCommunity) {
}
