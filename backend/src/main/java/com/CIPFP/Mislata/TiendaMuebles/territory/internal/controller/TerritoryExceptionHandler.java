package com.CIPFP.Mislata.TiendaMuebles.territory.internal.controller;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProblemDto;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.autonomousCommunity.AutonomousCommunityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryCodeException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.InvalidTerritoryReferenceException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.municipality.MunicipalityNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.province.ProvinceNotFoundException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryCodeAlreadyExistsException;
import com.CIPFP.Mislata.TiendaMuebles.territory.internal.domain.exception.TerritoryInUseException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/** Traduce las excepciones del dominio de territorio al estado que declara el contrato (400, 404, 409 y 422). */
@RestControllerAdvice(basePackageClasses = TerritoryExceptionHandler.class)
public class TerritoryExceptionHandler {

	@ExceptionHandler({ AutonomousCommunityNotFoundException.class, ProvinceNotFoundException.class,
			MunicipalityNotFoundException.class })
	ResponseEntity<ProblemDto> handleNotFound(RuntimeException exception) {
		return problem(HttpStatus.NOT_FOUND, "Recurso no encontrado", exception);
	}

	@ExceptionHandler({ TerritoryCodeAlreadyExistsException.class, TerritoryInUseException.class })
	ResponseEntity<ProblemDto> handleConflict(RuntimeException exception) {
		return problem(HttpStatus.CONFLICT, "Conflicto", exception);
	}

	@ExceptionHandler(InvalidTerritoryCodeException.class)
	ResponseEntity<ProblemDto> handleInvalidCode(RuntimeException exception) {
		return problem(HttpStatus.BAD_REQUEST, "Petición no válida", exception);
	}

	@ExceptionHandler(InvalidTerritoryReferenceException.class)
	ResponseEntity<ProblemDto> handleInvalidReference(RuntimeException exception) {
		return problem(HttpStatus.UNPROCESSABLE_CONTENT, "Referencia no válida", exception);
	}

	private static ResponseEntity<ProblemDto> problem(HttpStatus status, String title, RuntimeException exception) {
		ProblemDto problem = new ProblemDto()
				.title(title)
				.status(status.value())
				.detail(exception.getMessage());
		return ResponseEntity.status(status).body(problem);
	}
}
