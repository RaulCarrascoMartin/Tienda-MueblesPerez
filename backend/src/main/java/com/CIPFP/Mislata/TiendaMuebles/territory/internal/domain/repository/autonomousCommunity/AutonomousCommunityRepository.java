package com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.repository.autonomousCommunity;

import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunity;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.model.autonomousCommunity.AutonomousCommunityCode;
import java.util.List;
import java.util.Optional;

public interface AutonomousCommunityRepository {

	List<AutonomousCommunity> findAllAutonomousCommunities();

	Optional<AutonomousCommunity> findAutonomousCommunityByCode(AutonomousCommunityCode code);

	AutonomousCommunity createAutonomousCommunity(AutonomousCommunity community);

	AutonomousCommunity updateAutonomousCommunity(AutonomousCommunity community);

	void deleteAutonomousCommunity(AutonomousCommunityCode code);

	/** Cambia la clave: las provincias de la comunidad le siguen. */
	void changeAutonomousCommunityCode(AutonomousCommunityCode currentCode, AutonomousCommunityCode newCode);
}
