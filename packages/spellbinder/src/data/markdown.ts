export const keywordMap: Record<string, { colour?: string; icon?: string }> = {
    // damages
    'acid': { colour: 'green', icon: 'intrinsical/damage/acid' },
    'cold': { colour: 'cyan', icon: 'intrinsical/damage/cold' },
    'fire': { colour: 'red', icon: 'intrinsical/damage/fire' },
    'force': { colour: 'purple', icon: 'intrinsical/damage/force' },
    'lightning': { colour: '#cb8747', icon: 'intrinsical/damage/lightning' },
    'necrotic': { colour: 'black', icon: 'intrinsical/damage/necrotic' },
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

    // area of effect https://www.dndbeyond.com/sources/dnd/phb-2024/rules-glossary#AreaofEffect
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

    // hazards https://www.dndbeyond.com/sources/dnd/phb-2024/rules-glossary#Hazard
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
    
    // monk
    'anachronist': { colour: '#17dada', icon: 'intrinsical/class/anachronist' },
    'momentum': { colour: '#17dada', icon: 'intrinsical/class/anachronist' },
    'imprint': { colour: '#17dada', icon: 'intrinsical/class/anachronist' },
    'tactical': { colour: '#17dada', },
    'recall': { colour: '#17dada', },
    'checkpoint': { colour: '#17dada', },

    // standard attacks
    'attack': { colour: 'var(--keywordColour)', },
    'dash': { colour: 'var(--keywordColour)', },
    'disengage': { colour: 'var(--keywordColour)', },
    'dodge': { colour: 'var(--keywordColour)', },
    'help': { colour: 'var(--keywordColour)', },
    'hide': { colour: 'var(--keywordColour)', },
    'ready': { colour: 'var(--keywordColour)', },
    'search': { colour: 'var(--keywordColour)', },
    'improvise': { colour: 'var(--keywordColour)', },
    'interact': { colour: 'var(--keywordColour)', },
    'study': { colour: 'var(--keywordColour)', },
    'influence': { colour: 'var(--keywordColour)', },

    'unarmed': { colour: 'var(--keywordColour)', }, // XXX
    'strike': { colour: 'var(--keywordColour)', }, // XXX
    'strikes': { colour: 'var(--keywordColour)', }, // XXX
    'attacks': { colour: 'var(--keywordColour)', },
    'opportunity': { colour: 'var(--keywordColour)', },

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

    // rests
    // 'short': { colour: 'blue' },
    // 'long': { colour: 'green' },

    // spells
    'magic': { colour: 'var(--spell-colour)' },
    'shield': { colour: 'var(--spell-colour)' },
    'spell': { colour: 'var(--spell-colour)' },

    // NIMBLE

    // standard keywords
    'die': { colour: 'var(--keywordColour)', },
    'dice': { colour: 'var(--keywordColour)', },
    'armour': { colour: 'var(--keywordColour)', },
    'speed': { colour: 'var(--keywordColour)', },
    'initiative': { colour: 'var(--keywordColour)', },

    // standard attacks
    // 'attack': { colour: 'var(--keywordColour)', },
    // 'opportunity': { colour: 'var(--keywordColour)', },
    'assess': { colour: 'var(--keywordColour)', },
    'cast': { colour: 'var(--keywordColour)', },
    'defend': { colour: 'var(--keywordColour)', },
    // 'help': { colour: 'var(--keywordColour)', },
    'interpose': { colour: 'var(--keywordColour)', },
    'move': { colour: 'var(--keywordColour)', },

    'moved': { colour: 'var(--keywordColour)', },
    'attacked': { colour: 'var(--keywordColour)', },

    // classes
    // 'artificer': { colour: '#58180d', icon: 'intrinsical/class/artificer' },
    'berserker': { colour: '#9b2818', icon: 'intrinsical/class/barbarian' },
    'songweaver': { colour: '#ff00ff', icon: 'intrinsical/class/bard' },
    'shepherd': { colour: 'lightblue', icon: 'intrinsical/class/cleric' },
    'stormshifter': { colour: 'lightgreen', icon: 'intrinsical/class/druid' },
    'champion': { colour: '#58180d', icon: 'intrinsical/class/fighter' },
    'zephyr': { colour: 'darkblue', icon: 'intrinsical/class/monk' },
    'oathsworn': { colour: 'orange', icon: 'intrinsical/class/paladin' },
    'hunter': { colour: 'darkgreen', icon: 'intrinsical/class/ranger' },
    'cheat': { colour: 'darkgrey', icon: 'intrinsical/class/rogue' },
    // 'sorcerer': { colour: 'purple', icon: 'intrinsical/class/sorcerer' },
    // 'warlock': { colour: 'orange', icon: 'intrinsical/class/warlock' },
    'mage': { colour: 'blue', icon: 'intrinsical/class/wizard' },

    // berserker
    'fury': { colour: '#9b2818', icon: 'intrinsical/class/barbarian' },

    // rests
    'safe': { colour: 'green' },
    'long': { colour: 'blue' },
    'short': { colour: 'red' },

    // conditions
    'dying': { colour: 'red', icon: 'intrinsical/ability/constitution' },

    // schools of magic
    // 'wind': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/abjuration' },
    // 'conjuration': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/conjuration' },
    // 'divination': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/divination' },
    // 'enchantment': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/enchantment' },
    // 'evocation': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/evocation' },
    // 'illusion': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/illusion' },
    // 'necromancy': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/necro' },
    // 'wind': { colour: 'var(--keywordColour)', icon: 'intrinsical/spell/transmutation' },
};
