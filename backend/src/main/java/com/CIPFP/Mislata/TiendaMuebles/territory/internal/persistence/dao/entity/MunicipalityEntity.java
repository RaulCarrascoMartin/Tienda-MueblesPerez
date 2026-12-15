package com.CIPFP.Mislata.TiendaMuebles.territory.internal.persistence.dao.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "municipalities")
public class MunicipalityEntity {

	@Id
	@Column(name = "code", length = 5)
	private String code;

	@Column(name = "name", nullable = false, length = 150)
	private String name;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "province_code", nullable = false)
	private ProvinceEntity province;

	protected MunicipalityEntity() {
	}

	public MunicipalityEntity(String code, String name, ProvinceEntity province) {
		this.code = code;
		this.name = name;
		this.province = province;
	}

	public void update(String name, ProvinceEntity province) {
		this.name = name;
		this.province = province;
	}

	public String getCode() {
		return code;
	}

	public String getName() {
		return name;
	}

	public ProvinceEntity getProvince() {
		return province;
	}
}
