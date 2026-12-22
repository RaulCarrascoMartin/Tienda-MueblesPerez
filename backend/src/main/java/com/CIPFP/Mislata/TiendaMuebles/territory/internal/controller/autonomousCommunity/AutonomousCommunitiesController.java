package com.CIPFP.Mislata.TiendaMuebles.territory.internal.controller.autonomousCommunity;

import com.CIPFP.Mislata.TiendaMuebles.generated.api.AutonomousCommunitiesApi;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.AutonomousCommunityUpdateDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase.CreateAutonomousCommunityUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase.DeleteAutonomousCommunityUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase.GetAutonomousCommunitiesUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase.GetAutonomousCommunityUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.autonomousCommunityUseCase.UpdateAutonomousCommunityUseCase;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AutonomousCommunitiesController implements AutonomousCommunitiesApi {

	private final GetAutonomousCommunitiesUseCase getAutonomousCommunities;
	private final GetAutonomousCommunityUseCase getAutonomousCommunity;
	private final CreateAutonomousCommunityUseCase createAutonomousCommunity;
	private final UpdateAutonomousCommunityUseCase updateAutonomousCommunity;
	private final DeleteAutonomousCommunityUseCase deleteAutonomousCommunity;

	public AutonomousCommunitiesController(GetAutonomousCommunitiesUseCase getAutonomousCommunities,
			GetAutonomousCommunityUseCase getAutonomousCommunity,
			CreateAutonomousCommunityUseCase createAutonomousCommunity,
			UpdateAutonomousCommunityUseCase updateAutonomousCommunity,
			DeleteAutonomousCommunityUseCase deleteAutonomousCommunity) {
		this.getAutonomousCommunities = getAutonomousCommunities;
		this.getAutonomousCommunity = getAutonomousCommunity;
		this.createAutonomousCommunity = createAutonomousCommunity;
		this.updateAutonomousCommunity = updateAutonomousCommunity;
		this.deleteAutonomousCommunity = deleteAutonomousCommunity;
	}

	@Override
	public ResponseEntity<List<AutonomousCommunityDto>> getAutonomousCommunities() {
		return ResponseEntity.ok(getAutonomousCommunities.execute());
	}

	@Override
	public ResponseEntity<AutonomousCommunityDto> getAutonomousCommunityByCode(String code) {
		return ResponseEntity.ok(getAutonomousCommunity.execute(code));
	}

	@Override
	public ResponseEntity<AutonomousCommunityDto> createAutonomousCommunity(AutonomousCommunityDto request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(createAutonomousCommunity.execute(request));
	}

	@Override
	public ResponseEntity<AutonomousCommunityDto> updateAutonomousCommunity(String code,
			AutonomousCommunityUpdateDto request) {
		return ResponseEntity.ok(updateAutonomousCommunity.execute(code, request));
	}

	@Override
	public ResponseEntity<Void> deleteAutonomousCommunity(String code) {
		deleteAutonomousCommunity.execute(code);
		return ResponseEntity.noContent().build();
	}
}
