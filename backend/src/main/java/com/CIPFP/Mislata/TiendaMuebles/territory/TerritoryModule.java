package com.CIPFP.Mislata.TiendaMuebles.territory;

/**
 * API pública del módulo de territorio (comunidades autónomas, provincias y municipios del INE).
 * Es lo único que otros módulos pueden usar de él.
 */
public interface TerritoryModule {

	/** Indica si existe un municipio con ese código oficial del INE. */
	boolean municipalityExists(String municipalityCode);
}
