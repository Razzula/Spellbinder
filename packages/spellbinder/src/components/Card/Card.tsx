import { Ability, Ability5e, AbilityNimble, CardSystem } from '../../types';
import Card5e from './Card5e';
import CardNimble from './CardNimble';

export type CardProps = {
    system: CardSystem;
    ability: Ability;
    style?: CardStyle;
};

export type CardStyle = {
    keywordColour?: string;
    backgroundColour?: string;
    blendColour?: string;
    borderColour?: string;
};

export function CardFactory(ability: Ability, styles?: any): JSX.Element {
    const system = ability.system ?? 'dnd5e';

    return (
        <Card   
            system={system}
            ability={ability}

            {...styles}
        />
    );
}

export function Card({ system, ability, style }: CardProps) {
    switch (system) {
        case 'dnd5e':
            return <Card5e
                system={system} style={style}
                ability={ability as Ability5e}
            />;

        case 'nimble':
            return <CardNimble
                system={system} style={style}
                ability={ability as AbilityNimble}
            />;
    }
}

export default Card;
