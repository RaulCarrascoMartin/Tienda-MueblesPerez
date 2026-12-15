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
	}

	/** EntityManager, los DAOs y las entidades JPA no salen de persistence. */
	@ArchTest
	@DisplayName("EntityManager, los DAOs y las entidades (..persistence.dao..) solo se usan dentro de ..persistence..")
	static void persistenceDetailsStayInPersistence(JavaClasses classes) {
		noClasses()
			.that().resideOutsideOfPackage("..persistence..")
			.should().dependOnClassesThat().areAssignableTo(jakarta.persistence.EntityManager.class)
			.orShould().dependOnClassesThat().resideInAPackage("..persistence.dao..")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** domain es el centro: no depende de ninguna otra capa del módulo. */
	@ArchTest
	@DisplayName("domain no depende de controller, application ni persistence")
	static void domainDoesNotDependOnOtherLayers(JavaClasses classes) {
		noClasses()
			.that().resideInAPackage("..domain..")
			.should().dependOnClassesThat().resideInAnyPackage("..controller..", "..application..", "..persistence..")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** El controlador llama a casos de uso, nunca directamente al servicio del dominio. */
	@ArchTest
	@DisplayName("controller no depende de domain.*Service ni de domain.*Repository")
	static void controllerDoesNotCallServices(JavaClasses classes) {
		noClasses()
			.that().resideInAPackage("..controller..")
			.should().dependOnClassesThat().haveSimpleNameEndingWith("Service")
			.orShould().dependOnClassesThat().haveSimpleNameEndingWith("Repository")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** Los casos de uso no se llaman entre sí. */
	@ArchTest
	@DisplayName("los casos de uso no dependen de otros casos de uso")
	static void useCasesDoNotCallEachOther(JavaClasses classes) {
		noClasses()
			.that().haveSimpleNameEndingWith("UseCase")
			.should().dependOnClassesThat().haveSimpleNameEndingWith("UseCase")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** Las implementaciones de repositorio viven en persistence e implementan una interfaz de domain. */
	@ArchTest
	@DisplayName("*RepositoryImpl está en ..persistence.. e implementa una interfaz de ..domain..")
	static void repositoryImplsImplementDomainInterfaces(JavaClasses classes) {
		classes()
			.that().haveSimpleNameEndingWith("RepositoryImpl")
			.should().resideInAPackage("..persistence..")
			.andShould(implementAnInterfaceFromDomain())
			.allowEmptyShould(true)
			.check(classes);
	}

	private static com.tngtech.archunit.lang.ArchCondition<com.tngtech.archunit.core.domain.JavaClass> implementAnInterfaceFromDomain() {
		return new com.tngtech.archunit.lang.ArchCondition<>("implement an interface from ..domain..") {
			@Override
			public void check(com.tngtech.archunit.core.domain.JavaClass item,
					com.tngtech.archunit.lang.ConditionEvents events) {
				boolean ok = item.getRawInterfaces().stream()
						.anyMatch(i -> i.getPackageName().contains(".domain"));
				events.add(new com.tngtech.archunit.lang.SimpleConditionEvent(item, ok,
						item.getName() + (ok ? " implements" : " does not implement") + " a domain interface"));
			}
		};
	}

	/** persistence y controller son capas hermanas: persistence tampoco conoce a controller. */
	@ArchTest
	@DisplayName("persistence no depende de controller")
	static void persistenceDoesNotUseController(JavaClasses classes) {
		noClasses()
			.that().resideInAPackage("..persistence..")
			.should().dependOnClassesThat().resideInAPackage("..controller..")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** El acceso a datos va con EntityManager en los DAOs; no se usan repositorios de Spring Data. */
	@ArchTest
	@DisplayName("nadie extiende JpaRepository")
	static void nobodyExtendsJpaRepository(JavaClasses classes) {
		noClasses()
			.should().beAssignableTo("org.springframework.data.jpa.repository.JpaRepository")
			.allowEmptyShould(true)
			.check(classes);
	}

	/** El dominio de un módulo no conoce a ningún otro módulo (ni su API pública ni sus DTOs). */
	@ArchTest
	@DisplayName("domain no depende de otros módulos")
	static void domainDoesNotDependOnOtherModules(JavaClasses classes) {
		String base = "com.CIPFP.Mislata.TiendaMuebles.";
		classes()
			.that().resideInAPackage(base + "*.internal.domain..")
			.should(new com.tngtech.archunit.lang.ArchCondition<com.tngtech.archunit.core.domain.JavaClass>(
					"depend only on its own module") {
				@Override
				public void check(com.tngtech.archunit.core.domain.JavaClass item,
						com.tngtech.archunit.lang.ConditionEvents events) {
					String module = moduleOf(item.getPackageName(), base);
					item.getDirectDependenciesFromSelf().forEach(dependency -> {
						String target = dependency.getTargetClass().getPackageName();
						if (target.startsWith(base) && !target.startsWith(base + "generated")
								&& !module.equals(moduleOf(target, base))) {
							events.add(com.tngtech.archunit.lang.SimpleConditionEvent.violated(item,
									dependency.getDescription()));
						}
					});
				}
			})
			.allowEmptyShould(true)
			.check(classes);
	}

	/** Los módulos se llaman entre sí por <Nombre>Module; este y su implementación no pasan por casos de uso. */
	@ArchTest
	@DisplayName("<Nombre>Module y <Nombre>ModuleImpl no dependen de casos de uso")
	static void moduleApiDoesNotDependOnUseCases(JavaClasses classes) {
		noClasses()
			.that().haveSimpleNameEndingWith("Module").or().haveSimpleNameEndingWith("ModuleImpl")
			.should().dependOnClassesThat().haveSimpleNameEndingWith("UseCase")
			.allowEmptyShould(true)
			.check(classes);
	}

	private static String moduleOf(String packageName, String base) {
		String rest = packageName.substring(base.length());
		int dot = rest.indexOf('.');
		return dot < 0 ? rest : rest.substring(0, dot);
	}
}
