import { Ability, Ability5e, AbilityNimble, CardSystem } from '../../types';
import Card5e from './Card5e';
import CardNimble from './CardNimble';

export type CardProps = {
    system: CardSystem;
    ability: Ability;
    style?: CardStyle;
};

export type PhysicalCardProps = {
    system: CardSystem;
    abilities: Ability[];
    style?: CardStyle;
};

export type CardStyle = {
    keywordColour?: string;
    backgroundColour?: string;
    blendColour?: string;
    borderColour?: string;
};

export function CardFactory(abilities: Ability[], style?: CardStyle): JSX.Element {
    const system = abilities[0].system ?? 'dnd5e';

    return (
        <Card
            system={system}
            abilities={abilities}
            style={style}
        />
    );
}

export function Card({ system, abilities, style }: PhysicalCardProps) {
    if (system === 'nimble') {
        return (
            <CardNimble
                system='nimble'
                style={style}
                abilities={abilities as AbilityNimble[]}
            />
        );
    }

    return (
        <Card5e
            system='dnd5e'
            style={style}
            ability={abilities[0] as Ability5e}
        />
    );
}

export default Card;
