import React from 'react';

interface FancyHRProps {
    className?: string;
}

const FancyHR: React.FC<FancyHRProps> = ({ className }) => (
    <div className={`fancyHR ${className ?? ''}`} aria-hidden='true'>
        <span className='fancyHRLine' />
        <span className='fancyHRAccent' />
        <span className='fancyHRLine' />
    </div>
);

export default FancyHR;
