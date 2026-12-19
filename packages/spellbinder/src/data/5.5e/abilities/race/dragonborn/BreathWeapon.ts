import { Ability5e } from "../../../../../types";

const breathWeapon: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Breath Weapon',
    castingTime: {
        type: 'Action',
    },
    school: 'Fire Gold Dragonborn',
    description: {
        flavour: '*You can use your action to exhale destructive energy.*',
            body:[
            'It deals damage in a **15ft. cone**. When you use your breath weapon, all creatures in the area must make a **Dexterity saving throw**. A creature takes **half damage** on a **successful save**.',
            'After using your breath weapon, you cannot use it again until you complete a Short or Long Rest.',
        ],
    },
    meta: {
        area: '15 ft. cone',
        save: 'Dexterity',
        dc: '8 + Constitution modifier + Proficiency #Bonus',
        damage: {
            amount: '2d6*',
            type: 'Fire',
        },
    },
    higherLevel: 'the damage increases to 3d6 (6th), 4d6 (11th), and 5d6 (16th).',
    source: 'Player\'s Handbook (2024), pg. 236',
};

export default breathWeapon;
