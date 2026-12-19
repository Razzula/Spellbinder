import { Ability5e } from "../../../types";

const twoWeaponFighting: Ability5e = {
    system: 'dnd5.5e',

    type: 'standard',
    name: 'Two-Weapon Fighting',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Weapon Property',
    description: {
        body:[
            'When you take the **Attack** action on your turn and attack with a **Light** weapon, you can make **one extra attack** as a **Bonus #Action** later on the same turn.',
            'That extra attack must be made with a **different Light weapon**, and you don\'t add your ability modifier to the extra attack\'s damage unless that modifier is negative.',
            // 'For example, you can attack with a Shortsword in one hand and a Dagger in the other using the Attack action and a Bonus Action, but you don\'t add your Strength or Dexterity modifier to the damage roll of the Bonus Action unless that modifier is negative.',
        ],
    },
    meta: {
        attack: 'weapon attack **without** positive modifier',
    },
    source: 'Free Rules (2024), pg. ???',
};

export default twoWeaponFighting;
