import extractSpecial from '../extractSpecial';

describe('extractSpecial', () => {
  test('extract fields if description exists', () => {
    const character = {
      special: [
        {
          id: 8,
          name: 'Double Shot',
          icon: 'url1',
          description: 'Double shot deals double damage',
        },
        {
          id: 9,
          name: 'Knockout',
          icon: 'url2',
          description: 'Strong strike',
        },
      ],
    };

    expect(extractSpecial(character)).toEqual([
      {
        id: 8,
        name: 'Double Shot',
        icon: 'url1',
        description: 'Double shot deals double damage',
      },
      {
        id: 9,
        name: 'Knockout',
        icon: 'url2',
        description: 'Strong strike',
      },
    ]);
  });

  test('default description if missing', () => {
    const character = {
      special: [
        {
          id: 10,
          name: 'Phoenix',
          icon: 'url3',
        },
      ],
    };

    expect(extractSpecial(character)).toEqual([
      {
        id: 10,
        name: 'Phoenix',
        icon: 'url3',
        description: 'Описание недоступно',
      },
    ]);
  });
});
