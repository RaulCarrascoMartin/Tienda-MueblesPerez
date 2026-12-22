package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.service.autonomousCommunity;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import java.util.List;

public interface AutonomousCommunityService {

	List<AutonomousCommunity> findAutonomousCommunities();

	AutonomousCommunity getAutonomousCommunity(AutonomousCommunityCode code);

	AutonomousCommunity createAutonomousCommunity(AutonomousCommunityCode code, String name);

	
	AutonomousCommunity updateAutonomousCommunity(AutonomousCommunityCode currentCode, AutonomousCommunityCode newCode,
			String name);

	
	void deleteAutonomousCommunity(AutonomousCommunityCode code);
}
