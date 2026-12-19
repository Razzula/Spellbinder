// import { CardFactory, abilities } from 'spellbinder';
import React from 'react';
import { CardFactory, abilities } from '../../spellbinder/src/index';
import { AbilityNimble, PhysicalCard } from '../../spellbinder/src/types';

import './App.css';
import './calibration.css';

function App() {

    // const dummy: AbilityNimble = {
    //     system: 'nimble',

    //     type: 'dummy',
    //     name: 'Lorem Ipsum',
    //     school: '',
    //     description: {
    //         flavour: 'Dolor sit amet, consectetur adipiscing elit.',
    //         body: [
    //             'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    //         ],
    //     },
    //     // meta: {
    //     // },
    //     higherLevel: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    //     source: 'Lorem Ipsum',
    // };
    // abilities.Dummy = dummy;

    const characters = {
        "Andreas": {
            cards: [
                // "Attack",
                // "Cast Spell",
                // "Move",
                // "Assess",
                // "Defend",
                // "Interpose",
                // "Opportunity Attack",
                // "Help",

                // "Scurry",

                // "Razor Wind",
                // "Breath of Life",
                // "Rebuke",
                // "True Strike",
                // "Vicious Mockery",
                // "Songweaver\'s Inspiration",
            ],
        },
        "Nim Tealeaf": {
            cards: [
                // "Elusive",
            ],
        },
        "Isla Ironnee": {
            cards: [
                // "Wild One",

                // "Hunter\'s Mark",
            ],
        },
        "Spee Dy": {
            cards: [
                // "Rage",
                // "That\'s All You\'ve Got!?",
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

                // KOBOLD
                // 'Draconic Cry',
                // 'Sorcerous Burst',

                // BACKGROUND
                // 'Lucky',

                // MONK
                // "Bonus Unarmed Strike",

                // "Flurry of Blows",
                // "Patient Defense",
                // "Step of the Wind",
                // "Uncanny Metabolism",
                // "Deflect Attacks",

                // WARRIOR OF SELF-SACRIFICE
                // 'Hand of Aid',
                // 'Bruised for Others',

                // SYMBIOTE
                // Shared Senses
                // 'Meat Shield',
                // 'Mutualistic Aid',
                // 'Symbiotic Economy',

                // L4 ASI
                // 'Tavern Brawler',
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
        "Charlie": {
            cards: [
                // // LEVEL 1
                // # "Deposit Paid", // Quirk

                // // Equipment
                // # "Adventurer’s Garb",
                // # "Sickle",
                // # "Trowel",

                // # "Shadow Blast",
                // # "Summon Shadows",

                // // LEVEL 2
                // # "Pilfered Power",

                // // necro cantrips + 1s
                // # "Entice",
                // # "Withering Touch",
                // # "Shadow Trap",

                // // LEVEL 3
                // # "Master of Nightfrost",
                // # "Draconic Crimson Rite",
                // # "Consecrated Soul",
                // # "Holy Blast",
                // # "Conscription",
            ],
        },
        "Bailey": {
            cards: [
                // LEVEL 1
                // # "Feather Fall", // Academy Dropout Background
                // # "Selfless", // Quirk

                // // Equipment
                // # "Adventurer’s Garb",
                // # "Instrument",
                // # "Dagger",
                // # "Mirror",

                // // wind + radiant cantrips
                // # "Rebuke",
                // # "True Strike",
                // # "Razor Wind",
                // # "Breath of Life",

                // # "Vicious Mockery",
                // # "Songweaver\'s Inspiration",

                // // LEVEL 2
                // # "Jack of All Trades",
                // # "Song of Rest",

                // // wind + radiant 1s
                // # "Blustery Gale",
                // # "Heal",

                // // LEVEL 3
                // # "Inspiring Presence",
                // # "Opportunistic Snark",
            ],
        },
        "Soph": {
            cards: [
                // // LEVEL 1
                // # "Strength of Stone",
                // # "Taste for the Finer Things",

                // // Equipment
                // # "Battleaxe",

                // # "Rage",
                // # "That All You Got!?",

                // // LEVEL 2
                // # "Intensifying Fury",
                // # "One With the Ancients",

                // // LEVEL 3
                // # "Charge",
                // # "Mountainous Tenacity",
                // # "Blood Frenzy",
            ],
        },
        "Timmosa": {
            cards: [
                // // LEVEL 1
                // # "(Secretly) Undead",
                // # "What? I’ve Been Around",
                // # "Lucky Fool",

                // // Equipment
                // # "“Soil” Shovel",
                // # "Rusty Mail",
                // # "Wooden Buckler",
                // # "Manacles",

                // # "Radiant Judgment",
                // # "Lay on Hands",

                // // LEVEL 2
                // # "Zealot",
                // # "Paragon of Virtue",

                // // radiant cantrips + 1s
                // # "Rebuke",
                // # "True Strike",
                // # "Heal",

                // // LEVEL 3
                // # "Aura of Refuge",
                // # "Aura of Zeal",
            ],
        },
        "Ryan": {
            cards: [
                // // LEVEL 1
                // # "Wild One",
                // # "Bunny Legs",

                // // Equipment
                // # "Cheap Hides",
                // # "Staff",
                // # "Strange Plant",

                // # "Beastshift",

                // // lightning + wind cantrips
                // # "Zap",
                // # "Overload",
                // # "Razor Wind",
                // # "Breath of Life",

                // // LEVEL 2
                // # "Fearsome Beast",

                // // lightning + wind 1s
                // # "Arc Lightning",
                // # "Blustery Gale",

                // // LEVEL 3
                // # "Swiftshift",
                // # "Creature of the Fey",
            ],
        },
        "Angus": {
            cards: [
                // // LEVEL 1
                // # "(Former) Con Artist",

                // // Equipment
                // # "Adventurer’s Garb",
                // # "Staff",
                // # "Soap",

                // // fire + ice + lightning cantrips
                // # "Flame Dart",
                // # "Heart\'s Fire",
                // # "Ice Lance",
                // # "Snowblind",
                // # "Zap",
                // # "Overload",

                // // LEVEL 2
                // # "Talented Researcher",

                // // fire + ice + lightning 1s
                // # "Ignite",
                // # "Frost Shield",
                // # "Arc Lightning",

                // // LEVEL 3
                // # "Force of Will",
                // # "Force of Chaos",
            ],
        },
        "Jack": {
            cards: [
                // "Attack",
                // "Cast Spell",
                // "Move",
                // "Assess",
                // "Defend",
                // # "Deflect!",
                // "Interpose",
                // "Opportunity Attack",
                // "Help",

                // ANCESTRIES
                // "Optimistic",
                // "Elusive",
                // "Scurry",

                // CONDITIONS
                // # "Blinded",
                // # "Bloodied",
                // # "Charmed",
                // # "Dazed",
                // # "Dying",
                // # "Frightened",
                // # "Grappled/Restrained",
                // # "Hampered",
                // # "Incapacitated",
                // # "Invisible",
                // # "Petrified",
                // # "Poisoned",
                // # "Prone",
                // # "Riding",
                // # "Slowed",
                // # "Taunted",
                // # "Wounded",

                // ITEMS
                // # "Forgotten Melody",
                // # "Dead Ringer",
                // # "Hearth-Crown",
                // # "Last Light",
                // # "Seeker's Folly",
                // # "The First Rain",

                // MONSTERS
                // # "Skeleton",
                // # "Zombie",

                // Goblins & Giants
                // # "Goblin Minion",
                // # "Goblin",
                // # "Goblin Ratrider",
                // # "Goblin Taskmaster",
                // # "Troll",

                // Forest Denizens
                // # "Seedling",
                // # "Acidpod",
                // # "Tangler",
                // # "Treant",

                // Act 1 boss (other in Act 2/3)
                // # "Grimbeak",
                // # "Hill Giant",

                // More irradiated
                // # "Ghoul",
                // # "Specter",

                // Humans
                // # "Bandit Minion",
                // # "Bandit",
                // # "Bandit Bruiser",
                // # "Bandit Captain",
                // # "Bandit Mage",
            ],
        },
    };

    const cards = Object.values(characters)
        .flatMap(character => character.cards)
        .map(cardName => abilities[cardName] as AbilityNimble);

    const physicalCards: PhysicalCard[] = [];
    const halves: AbilityNimble[] = [];

    for (const card of cards) {
        if (card.halvable) {
            halves.push(card);

            if (halves.length === 2) {
                physicalCards.push([halves[0], halves[1]]);
                halves.length = 0;
            }
        }
        else {
            physicalCards.push(card);
        }
    }

    // An unmatched half becomes a normal full-size card.
    if (halves.length === 1) {
        physicalCards.push(halves[0]);
    }

    const pages = Array.from(
        { length: Math.ceil(physicalCards.length / 9) },
        (_, pageIndex) => ({
            pageIndex,
            cards: physicalCards.slice(pageIndex * 9, (pageIndex + 1) * 9),
        })
    );
    console.log(pages);

    // const decks = Array.from({ length: 1 }, (_, i) => [
    //     `Dummy ${i + 1}`,
    //     { cards: Array(10).fill('Dummy') },
    // ] as const);

    return (
        <div className="main">
            {pages.map(({ pageIndex, cards }) => (
                <div className="print-page" key={pageIndex}>
                    <div className="deck">
                        {cards.map(card =>
                            CardFactory(
                                Array.isArray(card) ? card : [card],
                                {
                                    backgroundColour: '#ffffff',
                                    keywordColour: '#9b2818',
                                    blendColour: '#c4c4c4',
                                    borderColour: '#f6f6f6',
                                }
                            )
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default App
