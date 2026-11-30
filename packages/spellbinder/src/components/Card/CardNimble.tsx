import { CardProps } from './Card';
import { parseMarkdown } from '../../utils';
import ScaledName from '../ScaledName';
import FancyHR from '../FancyHR';
import ScaledBody from '../ScaledBody';

import Icon from '../../assets/icons/icons';
import './Card.css';
import { AbilityNimble } from '../../types';

export function CardNimble({
    ability,
    style = {
        keywordColour: '#9b2818',
        backgroundColour: '#fdf1dc',
        blendColour: '#d2ba88',
        borderColour: '#a5792a',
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
        const isFiller = fillerWords.includes(lower);
        return { word, isFiller };
    });

    const actionType: { type: string, count: number } = { type: castingTime.type, count: 0 };
    if (['Action', 'Action2', 'Action3'].includes(castingTime.type)) {
        actionType.type = 'Action';
        if (castingTime.type == 'Action') {
            actionType.count = 1;
        }
        else if (castingTime.type == 'Action2') {
            actionType.count = 2;
        }
        else if (castingTime.type == 'Action3') {
            actionType.count = 3;
        }
    }

    return (
        <div className='coreblock'
            style={{
                '--backgroundColour': style?.backgroundColour,
                '--keywordColour': style?.keywordColour,
                '--accentColour': `var(--${type}-colour)`,
                '--blendColour': style?.blendColour,
                '--borderColour': style?.borderColour,
            } as React.CSSProperties}
        >

            {/* HEADER */}
            <div className='header'>
                {type === 'spell' &&
                    <div className='level'>
                        {level !== undefined ? `${level} ` : '?'}
                    </div>
                }
                <ScaledName>
                    {
                        nameWords.map(({ word, isFiller }, i) => (
                            <span key={i}>
                                {isFiller ? (
                                    <span className='restChars'>{word.toUpperCase()}</span>
                                ) : (
                                    <>
                                        <span className={word[0] !== '(' ? 'firstChar' : 'restChars'}>{word[0].toUpperCase()}</span>
                                        <span className='restChars'>{word.slice(1).toUpperCase()}</span>
                                    </>
                                )}{' '}
                            </span>
                        ))
                    }
                </ScaledName>
            </div>

            {source && (
                <div className='sourceLabel'>
                    {source.split('').join('\n')}
                </div>
            )}

            <FancyHR />

            <div className='row'>
                <div className='row'>
                    <div className='meta major'>
                        {
                            Array.from({ length: Math.max(actionType.count, 1) }, (_, i) => (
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
                            ))
                        }
                        {actionType.type}
                    </div>
                    <div className='meta' style={{
                        marginLeft: '0.2em',
                    }}>
                        {castingTime.time && <span className='minor'> ({castingTime.time})</span>}
                        {!castingTime.time && (['Action', 'Bonus Action', 'Reaction'].includes(actionType.type)) &&
                            <span> (<Icon name='intrinsical/action/instantaneous' />)</span>
                        }
                    </div>
                </div>
                <div className='meta minor'>
                    {parseMarkdown(school)}
                </div>
            </div>

            {/* BODY */}
            <ScaledBody>
                <div className='description'>
                    {description.flavour &&
                        <div className='descriptionLine flavour'>
                            {parseMarkdown(description.flavour)}
                        </div>
                    }
                    {
                        description.body.map((line, i) => (
                            <div key={i} className='descriptionLine'>
                                {parseMarkdown(line)}
                            </div>
                        ))
                    }
                </div>
            </ScaledBody>

            {meta &&
                <>
                    <FancyHR />

                    <div className='metablock'>
                        {/* metadata */}
                        {meta?.cooldown &&
                            <div>
                                <strong>Cooldown:</strong> {parseMarkdown(meta?.cooldown)}
                            </div>
                        }
                        {(meta?.range || meta?.area) &&
                            <div>
                                <strong>
                                    {meta?.range && <span className='metaLabel'>Range</span>}
                                    {meta?.range && meta?.area && <span className='metaLabel'>, </span>}
                                    {meta?.area && <span className='metaLabel'>Area</span>}
                                    :
                                </strong>
                                {' '}
                                <span>
                                    {meta?.range && <span className='metaLabel'>{parseMarkdown(meta?.range)}</span>}
                                    {meta?.range && meta?.area && <span className='metaLabel'> (</span>}
                                    {meta?.area && <span className='metaLabel'>{parseMarkdown(meta?.area)}</span>}
                                    {meta?.range && meta?.area && <span className='metaLabel'>)</span>}
                                </span>
                            </div>
                        }
                        {(meta?.reach || meta?.area) &&
                            <div>
                                <strong>
                                    {meta?.reach && <span className='metaLabel'>Reach</span>}
                                    {meta?.reach && meta?.area && <span className='metaLabel'>, </span>}
                                    {meta?.area && <span className='metaLabel'>Area</span>}
                                    :
                                </strong>
                                {' '}
                                <span>
                                    {meta?.reach && <span className='metaLabel'>{parseMarkdown(meta?.reach)}</span>}
                                    {meta?.reach && meta?.area && <span className='metaLabel'> (</span>}
                                    {meta?.area && <span className='metaLabel'>{parseMarkdown(meta?.area)}</span>}
                                    {meta?.reach && meta?.area && <span className='metaLabel'>)</span>}
                                </span>
                            </div>
                        }
                        {meta?.duration &&
                            <div>
                                <strong>Duration:</strong> {meta?.duration} {meta?.concentration && '(Concentration)'}
                            </div>
                        }
                        {meta?.save &&
                            <div>
                                <strong>Save:</strong> {meta?.save}
                            </div>
                        }
                        {/* {meta?.dc &&
                            <div>
                                <strong>DC:</strong> {meta?.dc}
                            </div>
                        } */}
                        {meta?.effect &&
                            <div>
                                <strong>Effect:</strong> {parseMarkdown(meta?.effect)}
                            </div>
                        }
                        {meta?.damage &&
                            <div>
                                <strong>Damage:</strong> {parseMarkdown(meta?.damage.amount)} {meta.damage.type && <span>({parseMarkdown(meta.damage.type)})</span>}
                            </div>
                        }
                        {meta?.resource &&
                            <div>
                                <strong>Cost:</strong> {parseMarkdown(meta?.resource)}
                            </div>
                        }
                    </div>
                </>
            }

            <FancyHR />

            {/* FOOTER */}
            {higherLevel &&
                // upcasting information
                <div className='submetablock'>* {parseMarkdown(higherLevel)}</div>
            }

        </div>
    );
}

export default CardNimble;
