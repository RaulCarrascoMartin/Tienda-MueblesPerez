package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "provinces")
public class ProvinceEntity {

	@Id
	@Column(name = "code", length = 2)
	private String code;

	@Column(name = "name", nullable = false, length = 100)
	private String name;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "autonomous_community_code", nullable = false)
	private AutonomousCommunityEntity autonomousCommunity;

	protected ProvinceEntity() {
	}

	public ProvinceEntity(String code, String name, AutonomousCommunityEntity autonomousCommunity) {
		this.code = code;
		this.name = name;
		this.autonomousCommunity = autonomousCommunity;
	}

	public void update(String name, AutonomousCommunityEntity autonomousCommunity) {
		this.name = name;
		this.autonomousCommunity = autonomousCommunity;
	}

	public String getCode() {
		return code;
	}

	public String getName() {
		return name;
	}

	public AutonomousCommunityEntity getAutonomousCommunity() {
		return autonomousCommunity;
	}
}
