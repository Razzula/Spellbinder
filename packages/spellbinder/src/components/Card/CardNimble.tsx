
import React, { useState } from 'react';

import { CardProps } from './Card';
import { parseMarkdown } from '../../utils';
import ScaledName from '../ScaledName';
import FancyHR from '../FancyHR';
import ScaledBody, { ScaledContent } from '../ScaledBody';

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
    const [parentElement, setParentElement] = useState<HTMLDivElement | null>(null);

    const {
        type,
        name, subname,
        level,
        castingTime,
        school,
        description,
        meta,
        higherLevel,
        source,
    } = ability as AbilityNimble;

    const fillerWords = ['of', 'the', 'and', 'in', 'on', 'at', 'to', '&', 'a', 'a*'];

    const nameWords = name.split(' ').map((word) => ({
        word,
        isFiller: fillerWords.includes(word.toLowerCase()),
    }));

    const actionType: { type: string; count: number } = castingTime ? {
        type: castingTime.type,
        count: 0,
    } : {
        type: type[0].toUpperCase() + type.slice(1),
        count: 0,
    };

    if (['Action', 'Action2', 'Action3'].includes(actionType.type)) {
        actionType.count = actionType.type === 'Action'
            ? 1
            : actionType.type === 'Action2'
                ? 2
                : 3;
        actionType.type = 'Action';
    }

    const accentColour = parentElement
        ? getComputedStyle(document.documentElement)
            .getPropertyValue(`--${type}-colour`)
            .trim()
        : `var(--${type}-colour)`;

    const parse = (text: string, backgroundColour?: string) =>
        parseMarkdown(text, backgroundColour, parentElement);

    return (
        <div
            ref={setParentElement}
            className='coreblock nimble'
            style={{
                '--backgroundColour': style?.backgroundColour,
                '--keywordColour': style?.keywordColour,
                '--accentColour': `var(--${type}-colour)`,
                '--blendColour': style?.blendColour,
                '--borderColour': style?.borderColour,
            } as React.CSSProperties}
        >
            {/* TOP LINE */}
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
                        ),
                    )}

                    <span>{actionType.type}</span>

                    {castingTime?.time && (
                        <span className='nimbleMinor'>
                            ({castingTime.time})
                        </span>
                    )}

                    {!castingTime?.time &&
                        ['Action', 'Bonus Action', 'Reaction'].includes(actionType.type) && (
                            <span className='nimbleMinor'>
                                (<Icon name='intrinsical/action/instantaneous' />)
                            </span>
                        )}
                </div>

                <div className='nimbleHeaderRight'>
                    {(type === 'spell' || type === 'monster') && (
                        <div className='nimbleLevel level'>
                            {type === 'spell'
                                ? level === '0'
                                    ? 'CANTRIP'
                                    : level !== undefined
                                        ? `TIER ${level}`
                                        : '?'
                                : level && `LVL ${level}`
                            }
                        </div>
                    )}

                    <div className='nimbleTags'>
                        {school && (
                            <span className='nimbleTag nimbleSchool'>
                                {parse(school)}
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
                                )}
                                {' '}
                            </span>
                        ))}
                    </ScaledName>
                    {subname && (
                        <span className='nimbleSubname'>
                            {' '}{subname}
                        </span>
                    )}
                </div>
            </div>

            {/* SOURCE */}
            {source && (
                <div className='sourceLabel nimbleTag'>
                    {source}
                </div>
            )}

            <FancyHR />

            {/* one scaling container */}
            <ScaledContent className='nimbleContent'>
                {/* DESCRIPTION */}
                <ScaledBody className='nimbleDescriptionBody'>
                    <div className='description'>
                        {description.flavour && (
                            <div className='descriptionLine flavour nimbleFlavour'>
                                {parse(description.flavour)}
                            </div>
                        )}

                        {description.body.map((line, i) => (
                            <div key={i} className='descriptionLine'>
                                {parse(line)}
                            </div>
                        ))}
                    </div>
                </ScaledBody>

                {/* DETAILS */}
                {meta && (
                    <div className='nimbleDetails'>
                        <FancyHR />

                        <div className='metablock'>
                            {meta.cooldown && (
                                <div>
                                    <strong>Cooldown:</strong> {parse(meta.cooldown)}
                                </div>
                            )}

                            {meta.target && (
                                <div>
                                    <strong>Target:</strong> {parse(meta.target)}
                                </div>
                            )}

                            {meta.range && (
                                <div>
                                    <strong>Range:</strong> {parse(meta.range)}
                                </div>
                            )}

                            {meta.reach && (
                                <div>
                                    <strong>Reach:</strong> {parse(meta.reach)}
                                </div>
                            )}

                            {meta.concentration && (
                                <div>
                                    <strong>Concentration:</strong> {parse(meta.concentration)}
                                </div>
                            )}

                            {meta.bloodied && (
                                <div><strong>BLOODIED.</strong> {parse(meta.bloodied)}</div>
                            )}
                            {meta.laststand && (
                                <div><strong>LAST STAND.</strong> {parse(meta.laststand)}</div>
                            )}
                            {(meta.hp || meta.armour || meta.speed || meta.save) && (
                                <div className='nimbleStats'>
                                    {([
                                        ['hp', 'HP', 'intrinsical/ability/constitution'],
                                        ['armour', 'Armour', 'intrinsical/damage/resistance'],
                                        ['speed', 'Speed', 'intrinsical/damage/lightning'],
                                        ['save', 'Save', 'razzula/dice/emphasis'],
                                    ] as const).map(([key, label, icon]) => (
                                        meta[key] && (
                                            <div key={key} className='nimbleStat'>
                                                <Icon name={icon} className='nimbleStatIcon' />
                                                <span className='nimbleStatValue'>
                                                    {parse(meta[key]!)}
                                                </span>
                                            </div>
                                        )
                                    ))}
                                </div>
                            )}

                            {meta.damage && (
                                <div>
                                    <strong>Damage:</strong> {parse(meta.damage.amount)}
                                    {meta.damage.type && (
                                        <span> ({parse(meta.damage.type)})</span>
                                    )}
                                </div>
                            )}

                            {meta.effect && (
                                <div>
                                    <strong>Effect:</strong> {parse(meta.effect)}
                                </div>
                            )}

                            {meta.duration && (
                                <div>
                                    <strong>Duration:</strong> {parse(meta.duration)}
                                </div>
                            )}

                            {meta.resource && (
                                <div>
                                    <strong>Cost:</strong> {parse(meta.resource)}
                                </div>
                            )}

                            {meta.properties && (
                                <div>
                                    <strong>Properties:</strong> {meta.properties.map((prop, i) => (
                                        <span key={i}>
                                            {parse(prop)}
                                            {i < meta.properties!.length - 1 && ', '}
                                        </span>
                                    ))}
                                </div>
                            )}
                            {meta.value && (
                                <div>
                                    <strong>Value:</strong> {parse(meta.value)}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* UPCASTING */}
                {higherLevel && (
                    <ScaledBody className='nimbleUpcast' shrinksFirst>
                        {/* <span className='nimbleUpcastLabel'>
                            {type === 'spell' ? 'UPCAST' : 'HIGH LEVELS'}
                        </span> */}
                        <div className='nimbleUpcastText'>
                            * {parse(higherLevel, accentColour)}
                        </div>
                    </ScaledBody>
                )}
            </ScaledContent>
        </div>
    );
}

export default CardNimble;
