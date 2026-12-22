package com.CIPFP.Mislata.TiendaMuebles.territory.internal.controller.municipality;

import com.CIPFP.Mislata.TiendaMuebles.generated.api.MunicipalitiesApi;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityCreateDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.MunicipalityUpdateDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase.CreateMunicipalityUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase.DeleteMunicipalityUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase.GetMunicipalitiesUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase.GetMunicipalityUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.municipalityUseCase.UpdateMunicipalityUseCase;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MunicipalitiesController implements MunicipalitiesApi {

	private final GetMunicipalitiesUseCase getMunicipalities;
	private final GetMunicipalityUseCase getMunicipality;
	private final CreateMunicipalityUseCase createMunicipality;
	private final UpdateMunicipalityUseCase updateMunicipality;
	private final DeleteMunicipalityUseCase deleteMunicipality;

	public MunicipalitiesController(GetMunicipalitiesUseCase getMunicipalities,
			GetMunicipalityUseCase getMunicipality, CreateMunicipalityUseCase createMunicipality,
			UpdateMunicipalityUseCase updateMunicipality, DeleteMunicipalityUseCase deleteMunicipality) {
		this.getMunicipalities = getMunicipalities;
		this.getMunicipality = getMunicipality;
		this.createMunicipality = createMunicipality;
		this.updateMunicipality = updateMunicipality;
		this.deleteMunicipality = deleteMunicipality;
	}

	@Override
	public ResponseEntity<List<MunicipalityDto>> getMunicipalities(String provinceCode) {
		return ResponseEntity.ok(getMunicipalities.execute(provinceCode));
	}

	@Override
	public ResponseEntity<MunicipalityDto> getMunicipalityByCode(String code) {
		return ResponseEntity.ok(getMunicipality.execute(code));
	}

	@Override
	public ResponseEntity<MunicipalityDto> createMunicipality(MunicipalityCreateDto request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(createMunicipality.execute(request));
	}

	@Override
	public ResponseEntity<MunicipalityDto> updateMunicipality(String code, MunicipalityUpdateDto request) {
		return ResponseEntity.ok(updateMunicipality.execute(code, request));
	}

	@Override
	public ResponseEntity<Void> deleteMunicipality(String code) {
		deleteMunicipality.execute(code);
		return ResponseEntity.noContent().build();
	}
}
