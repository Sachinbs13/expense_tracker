import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useWindowSize } from '../../utils/useWindowSize';

function Orb() {
    const { width, height } = useWindowSize(); // Custom hook to get window size

    console.log(width, height); // Logging window width and height

    // Keyframes for the animation
    const moveOrb = keyframes`
        0% {
            transform: translate(0, 0);
        }
        50% {
            transform: translate(${width}px, ${height / 2}px);
        }
        100% {
            transform: translate(0, 0);
        }
    `;

    // Styled component for the orb
    const OrbStyled = styled.div`
        width: 70vh; /* Set width relative to viewport height */
        height: 70vh; /* Set height relative to viewport height */
        position: absolute; /* Position absolutely */
        border-radius: 50%; /* Make it circular */
        margin-left: -37vh; /* Center horizontally */
        margin-top: -37vh; /* Center vertically */
        background: linear-gradient(180deg, #004d00 0%, #009900 100%); /* Gradient background */
        filter: blur(400px); /* Apply blur effect */
        animation: ${moveOrb} 15s alternate linear infinite; /* Apply animation */
    `;

    return <OrbStyled />; // Render the styled orb
}

export default Orb;
