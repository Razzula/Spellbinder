import { AbilityNimble } from "../../../../types";

/* Acidpod Lvl 1, small
Caustic Eruption. On death: 4d6 acid damage to ALL
adjacent creatures.
Grab. DC 12 DEX save or Grappled.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Acidpod',
    school: 'Briarbanes (Forest Denizens)',
    level: '1',
    description: {
        flavour: '**Small.**',
        body:[
            '**Caustic Eruption.** (On death) 4d6 acid damage to ALL adjacent creatures.',
            '**Grab.** DC 12 DEX save or Grappled.',
        ],
    },
    meta: {
        hp: '8',
        armour: 'H^',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '**Peeling Bark.** Damage degrades Armour 1 step: Heavy » Medium » None',
    source: 'Game Master\'s Guide p.39',
};

export default ability;
