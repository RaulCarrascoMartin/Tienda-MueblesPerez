package com.CIPFP.Mislata.TiendaMuebles.shared.web;

import com.CIPFP.Mislata.TiendaMuebles.generated.dto.ProblemDto;
import jakarta.validation.ConstraintViolationException;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;

/** Errores de formato de todas las operaciones: 400 con el esquema Problem y una lista errors. */
@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(ConstraintViolationException.class)
	ResponseEntity<ProblemDto> handleConstraintViolation(ConstraintViolationException exception) {
		List<String> errors = exception.getConstraintViolations().stream()
				.map(violation -> lastNode(violation.getPropertyPath().toString()) + ": " + violation.getMessage())
				.sorted()
				.toList();
		return badRequest(errors);
	}

	@ExceptionHandler(HandlerMethodValidationException.class)
	ResponseEntity<ProblemDto> handleMethodValidation(HandlerMethodValidationException exception) {
		List<String> errors = exception.getParameterValidationResults().stream()
				.flatMap(result -> result.getResolvableErrors().stream()
						.map(error -> result.getMethodParameter().getParameterName() + ": "
								+ error.getDefaultMessage()))
				.sorted()
				.toList();
		return badRequest(errors);
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	ResponseEntity<ProblemDto> handleBodyValidation(MethodArgumentNotValidException exception) {
		List<String> errors = exception.getBindingResult().getFieldErrors().stream()
				.map(error -> error.getField() + ": " + error.getDefaultMessage())
				.sorted()
				.toList();
		return badRequest(errors);
	}

	@ExceptionHandler(MissingServletRequestParameterException.class)
	ResponseEntity<ProblemDto> handleMissingParameter(MissingServletRequestParameterException exception) {
		return badRequest(List.of(exception.getParameterName() + ": es obligatorio"));
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	ResponseEntity<ProblemDto> handleUnreadableBody(HttpMessageNotReadableException exception) {
		return badRequest(List.of("body: el cuerpo de la petición no es un JSON válido"));
	}

	private static String lastNode(String path) {
		return path.substring(path.lastIndexOf('.') + 1);
	}

	private static ResponseEntity<ProblemDto> badRequest(List<String> errors) {
		ProblemDto problem = new ProblemDto()
				.title("Petición no válida")
				.status(HttpStatus.BAD_REQUEST.value())
				.detail("Hay datos con formato inválido.")
				.errors(errors);
		return ResponseEntity.badRequest().body(problem);
	}
}
