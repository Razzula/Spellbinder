
import { CardProps } from './Card';
import { parseMarkdown } from '../../utils';
import ScaledName from '../ScaledName';
import FancyHR from '../FancyHR';
import ScaledBody from '../ScaledBody';

import Icon from '../../assets/icons/icons';
import './Card.css';
import './CardNimble.css';
import { AbilityNimble } from '../../types';

export function CardNimble({
    ability,
    style = {
        keywordColour: '#9b2818',
        backgroundColour: '#ffffff',
        blendColour: '#777777',
        borderColour: '#222222',
    },
}: CardProps) {

    const {
        type,
        name,
        level,
        castingTime,
        school,
        description,
        meta,
        higherLevel,
        source,
    } = ability as AbilityNimble;

    const fillerWords = ['of', 'the', 'and', 'in', 'on', 'at', 'to', '&', 'a', 'a*'];

    const nameWords = name.split(' ').map((word) => {
        const lower = word.toLowerCase();
        return {
            word,
            isFiller: fillerWords.includes(lower),
        };
    });

    const actionType: { type: string, count: number } = {
        type: castingTime.type,
        count: 0,
    };

    if (['Action', 'Action2', 'Action3'].includes(castingTime.type)) {
        actionType.type = 'Action';

        if (castingTime.type === 'Action') {
            actionType.count = 1;
        }
        else if (castingTime.type === 'Action2') {
            actionType.count = 2;
        }
        else if (castingTime.type === 'Action3') {
            actionType.count = 3;
        }
    }

    const accentColour = getComputedStyle(document.documentElement)
        .getPropertyValue(`--${type}-colour`)
        .trim();

    return (
        <div
            className='coreblock nimble'
            style={{
                '--backgroundColour': style?.backgroundColour,
                '--keywordColour': style?.keywordColour,
                '--accentColour': `var(--${type}-colour)`,
                '--blendColour': style?.blendColour,
                '--borderColour': style?.borderColour,
            } as React.CSSProperties}
        >

            {/* TOP LINE: ACTIONS, LEVEL AND TAGS */}
            <div className='nimbleTopline'>

                <div className='nimbleAction meta major'>
                    {Array.from(
                        { length: Math.max(actionType.count, 1) },
                        (_, i) => (
                            <Icon
                                key={i}
                                name={`razzula/action/${actionType.type.toLowerCase()}`}
                                style={{
                                    display: 'inline-block',
                                    height: '1em',
                                    width: '1em',
                                    verticalAlign: '-0.125em',
                                }}
                            />
                        )
                    )}
                    <span>{actionType.type}</span>
                    {castingTime.time && (
                        <span className='nimbleMinor'>
                            ({castingTime.time})
                        </span>
                    )}
                    {!castingTime.time &&
                        ['Action', 'Bonus Action', 'Reaction'].includes(actionType.type) && (
                            <span className='nimbleMinor'>
                                (<Icon name='intrinsical/action/instantaneous' />)
                            </span>
                        )
                    }
                </div>

                <div className='nimbleHeaderRight'>
                    {type === 'spell' && (
                        <div className='nimbleLevel level'>
                            {level === 0 ? 'CANTRIP' : level !== undefined ? `TIER ${level}` : '?'}
                        </div>
                    )}

                    <div className='nimbleTags'>
                        {school && (
                            <span className='nimbleTag nimbleSchool'>
                                {parseMarkdown(school)}
                            </span>
                        )}

                        {meta?.area && (
                            <span
                                className='nimbleTag nimbleAoE'
                                title={meta.area}
                            >
                                AoE
                            </span>
                        )}

                        {meta?.concentration && (
                            <span className='nimbleTag'>
                                Concentration
                            </span>
                        )}
                    </div>
                </div>

            </div>

            {/* TITLE */}
            <div className='nimbleTitleBlock'>
                <div className='header nimbleTitle'>
                    <ScaledName>
                        {nameWords.map(({ word, isFiller }, i) => (
                            <span key={i}>
                                {isFiller ? (
                                    <span className='restChars'>
                                        {word.toUpperCase()}
                                    </span>
                                ) : (
                                    <>
                                        <span className={word[0] !== '(' ? 'firstChar' : 'restChars'}>
                                            {word[0].toUpperCase()}
                                        </span>
                                        <span className='restChars'>
                                            {word.slice(1).toUpperCase()}
                                        </span>
                                    </>
                                )}{' '}
                            </span>
                        ))}
                    </ScaledName>
                </div>
            </div>

            {/* SOURCE */}
            {source && (
                <div className='sourceLabel nimbleTag'>
                    {source}
                </div>
            )}

            <FancyHR />

            {/* DESCRIPTION: FLAVOUR FIRST */}
            <div className='nimbleContent'>

                <ScaledBody>
                    <div className='description'>

                        {description.flavour && (
                            <div className='descriptionLine flavour nimbleFlavour'>
                                {parseMarkdown(description.flavour)}
                            </div>
                        )}

                        {description.body.map((line, i) => (
                            <div key={i} className='descriptionLine'>
                                {parseMarkdown(line)}
                            </div>
                        ))}

                    </div>
                </ScaledBody>

            </div>

            {/* DETAILS */}
            {meta && (
                <div className='nimbleDetails'>
                    <FancyHR />

                    <div className='metablock'>

                        {meta?.cooldown && (
                            <div>
                                <strong>Cooldown:</strong> {parseMarkdown(meta.cooldown)}
                            </div>
                        )}

                        {meta?.range && (
                            <div>
                                <strong>Range:</strong> {parseMarkdown(meta.range)}
                            </div>
                        )}

                        {meta?.reach && (
                            <div>
                                <strong>Reach:</strong> {parseMarkdown(meta.reach)}
                            </div>
                        )}

                        {meta?.duration && (
                            <div>
                                <strong>Duration:</strong> {meta.duration}
                            </div>
                        )}

                        {meta?.concentration && (
                            <div>
                                <strong>Concentration:</strong> Yes
                            </div>
                        )}

                        {meta?.save && (
                            <div>
                                <strong>Save:</strong> {meta.save}
                            </div>
                        )}

                        {meta?.effect && (
                            <div>
                                <strong>Effect:</strong> {parseMarkdown(meta.effect)}
                            </div>
                        )}

                        {meta?.damage && (
                            <div>
                                <strong>Damage:</strong> {parseMarkdown(meta.damage.amount)}
                                {meta.damage.type && (
                                    <span> ({parseMarkdown(meta.damage.type)})</span>
                                )}
                            </div>
                        )}

                        {meta?.resource && (
                            <div>
                                <strong>Cost:</strong> {parseMarkdown(meta.resource)}
                            </div>
                        )}

                    </div>
                </div>
            )}

            {/* UPCASTING */}
            {higherLevel && (
                <div className='nimbleUpcast'>
                    <span className='nimbleUpcastLabel'>
                        {/* {type === 'spell' ? 'UPCAST' : 'HIGH LEVELS'} */}
                    </span>
                    <div className='nimbleUpcastText'>
                        * {parseMarkdown(higherLevel, accentColour)}
                    </div>
                </div>
            )}

        </div>
    );
}

export default CardNimble;
