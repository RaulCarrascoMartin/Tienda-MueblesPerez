-- Los códigos del INE se pueden cambiar: las claves ajenas que los usan cambian con ellos.
ALTER TABLE provinces DROP FOREIGN KEY fk_provinces_autonomous_communities;
ALTER TABLE provinces ADD CONSTRAINT fk_provinces_autonomous_communities FOREIGN KEY (autonomous_community_code)
    REFERENCES autonomous_communities (code) ON UPDATE CASCADE;

ALTER TABLE municipalities DROP FOREIGN KEY fk_municipalities_provinces;
ALTER TABLE municipalities ADD CONSTRAINT fk_municipalities_provinces FOREIGN KEY (province_code)
    REFERENCES provinces (code) ON UPDATE CASCADE;
