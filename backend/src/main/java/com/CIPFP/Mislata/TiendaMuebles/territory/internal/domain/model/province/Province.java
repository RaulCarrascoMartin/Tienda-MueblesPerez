package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.province;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;

public record Province(ProvinceCode code, String name, AutonomousCommunityCode autonomousCommunityCode) {
}
