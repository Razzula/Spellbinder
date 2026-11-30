import { CardFactory } from '../src/components/Card/Card';

import { abilities } from '../src/data/loader';

import '../src/core.css';
import './app.css';

function App() {

    return (
        <div className='main'>

            {
                Object.keys(abilities).map((key) => {
                    const ability = abilities[key];
                    if (ability.system !== 'nimble') { return; } // filter Nimble only
                    return (
                        <div key={key}>
                            {CardFactory(ability,)}
                        </div>
                    );
                })
            }

        </div>
    );

}

export default App
