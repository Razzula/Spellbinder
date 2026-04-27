// import { CardFactory, abilities } from 'spellbinder';
import { CardFactory, abilities } from '../../spellbinder/src/index';

import './App.css'

function App() {

    const characters = {
        "Andreas": {
            cards: [
                // "Attack",
                // "Opportunity Attack",
                // "Two-Weapon Fighting",
                // "Attack: Dagger",
                // "Attack: Rapier",
                // "Attack: Unarmed Strike",
                // "Nimble Dodge",

                // "Bardic Inspiration",

                // "Thunderclap",
                // "Vicious Mockery",
                // "Cure Wounds",
                // "Healing Word",
                // "Command",
                // "Unseen Servant",

                // "Dissonant Whispers",
            ],
        },
        "Nim Tealeaf": {
            cards: [
                // "Attack",
                // "Opportunity Attack",
                // "Attack: Crossbow",
                // "Attack: Dagger",
                // "Attack: Spear",
                // "Attack: Unarmed Strike",
                // "Initiative Swap",
                // "Luck",

                // "Bonus Unarmed Strike",

                // "Flurry of Blows",
                // "Patient Defense",
                // "Step of the Wind",
                // "Uncanny Metabolism",
            ],
        },
        "Isla Ironnee": {
            cards: [
                // "Attack",
                // "Opportunity Attack",
                //     "Attack: Silvered Dagger",
                //     "Attack: Unarmed Strike",
                // "Battle Medic",
                // "Healing Rerolls",
                // "Stonecunning",

                // "Hunter's Mark",

                // "Animal Friendship",
                // "Alarm",

                // "Nick (Dagger)",
                // "Push (Greatclub)",

                // "Speak with Animals",
            ],
        },
        "Spee Dy": {
            cards: [
                // "Attack",
                // "Opportunity Attack",
                //     "Attack: Handaxe",
                //     "Attack: Longbow",
                //     "Attack: Longsword",
                //     "Attack: Unarmed Strike",
                // "Initiative Swap",

                // "Rage",

                // "Sap (Longsword)",
                // "Slow (Longbow)",

                // "Reckless Attack",
            ],
        },
        "Saxon": {
            cards: [
                // "Bark of the Witans",
                // "Howl of the Barrow",
                // "Flickerstep",
                // "Blinkstep",
                // "Luminous Trail",
                // "Magical Awareness",
            ],
        },
        // "404": {

        // },
        // "Baglin": {

        // },
        "Boblin": {
            cards: [
                // GOBLIN
                // 'Fury of the Small',
                // 'Nimble Escape',

                // BACKGROUND
                // 'Lucky',

                // ANACHRONIST
                // Butterfly Effects (3,6,11,15)
                // 'Reactive Strike',
                // 'Retroactive Continuity',
                // 'Attack of Impossibility',
                // 'Tactical Blink',
                // 'Kinetic Battery',
                // 'Not Your Time',
                // 'Let\'s Try That Again',
                // 'Wait a* Second',
                // 'Savescum',
                // 'Unstable Anomaly',
                // 'Time Loop',
                // 'Schrödinger\'s Coin Toss',

                // 1
                // 'Strike Momentum',
                // 'Movement Momentum',
                // 'Checkpoint', 'Echo Step',
                // 2
                // 'Temporal Slip',
                // 'Imprint', 'Tactical Recall',
                // 4
                // 'No Time to Rest',
                // 5
                // 'Hot Reload',
                // 7
                // 'Extra Reaction',
                // 10
                // 'Impulse Chain',
                // 'Forecast',
                // 13
                // 'Extra Extra Reaction',
                // 'Deterministic Forecast',

                // ASI (4,8,12)
                // 'Parry',

                // EXTRA
                // Captain
                // 'Bolstering Performance',
                // Tiamat
                // 'Eldritch Blast',

                // ITEMS
                // 'Snake Fang Dagger',
                // 'Ring of Healing', 'Cure Wounds',
                // 'Robe of Useful Items',
            ],
        },
        "Laydul": {
            cards: [
                // "Attack",
                // "Opportunity Attack",

                // Kobold
                // 'Draconic Cry',
                // 'Sorcerous Burst',

                // Background
                // 'Lucky',

                // Monk
                // "Bonus Unarmed Strike",

                // "Flurry of Blows",
                // "Patient Defense",
                // "Step of the Wind",
                // "Uncanny Metabolism",

                // Symbiote
                // Shared Senses
                // 'Meat Shield',
                // 'Mutualistic Aid',
                // 'Symbiotic Economy',

                'Hand of Aid',
                'Bruised for Others',
                
                'Tavern Brawler',
            ],
        },
        // "McSpuddley": {
        //     cards: [
        // "Attack",
        // "Opportunity Attack",
        // "Attack: Unarmed Strike",
        // "Initiative Swap",
        // "Luck",

        // "Bonus Unarmed Strike",

        // "Flurry of Blows",
        // "Patient Defense",
        // "Step of the Wind",
        // "Uncanny Metabolism",

        // "Deflect Attacks",
        // "Arms of the Astral Self",

        // "Slow Fall",

        // "Stunning Strike",

        // "Empowered Strikes",
        // "Visage of the Astral Self",

        // "Heightened Flurry of Blows",
        // "Heightened Patient Defense",
        // "Heightened Step of the Wind",
        // "Self Restoration",

        // "Body of the Astral Self",

        // "Deflect Energy",

        // "Disciplined Survivor",

        // "Perfect Focus",

        // "Awakened Astral Self",

        // "Mage Slayer",
        // "Tavern Brawler",
        // "Lucky",
        // ],
        // },
    };

    return (
        <div className='main'>
            {
                Object.entries(characters).map(([name, character]) => {
                    console.log(name, character);
                    return (
                        <div>
                            <div className="break-page" />
                            {/* <h2>{name}</h2> */}

                            {/* <div className="characterSheet">
                            <div className="section classBlock">
                                <h3>{character.class.name}</h3>
                                <p>Domain: Life<br/>Spellcasting, Channel Divinity...</p>
                                <FancyHR />
                            </div>
                            <div className="section raceBlock">
                                <h3>{character.race.name}</h3>
                                <p>Darkvision, Dwarven Resilience...</p>
                                <FancyHR />
                            </div>
                            <div className="section backgroundBlock">
                                <h3>{character.background.name}</h3>
                                <p>Military Rank, Weapon Proficiency...</p>
                                <FancyHR />
                            </div>
                        </div> */}

                            <div className='deck' key={name}>
                                {
                                    character['cards'].map(
                                        name => CardFactory(abilities[name], {
                                            backgroundColour: '#ffffff',
                                            keywordColour: '#9b2818',
                                            blendColour: '#c4c4c4',
                                            borderColour: '#f6f6f6',
                                        }),
                                    )
                                }
                            </div>

                        </div>
                    );
                })
            }


        </div>
    );
}

export default App
