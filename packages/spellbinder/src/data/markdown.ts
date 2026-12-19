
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
    // 'blinded': { colour: 'red', icon: 'intrinsical/condition/blinded' },
    // 'charmed': { colour: 'red', icon: 'intrinsical/condition/charmed' },
    // 'deafened': { colour: 'red', icon: 'intrinsical/condition/deafened' },
    // 'exhaustion': { colour: 'red', icon: 'intrinsical/condition/exhaustion' },
    // 'frightened': { colour: 'red', icon: 'intrinsical/condition/frightened' },
    // // 'grappled': { colour: 'red', icon: 'intrinsical/condition/grappled' },
    // 'incapacitated': { colour: 'red', icon: 'intrinsical/condition/incapacitated' },
    // 'invisible': { colour: 'lightblue', icon: 'intrinsical/condition/invisible' },
    // 'paralyzed': { colour: 'red', icon: 'intrinsical/condition/paralyzed' },
    // 'petrified': { colour: 'red', icon: 'intrinsical/condition/petrified' },
    // 'poisoned': { colour: 'red', icon: 'intrinsical/condition/poisoned' },
    // 'prone': { colour: 'red', icon: 'intrinsical/condition/prone' },
    // 'restrained': { colour: 'red', icon: 'intrinsical/condition/restrained' },
    // 'stunned': { colour: 'red', ico n: 'intrinsical/condition/stunned' },
    // 'unconscious': { colour: 'red', icon: 'intrinsical/condition/unconscious' },

    // 'bloodied': { colour: 'red', icon: 'intrinsical/ability/constitution' },

    'immunity': { colour: 'green', icon: 'intrinsical/damage/immunity',
         aliases: ['immune',],
    },
    'resistance': { colour: 'green', icon: 'intrinsical/damage/resistance',
        aliases: ['resistant',],
    },
    'vulnerability': { colour: 'red', icon: 'intrinsical/damage/vulnerability',
        aliases: ['vulnerable', 'weakness',],
    },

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
    'attack': { colour: 'var(--standard-colour)',
        aliases: ['attacks', 'attacked',],
    },
    // 'dash': { colour: 'var(--standard-colour)' },
    'disengage': { colour: 'var(--standard-colour)' },
    // 'dodge': { colour: 'var(--standard-colour)' },
    'help': { colour: 'var(--standard-colour)' },
    // 'hide': { colour: 'var(--standard-colour)' },
    // 'ready': { colour: 'var(--standard-colour)' },
    // 'search': { colour: 'var(--standard-colour)' },
    // 'improvise': { colour: 'var(--standard-colour)' },
    // 'interact': { colour: 'var(--standard-colour)' },
    // 'study': { colour: 'var(--standard-colour)' },
    // 'influence': { colour: 'var(--standard-colour)' },

    'unarmed strike': { colour: 'var(--keywordColour)',
        aliases: ['unarmed strikes',],
    },
    'opportunity attack': { colour: 'var(--keywordColour)' },

    // misc.
    'proficiency': { colour: 'green', icon: 'intrinsical/proficiency/proficient' },
    'proficient': { colour: 'green', icon: 'intrinsical/proficiency/proficient' },
    'expertise': { colour: 'green', icon: 'intrinsical/proficiency/expertise' },

    'successful': { colour: 'green' },
    'failed': { colour: 'red' },
    'fails': { colour: 'red' },

    'bonus': { colour: '#ffa500', icon: 'razula/action/bonus action',
        aliases: ['bonus action', 'bonus actions',],
    },
    'action': { colour: 'green', icon: 'razula/action/action',
        aliases: ['actions', 'free action', 'action point', 'action points',],
    },
    'reaction': { colour: '#ff69b4', icon: 'razula/action/reaction',
        aliases: ['free reaction',],
    },

    // spells
    'magic': {
        colour: 'var(--spell-colour)',
        aliases: [
            'spell', 'spells', 'cast', 'spell tier', 'cantrip', 'cantrips', 'manna', 'Spellcasting', 'spellcasting focus',
        ],
    },
    'shield': { colour: 'var(--spell-colour)' },

    // NIMBLE

    // standard keywords
    'ability': { colour: 'var(--keywordColour)',
        aliases: ['abilities', 'ability check', 'ability checks'],
    },
    'stat': { colour: 'var(--keywordColour)',
        aliases: [
            'stats',
            'strength', 'dexterity', 'intelligence', 'will',
        ],
    },
    'skill': { colour: 'var(--keywordColour)',
        aliases: [
            'skills', 'check', 'checks',
            'arcana', 'examination', 'finesse', 'influence', 'insight', 'might', 'lore', 'naturecraft', 'perception', 'stealth',
        ],
    },
    'die': { colour: 'var(--keywordColour)',
        aliases: ['dice', 'damage die', 'damage dice',],
    },
    'crit': { colour: 'var(--keywordColour)',
        aliases: ['crits', 'critical hit', 'exploding crit'],
    },
    'armour': { colour: 'var(--keywordColour)' },
    'speed': { colour: 'var(--keywordColour)' },
    'initiative': { colour: 'var(--keywordColour)' },
    'save': { colour: 'var(--keywordColour)',
        aliases: ['saving throw', 'saving throws', 'saves']
    },

    // standard attacks
    'assess': { colour: 'var(--standard-colour)' },
    'cast': { colour: 'var(--standard-colour)' },
    'defend': { colour: 'var(--standard-colour)',
        aliases: ['defending'], },
    'interpose': { colour: 'var(--standard-colour)',
        aliases: ['interposing'],
    },
    'move': { colour: 'var(--standard-colour)',
        aliases: ['moved', 'push', 'movement'],
    },

    'undead': { colour: 'black', icon: 'intrinsical/damage/necrotic' },

    // conditions
    'blinded': { colour: 'red', icon: 'intrinsical/condition/blinded',
        aliases: ['blind', 'blinding',],
    },
    'bloodied': { colour: 'red', icon: 'intrinsical/ability/constitution' },
    'charmed': { colour: 'red', icon: 'intrinsical/condition/charmed' },
    'dazed': { colour: 'red', icon: 'intrinsical/condition/dazed' },
    'dying': { colour: 'red', icon: 'intrinsical/ability/constitution' },
    'dead': { colour: 'red', },
    'frightened': { colour: 'red', icon: 'intrinsical/condition/frightened',
        aliases: ['fear',],
    },
    'grappled': { colour: 'red', icon: 'intrinsical/condition/grappled',
        aliases: ['grappling', 'grapple',],
    },
    'hampered': { colour: 'red', icon: 'intrinsical/condition/hampered' },
    'incapacitated': { colour: 'red', icon: 'intrinsical/condition/incapacitated' },
    'invisible': { colour: 'lightblue', icon: 'intrinsical/condition/invisible' },
    'petrified': { colour: 'red', icon: 'intrinsical/condition/petrified' },
    'poisoned': { colour: 'red', icon: 'intrinsical/condition/poisoned' },
    'prone': { colour: 'red', icon: 'intrinsical/condition/prone' },
    'restrained': { colour: 'red', icon: 'intrinsical/condition/restrained',
        aliases: ['restrain', 'restraining',],
    },
    'riding': { colour: 'red', icon: 'intrinsical/condition/riding' },
    'slowed': { colour: 'red', icon: 'intrinsical/condition/slowed' },
    'taunted': { colour: 'red', icon: 'intrinsical/condition/taunted' },
    'wounded': { colour: 'red', icon: 'intrinsical/ability/constitution',
        aliases: ['wound', 'wounds'],
    },

    // minor statues
    'smouldering': { colour: 'red', icon: 'intrinsical/damage/fire' },
    'charged': { colour: '#cb8747', icon: 'intrinsical/damage/lightning' },
    'distracted': { colour: 'magenta', icon: 'intrinsical/damage/psychic' },

    'disease': { colour: 'darkgreen', icon: 'intrinsical/damage/poison',
        aliases: ['diseased'],
    },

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
            'Summon Shadows', 'shadow minions', 'minions',
            'Shadow Blast',
            'Holy Blast', 'Conscription',
        ],
    },

    'shepherd': { colour: 'lightblue', icon: 'intrinsical/class/cleric' },

    'stormshifter': { colour: 'lightgreen', icon: 'intrinsical/class/druid' },
    'beastshift': { colour: 'lightgreen', icon: 'intrinsical/class/druid',
        aliases: ['beastshift charge', 'beastshift charges', 'beastshifting', 'beastshifted',],
    },
    'direbeast forms': { colour: 'lightgreen',
        aliases: ['fearsome beast', 'beast of the pack', 'beast of nightmares'],
    },

    'champion': { colour: '#58180d', icon: 'intrinsical/class/fighter' },
    'zephyr': { colour: 'darkblue', icon: 'intrinsical/class/monk' },
    'oathsworn': { colour: 'orange', icon: 'intrinsical/class/paladin',
        aliases: [
            'judgment die', 'judgment dice',
            'healing power',
        ],
    },
    'radiant judgment': { colour: 'orange', },

    'hunter': { colour: 'darkgreen', icon: 'intrinsical/class/ranger' },
    'cheat': { colour: 'darkgrey', icon: 'intrinsical/class/rogue' },
    'mage': { colour: 'blue', icon: 'intrinsical/class/wizard' },


    // damage
    'wind': { colour: 'grey', icon: 'intrinsical/damage/thunder' },

    // rests
    'safe rest': { colour: 'green',
        aliases: ['safe rests', 'safe resting', 'safe rested'],
     },
    'long rest': { colour: 'green' },
    'short rest': { colour: '#17dada' },
    'field rest': { colour: '#17dada',
        aliases: ['field rests', 'field resting', 'field rested'],
    },
    'temp hp': { colour: '#17dada', icon: 'intrinsical/ability/constitution',
        aliases: ['healing',],
    },
    'hit die': {
        colour: '#17dada',
        aliases: ['hit dice',],
    },

    // 
    'rushed attack': { colour: '#ff0000' },

    // creatures
    'celestial': { colour: 'gold',
        aliases: ['celestials',],
    },

    // FLAGS
    'american': { colour: '#ff0000',
        aliases: ['armor', 'mana', 'color'],
    },
    'yankee': { colour: '#ff00ff',
        aliases: ['smoldering'],
    },
};
