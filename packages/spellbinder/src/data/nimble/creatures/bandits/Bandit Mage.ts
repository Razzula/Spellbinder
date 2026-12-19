import { AbilityNimble } from "../../../../types";

/* Bandit Mage Lvl 4
Spark Step. When damaged, teleport up to 4 spaces.
Arc Lightning. 3d8 (Range 12). Also strikes the next
closest creature. On miss: damage self instead.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Bandit Mage',
    school: 'Bandits',
    level: '4',
    description: {
        // flavour: '**.**',
        body:[
            '**Parry.** Treat attacks against you that roll 2 as a miss.',
            '**Spark Step.** When damaged, teleport up to 4 spaces.',
            '**Arc #Lightning.** 3d8 (Range 12, Lightning). Also strikes the next closest^ creature. (Miss) Damage self, instead.',
        ],
    },
    meta: {
        hp: '41',
        // armour: '',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '**Indiscriminate.** If multiple creatures are equally close, the GM can roll for it or select the most metallic.',
    source: 'Game Master\'s Guide p.35',
};

export default ability;
