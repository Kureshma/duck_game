import React from 'react';

const Bread = ({ item }) => {
    return (
        <div
            style={{
                position: 'absolute',
                left: `${item.x}px`,
                top: `${item.y}px`,
                width: '30px',
                height: '30px',
                transform: 'translateX(-50%)',
                zIndex: 15,
                animation: 'float 2s infinite alternate',
            }}
        >
            {/* Slice of bread shape */}
            <div style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--color-bread)',
                border: '3px solid var(--color-bread-crust)',
                borderRadius: '8px 8px 4px 4px',
                position: 'relative',
                boxShadow: 'inset 0px -4px 0px rgba(0,0,0,0.1)'
            }}>
                {/* Little crumb details */}
                <div style={{ position: 'absolute', top: '6px', left: '8px', width: '3px', height: '3px', backgroundColor: '#DEB887', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', top: '15px', right: '6px', width: '4px', height: '4px', backgroundColor: '#DEB887', borderRadius: '50%' }}></div>
            </div>
        </div>
    );
};

export default Bread;
