
import { useState, type MouseEvent } from 'react';

import { CardFactory } from '../src/components/Card/Card';
import { abilities } from '../src/data/loader';

import '../src/core.css';
import styles from './app.module.scss';

type Ability = (typeof abilities)[keyof typeof abilities];

function AbilityCard({ ability }: { ability: Ability }) {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        setRotation({
            x: (0.5 - y) * 5,
            y: (x - 0.5) * 5,
        });
    }

    function handleMouseLeave() {
        setHovered(false);
        setRotation({ x: 0, y: 0 });
    }

    return (
        <div
            className={styles.cardWrapper}
            onMouseEnter={() => setHovered(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div
                className={styles.card}
                style={{
                    transform: `
                        perspective(1200px)
                        scale(${hovered ? 1.43 : 1.4})
                        rotateX(${rotation.x}deg)
                        rotateY(${rotation.y}deg)
                    `,
                }}
            >
                {CardFactory([ability])}
            </div>
        </div>
    );
}

function App() {
    const [schoolFilter, setSchoolFilter] = useState('');
    const [hidePassives, setHidePassives] = useState(true);

    const cardTypes = [...new Set([
        'Ability',
        'Spell',
        'Item',
        'Passive',
        'Monster',
        'Condition',
        'Standard',
    ])].sort();

    const classes = [...new Set([
        'Berserker',
        'The Cheat',
        'Commander',
        'Hunter',
        'Mage',
        'Oathsworn',
        'Shadowmancer',
        'Shepherd',
        'Songweaver',
        'Stormshifter',
        'Zephyr',
    ])].sort();

    const spells = [...new Set([
        'Fire',
        'Ice',
        'Lightning',
        'Wind',
        'Radiant',
        'Necrotic',
        'Utility',
    ])].sort();

    const schools = [...new Set([
        ...classes,
        ...spells,
        'Ancestry',
        'Background',
        'Common',
        'Quirk',
    ])].sort();

    return (
        <>
            <header className={styles.header}>
                <select
                    value={schoolFilter}
                    onChange={(event) => setSchoolFilter(event.target.value)}
                >
                    <option value=''>All cards</option>

                    <optgroup label='Card types'>
                        {cardTypes.map((type) => (
                            <option key={type} value={type.toLowerCase()}>
                                {type}
                            </option>
                        ))}
                    </optgroup>

                    <optgroup label='Schools'>
                        {schools.map((school) => (
                            <option key={school} value={school.toLowerCase()}>
                                {school}
                            </option>
                        ))}
                    </optgroup>
                </select>

                <label>
                    <input
                        type='checkbox'
                        checked={!hidePassives}
                        onChange={(event) => setHidePassives(!event.target.checked)}
                    />
                    Show passives
                </label>
            </header>

            <main className={styles.main}>
                {Object.entries(abilities).map(([key, ability]) => {
                    if (ability.system !== 'nimble') return null;
                    if (hidePassives && ability.type === 'passive') {
                        return null;
                    }

                    const filter = schoolFilter.toLowerCase();
                    const school = String(ability.school ?? '').trim().toLowerCase();
                    const type = String(ability.type ?? '').trim().toLowerCase();

                    if (
                        filter &&
                        filter !== type &&
                        !school.includes(filter)
                    ) {
                        return null;
                    }

                    return (
                        <AbilityCard
                            key={key}
                            ability={ability}
                        />
                    );
                })}
            </main>
        </>
    );
}

export default App;
