package com.CIPFP.Mislata.TiendaMuebles;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;
import static com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.core.domain.JavaClasses;
import com.tngtech.archunit.junit.ArchTest;
import org.junit.jupiter.api.DisplayName;

/**
 * Reglas mínimas de arquitectura (ver agents_wiki/general/tests/tests.md).
 * Los paquetes {@code ..domain..}, {@code ..controller..} y {@code ..persistence..} aún no
 * existen, por eso las reglas admiten conjuntos vacíos: empezarán a comprobar algo en cuanto
 * aparezca el primer módulo. El código generado de la API ({@code ..generated..}) se excluye.
 */
@AnalyzeClasses(
		packages = "com.CIPFP.Mislata.TiendaMuebles",
		importOptions = {ImportOption.DoNotIncludeTests.class, ArchitectureArchTest.NoGenerated.class})
class ArchitectureArchTest {

	static final class NoGenerated implements ImportOption {
		@Override
		public boolean includes(com.tngtech.archunit.core.importer.Location location) {
			return !location.contains("/generated/");
		}
	}

	/** El dominio no depende de Spring, JPA, MapStruct ni jakarta.validation: es el centro y no conoce la infraestructura. */
	@ArchTest
	@DisplayName("domain no depende de Spring, JPA, MapStruct ni jakarta.validation")
	static void domainIsFrameworkFree(JavaClasses classes) {
		noClasses()
			.that().resideInAPackage("..domain..")
			.should().dependOnClassesThat().resideInAnyPackage(
					"org.springframework..", "jakarta.persistence..", "jakarta.validation..", "org.mapstruct..")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** controller y persistence son capas hermanas: se conectan solo a través de domain y application. */
	@ArchTest
	@DisplayName("controller no depende de persistence")
	static void controllerDoesNotUsePersistence(JavaClasses classes) {
		noClasses()
			.that().resideInAPackage("..controller..")
			.should().dependOnClassesThat().resideInAPackage("..persistence..")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** Los controladores se llaman *Controller y viven en ..controller.. */
	@ArchTest
	@DisplayName("las clases *Controller están en ..controller..")
	static void controllersLiveInControllerPackage(JavaClasses classes) {
		classes()
			.that().haveSimpleNameEndingWith("Controller")
			.should().resideInAPackage("..controller..")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** Un ciclo entre paquetes impide entender y probar cada uno por separado. */
	@ArchTest
	@DisplayName("no hay ciclos entre paquetes")
	static void noPackageCycles(JavaClasses classes) {
		slices()
			.matching("com.CIPFP.Mislata.TiendaMuebles.(*)..")
			.should().beFreeOfCycles()
			.allowEmptyShould(true)
			.check(classes);
	}}
