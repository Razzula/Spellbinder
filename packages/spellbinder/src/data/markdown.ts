
type KeywordDefinition = {
    colour?: string;
    alt?: string;
    icon?: string;
    aliases?: string[];
};

export const keywordMap: Record<string, KeywordDefinition> = {
    // damages
    'acid': { colour: 'green', icon: 'intrinsical/damage/acid' },
    'ice': { colour: 'cyan', icon: 'intrinsical/damage/cold',
        aliases: [
            'cold', // 5.5e
        ],
    },
    'fire': { colour: 'red', icon: 'intrinsical/damage/fire' },
    'force': { colour: 'purple', icon: 'intrinsical/damage/force' },
    'lightning': { colour: '#cb8747', icon: 'intrinsical/damage/lightning' },
    'necrotic': { colour: 'purple', icon: 'intrinsical/damage/necrotic' },
    'poison': { colour: 'darkgreen', icon: 'intrinsical/damage/poison' },
    'psychic': { colour: 'magenta', icon: 'intrinsical/damage/psychic' },
    'radiant': { colour: 'gold', icon: 'intrinsical/damage/radiant' },
    'thunder': { colour: 'blue', icon: 'intrinsical/damage/thunder' },

    'bludgeoning': { colour: 'grey', icon: 'intrinsical/damage/bludgeoning' },
    'slashing': { colour: 'grey', icon: 'intrinsical/damage/slashing' },
    'piercing': { colour: 'grey', icon: 'intrinsical/damage/piercing' },

    // conditions
    'blinded': { colour: 'red', icon: 'intrinsical/condition/blinded' },
    'charmed': { colour: 'red', icon: 'intrinsical/condition/charmed' },
    'deafened': { colour: 'red', icon: 'intrinsical/condition/deafened' },
    'exhaustion': { colour: 'red', icon: 'intrinsical/condition/exhaustion' },
    'frightened': { colour: 'red', icon: 'intrinsical/condition/frightened' },
    'grappled': { colour: 'red', icon: 'intrinsical/condition/grappled' },
    'incapacitated': { colour: 'red', icon: 'intrinsical/condition/incapacitated' },
    'invisible': { colour: 'lightblue', icon: 'intrinsical/condition/invisible' },
    'paralyzed': { colour: 'red', icon: 'intrinsical/condition/paralyzed' },
    'petrified': { colour: 'red', icon: 'intrinsical/condition/petrified' },
    'poisoned': { colour: 'red', icon: 'intrinsical/condition/poisoned' },
    'prone': { colour: 'red', icon: 'intrinsical/condition/prone' },
    'restrained': { colour: 'red', icon: 'intrinsical/condition/restrained' },
    'stunned': { colour: 'red', icon: 'intrinsical/condition/stunned' },
    'unconscious': { colour: 'red', icon: 'intrinsical/condition/unconscious' },

    'bloodied': { colour: 'red', icon: 'intrinsical/ability/constitution' },

    'immunity': { colour: 'green', icon: 'intrinsical/damage/immunity' },
    'resistance': { colour: 'green', icon: 'intrinsical/damage/resistance' },
    'vulnerability': { colour: 'red', icon: 'intrinsical/damage/vulnerability' },

    // area of effect
    'circle': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/circle' },
    'cone': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/cone' },
    'cube': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/cube' },
    'cylinder': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/cylinder' },
    'emanation': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/emanation' },
    'line': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/line' },
    'self': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/self' },
    'sphere': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/sphere' },
    'square': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/square' },
    'touch': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/touch' },
    'wall': { colour: 'var(--keywordColour)', icon: 'intrinsical/target/wall' },

    // hazards
    'burning': { colour: 'red', icon: 'razzula/hazard/burning' },
    'dehydration': { colour: 'blue', icon: 'razzula/hazard/dehydration' },
    'falling': { colour: 'grey', icon: 'razzula/hazard/falling' },
    'malnutrition': { colour: 'orange', icon: 'razzula/hazard/malnutrition' },
    'suffocating': { colour: 'lightblue', icon: 'razzula/hazard/suffocating' },

    // dice
    'd4': { colour: 'var(--keywordColour)', icon: 'intrinsical/dice/d4' },
    'd6': { colour: 'var(--keywordColour)', icon: 'intrinsical/dice/d6' },
    'd8': { colour: 'var(--keywordColour)', icon: 'intrinsical/dice/d8' },
    'd10': { colour: 'var(--keywordColour)', icon: 'intrinsical/dice/d10' },
    'd12': { colour: 'var(--keywordColour)', icon: 'intrinsical/dice/d12' },
    'd20': { colour: 'var(--keywordColour)', icon: 'intrinsical/dice/d20' },
    'hit die': {
        colour: 'var(--keywordColour)',
        aliases: ['hit dice',],
    },
    'advantage': { colour: 'green', icon: 'intrinsical/dice/advantage' },
    'disadvantage': { colour: 'red', icon: 'intrinsical/dice/disadvantage' },
    'emphasis': { colour: '#ff00ff', icon: 'razzula/dice/emphasis' },

    // schools of magic
    'abjuration': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/abjuration' },
    'conjuration': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/conjuration' },
    'divination': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/divination' },
    'enchantment': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/enchantment' },
    'evocation': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/evocation' },
    'illusion': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/illusion' },
    'necromancy': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/necro' },
    'transmutation': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/transmutation' },

    // classes
    'artificer': { colour: '#58180d', icon: 'intrinsical/class/artificer' },
    'barbarian': { colour: '#9b2818', icon: 'intrinsical/class/barbarian' },
    'bard': { colour: '#ff00ff', icon: 'intrinsical/class/bard' },
    'cleric': { colour: 'lightblue', icon: 'intrinsical/class/cleric' },
    'druid': { colour: 'lightgreen', icon: 'intrinsical/class/druid' },
    'fighter': { colour: '#58180d', icon: 'intrinsical/class/fighter' },
    'monk': { colour: 'darkblue', icon: 'intrinsical/class/monk' },
    'paladin': { colour: 'orange', icon: 'intrinsical/class/paladin' },
    'ranger': { colour: 'darkgreen', icon: 'intrinsical/class/ranger' },
    'rogue': { colour: 'darkgrey', icon: 'intrinsical/class/rogue' },
    'sorcerer': { colour: 'purple', icon: 'intrinsical/class/sorcerer' },
    'warlock': { colour: 'orange', icon: 'intrinsical/class/warlock' },
    'wizard': { colour: 'blue', icon: 'intrinsical/class/wizard' },

    // monk
    'focus': { colour: 'darkblue', icon: 'intrinsical/class/monk' },

    // anachronist
    'anachronist': { colour: '#17dada', icon: 'intrinsical/class/anachronist' },
    'momentum': { colour: '#17dada', icon: 'intrinsical/class/anachronist' },
    'imprint': { colour: '#17dada', icon: 'intrinsical/class/anachronist' },
    'tactical': { colour: '#17dada' },
    'recall': { colour: '#17dada' },
    'checkpoint': { colour: '#17dada' },

    // standard attacks
    'attack': { colour: 'var(--keywordColour)' },
    'dash': { colour: 'var(--keywordColour)' },
    'disengage': { colour: 'var(--keywordColour)' },
    'dodge': { colour: 'var(--keywordColour)' },
    'help': { colour: 'var(--keywordColour)' },
    'hide': { colour: 'var(--keywordColour)' },
    'ready': { colour: 'var(--keywordColour)' },
    'search': { colour: 'var(--keywordColour)' },
    'improvise': { colour: 'var(--keywordColour)' },
    'interact': { colour: 'var(--keywordColour)' },
    'study': { colour: 'var(--keywordColour)' },
    'influence': { colour: 'var(--keywordColour)' },

    'unarmed': { colour: 'var(--keywordColour)' },
    'strike': { colour: 'var(--keywordColour)' },
    'strikes': { colour: 'var(--keywordColour)' },
    'attacks': { colour: 'var(--keywordColour)' },
    'opportunity': { colour: 'var(--keywordColour)' },

    // misc.
    'proficiency': { colour: 'green', icon: 'intrinsical/proficiency/proficient' },
    'proficient': { colour: 'green', icon: 'intrinsical/proficiency/proficient' },
    'expertise': { colour: 'green', icon: 'intrinsical/proficiency/expertise' },

    'successful': { colour: 'green' },
    'failed': { colour: 'red' },
    'fails': { colour: 'red' },

    'bonus': { colour: '#ffa500', icon: 'razula/action/bonus action' },
    'action': { colour: 'green', icon: 'razula/action/action' },
    'actions': { colour: 'green', icon: 'razula/action/action' },
    'reaction': { colour: '#ff69b4', icon: 'razula/action/reaction' },

    // spells
    'magic': {
        colour: 'var(--spell-colour)',
        aliases: [
            'spell', 'cast',
        ],
    },
    'shield': { colour: 'var(--spell-colour)' },

    // NIMBLE

    // standard keywords
    'die': { colour: 'var(--keywordColour)' },
    'dice': { colour: 'var(--keywordColour)' },
    'armour': { colour: 'var(--keywordColour)' },
    'speed': { colour: 'var(--keywordColour)' },
    'initiative': { colour: 'var(--keywordColour)' },

    // standard attacks
    'assess': { colour: 'var(--keywordColour)' },
    'cast': { colour: 'var(--keywordColour)' },
    'defend': { colour: 'var(--keywordColour)' },
    'interpose': { colour: 'var(--keywordColour)' },
    'move': { colour: 'var(--keywordColour)' },

    'moved': { colour: 'var(--keywordColour)' },
    'attacked': { colour: 'var(--keywordColour)' },

    // Nimble classes
    'berserker': {
        colour: '#9b2818', alt: '#000000',
        icon: 'intrinsical/class/barbarian',
        aliases: [
            'fury', 'fury die', 'fury dice',
        ],
    },
    'raging': {
        colour: '#9b2818', alt: '#000000',
    },

    'songweaver': {
        colour: '#ff00ff',
        icon: 'intrinsical/class/bard',
    },
    'vicious mockery': {
        colour: '#ff00ff',
        aliases: ['Vicious Mockery', 'Songweaver’s Inspiration'],
    },

    'shadowmancer': { colour: 'purple', icon: 'intrinsical/class/warlock' },
    'shadow minion': {
        colour: 'purple',
        aliases: [
            'shadow minions', 'minions',
            'Shadow Blast',
        ],
    },

    'shepherd': { colour: 'lightblue', icon: 'intrinsical/class/cleric' },
    'stormshifter': { colour: 'lightgreen', icon: 'intrinsical/class/druid' },
    'champion': { colour: '#58180d', icon: 'intrinsical/class/fighter' },
    'zephyr': { colour: 'darkblue', icon: 'intrinsical/class/monk' },
    'oathsworn': { colour: 'orange', icon: 'intrinsical/class/paladin' },
    'hunter': { colour: 'darkgreen', icon: 'intrinsical/class/ranger' },
    'cheat': { colour: 'darkgrey', icon: 'intrinsical/class/rogue' },
    'mage': { colour: 'blue', icon: 'intrinsical/class/wizard' },


    // rests
    'safe rest': { colour: 'green' },
    'long rest': { colour: 'green' },
    'short rest': { colour: '#17dada' },
    'field rest': { colour: '#17dada' },

    // conditions
    'dying': { colour: 'red', icon: 'intrinsical/ability/constitution' },
};
