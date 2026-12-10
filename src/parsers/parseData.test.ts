import {parseDataXml} from './parseData';

describe('parseDataXml : alliances', () => {
  test('alliances non secrètes avec leurs membres, secrètes par leur nom', () => {
    const data = parseDataXml(`<?xml version="1.0" encoding="UTF-8"?><data>
      <commandants><c nom="Alpha" num="5" race="1"/></commandants>
      <alliances>
        <a dirigeant="5" nom="Ligue d'Exemple" num="3" secrete="0" type="démocratique"><m num="5"/><m num="12"/></a>
        <a nom="Cercle Caché" secrete="1"/>
      </alliances>
    </data>`);
    expect(data.alliances).toEqual([
      {nom: "Ligue d'Exemple", secrete: false, numero: 3, dirigeant: 5, type: 'démocratique', membres: [5, 12]},
      {nom: 'Cercle Caché', secrete: true, numero: undefined, dirigeant: undefined, type: undefined, membres: []},
    ]);
  });

  test('data.xml sans section alliances : undefined', () => {
    expect(parseDataXml('<data><commandants/></data>').alliances).toBeUndefined();
  });
});
