import React from 'react';

// A cute duck created with pure CSS!
const Duck = ({ positionX }) => {
    return (
        <div
            style={{
                position: 'absolute',
                bottom: '80px', // Just above the ground
                left: `${positionX}px`,
                width: '60px',
                height: '60px',
                transform: 'translateX(-50%)', // Center the duck on the X coordinate
                zIndex: 20,
                pointerEvents: 'none', // Don't block interactions
                animation: 'waddle 0.5s infinite alternate ease-in-out'
            }}
        >
            {/* Duck Body */}
            <div style={{
                position: 'absolute',
                bottom: '0',
                width: '60px',
                height: '40px',
                backgroundColor: 'var(--color-duck-yellow)',
                borderRadius: '30px 30px 10px 10px',
                boxShadow: 'inset -5px -5px 0 rgba(0,0,0,0.1)'
            }}></div>

            {/* Duck Head */}
            <div style={{
                position: 'absolute',
                bottom: '30px',
                right: '-10px',
                width: '35px',
                height: '35px',
                backgroundColor: 'var(--color-duck-yellow)',
                borderRadius: '50%',
                boxShadow: 'inset -3px -3px 0 rgba(0,0,0,0.1)'
            }}>
                {/* Eye */}
                <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#333',
                    borderRadius: '50%'
                }}></div>
                {/* Beak */}
                <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '-12px',
                    width: '18px',
                    height: '10px',
                    backgroundColor: 'var(--color-duck-orange)',
                    borderRadius: '5px 10px 10px 5px'
                }}></div>
            </div>

            {/* Wing */}
            <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                width: '25px',
                height: '15px',
                backgroundColor: '#FFE64D', // Lighter yellow
                borderRadius: '15px',
                transform: 'rotate(-10deg)'
            }}></div>
        </div>
    );
};

export default Duck;
