package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "autonomous_communities")
public class AutonomousCommunityEntity {

	@Id
	@Column(name = "code", length = 2)
	private String code;

	@Column(name = "name", nullable = false, length = 100)
	private String name;

	protected AutonomousCommunityEntity() {
	}

	public AutonomousCommunityEntity(String code, String name) {
		this.code = code;
		this.name = name;
	}

	public void rename(String name) {
		this.name = name;
	}

	public String getCode() {
		return code;
	}

	public String getName() {
		return name;
	}
}
