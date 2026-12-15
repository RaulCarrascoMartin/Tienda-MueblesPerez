package com.CIPFP.Mislata.TiendaMuebles;

import com.tngtech.archunit.core.domain.JavaClass;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

/**
 * Verifica con Spring Modulith que los módulos solo se usan por su API pública y sin ciclos.
 * El código generado de la API ({@code ..generated..}) no es un módulo de negocio, así que se excluye.
 */
class ModulithArchTest {

	@Test
	@DisplayName("los módulos respetan sus límites (Spring Modulith)")
	void modulesAreVerified() {
		ApplicationModules
				.of(TiendaMueblesApplication.class, JavaClass.Predicates.resideInAPackage("..generated.."))
				.verify();
	}
}
