CREATE TABLE autonomous_communities (
    code VARCHAR(2) NOT NULL,
    name VARCHAR(100) NOT NULL,
    PRIMARY KEY (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE provinces (
    code VARCHAR(2) NOT NULL,
    name VARCHAR(100) NOT NULL,
    autonomous_community_code VARCHAR(2) NOT NULL,
    PRIMARY KEY (code),
    CONSTRAINT fk_provinces_autonomous_communities FOREIGN KEY (autonomous_community_code)
        REFERENCES autonomous_communities (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE municipalities (
    code VARCHAR(5) NOT NULL,
    name VARCHAR(150) NOT NULL,
    province_code VARCHAR(2) NOT NULL,
    PRIMARY KEY (code),
    CONSTRAINT fk_municipalities_provinces FOREIGN KEY (province_code)
        REFERENCES provinces (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_provinces_autonomous_community_code ON provinces (autonomous_community_code);
CREATE INDEX idx_municipalities_province_code ON municipalities (province_code);
