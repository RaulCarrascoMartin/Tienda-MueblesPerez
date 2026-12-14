import { TerritoryProvisionalData } from './territory-provisional-data';

describe('TerritoryProvisionalData', () => {
  it('filters provinces by community and municipalities by province', () => {
    const data = new TerritoryProvisionalData();

    expect(data.getProvinces('10').length).toBe(3);
    expect(data.getProvinces('99')).toEqual([]);

    const municipalities = data.getMunicipalities('46');
    expect(municipalities.every((municipality) => municipality.provinceCode === '46')).toBe(true);
  });
});
