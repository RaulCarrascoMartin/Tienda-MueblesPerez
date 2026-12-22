package com.CIPFP.Mislata.TiendaMuebles.territory.internal.controller.province;

import com.CIPFP.Mislata.TiendaMuebles.generated.api.ProvincesApi;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceDto;
import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProvinceUpdateDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase.CreateProvinceUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase.DeleteProvinceUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase.GetProvinceUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase.GetProvincesUseCase;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.application.usecase.provinceUseCase.UpdateProvinceUseCase;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProvincesController implements ProvincesApi {

	private final GetProvincesUseCase getProvinces;
	private final GetProvinceUseCase getProvince;
	private final CreateProvinceUseCase createProvince;
	private final UpdateProvinceUseCase updateProvince;
	private final DeleteProvinceUseCase deleteProvince;

	public ProvincesController(GetProvincesUseCase getProvinces, GetProvinceUseCase getProvince,
			CreateProvinceUseCase createProvince, UpdateProvinceUseCase updateProvince,
			DeleteProvinceUseCase deleteProvince) {
		this.getProvinces = getProvinces;
		this.getProvince = getProvince;
		this.createProvince = createProvince;
		this.updateProvince = updateProvince;
		this.deleteProvince = deleteProvince;
	}

	@Override
	public ResponseEntity<List<ProvinceDto>> getProvinces(String communityCode) {
		return ResponseEntity.ok(getProvinces.execute(communityCode));
	}

	@Override
	public ResponseEntity<ProvinceDto> getProvinceByCode(String code) {
		return ResponseEntity.ok(getProvince.execute(code));
	}

	@Override
	public ResponseEntity<ProvinceDto> createProvince(ProvinceDto request) {
		return ResponseEntity.status(HttpStatus.CREATED).body(createProvince.execute(request));
	}

	@Override
	public ResponseEntity<ProvinceDto> updateProvince(String code, ProvinceUpdateDto request) {
		return ResponseEntity.ok(updateProvince.execute(code, request));
	}

	@Override
	public ResponseEntity<Void> deleteProvince(String code) {
		deleteProvince.execute(code);
		return ResponseEntity.noContent().build();
	}
}
