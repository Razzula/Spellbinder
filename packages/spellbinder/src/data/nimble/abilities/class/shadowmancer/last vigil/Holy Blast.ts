import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Holy Blast',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Radiant (Shadowmancer Oath of the Vigil 1)',
    description: {
        flavour: '*Draw upon incomprehensible power to crush foes and bend the Radiance to your #will.*',
        body:[],
    },
    meta: {
        cooldown: '1/turn',
        range: '8',
        damage: {
            type: 'Radiant or Necrotic',
            amount: '1^d12 + KEY',
        },
    },
    higherLevel: '+1d12 damage every 5 levels',
    source: 'Homebrew: The Last Vigil',
};

export default ability;
