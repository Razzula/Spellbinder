export type PhysicalCard = Ability | [Ability, Ability];

export type Ability =
    | Ability5e
    | AbilityNimble;

export type CardSystem = 'dnd5.5e' | 'nimble';
type AbilityCore = {
    system: CardSystem,
    halvable?: boolean,
}

export type Ability5e = AbilityCore & {
    type: 'spell' | 'ability' | 'standard' | 'item';
    name: string;
    castingTime: {
        type: 'Action' | 'Bonus Action' | 'Reaction' | 'Feat' | 'Free' | 'Rider Effect' | 'Response' ;
        time?: string;
    };
    school: string;
    description: {
        flavour?: string;
        body: string[];
    };
    meta?: {
        range?: string;
        area?: string;
        save?: string;
        dc?: string;
        attack?: string;
        damage?: {
            type: string;
            amount: string;
        };
        duration?: string;
        effect?: string;
    };
    level?: number;
    components?: {
        verbal?: boolean;
        somatic?: boolean;
        material?: string;
        ritual?: boolean;
        concentration?: boolean;
        attunement?: boolean;
    };
    higherLevel?: string;
    source: string;
};

export type AbilityNimble = AbilityCore & {
    type: 'standard' | 'ability' | 'spell' | 'item' | 'passive' | 'monster' | 'condition';
    name: string;
    subname?: string;
    castingTime?: {
        type: 'Action' | 'Action2' | 'Action3' | 'Reaction' | 'Free Action' | 'Free Reaction' | 'Rider Effect' | 'Response' | 'Passive';
        time?: string;
    };
    school: string;
    description: {
        flavour?: string;
        body: string[];
    };
    meta?: {
        cooldown?: string;
        resource?: string;

        effect?: string;
        damage?: {
            type: string;
            amount: string;
        };

        concentration?: string;
        duration?: string;

        reach?: string;
        range?: string;
        target?: string;
        
        value?: string;
        properties?: string[];
        attunement?: string;

        // MONSTER STAT BLOCKS
        hp?: string;
        armour?: string;
        speed?: string;
        save?: string;
        bloodied?: string;
        laststand?: string;

        area?: string;
    };
    level?: string;
    higherLevel?: string;
    source: string;
};
