import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Draconic Crimson Rite',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Shadowmancer Pact of the Red Dragon 3',
    description: {
        flavour: '*Your Patron grants you knowledge of Fire.*',
        body: [
            'Your Shadow Blast and minions can deal Fire or Necrotic damage and inflict Smouldering whenever they would crit.',
            'Your shadow minions become flaming dragon wyrmling shadows.'
        ],
    },
    meta: {
        damage: { amount: '', type: 'Fire or Necrotic', },
        effect: 'Smouldering',
    },
    source: 'Heroes p.47',
};

export default ability;
