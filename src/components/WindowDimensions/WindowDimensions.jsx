import React, { useEffect, useState }  from 'react';
import styled from 'styled-components';

  function WindowDimensions() {
    const {size} = useWinDimensions();

    return (
      <Container>
        <h1>Window Dimensions</h1>
        <Dimensions>
          Width: {size.width}px<br />
          Height: {size.height}px
        </Dimensions>
      </Container>
    );
  }

  function useWinDimensions() {
    const [size, setSize] = useState({
      width: window.innerWidth,
      height: window.innerHeight,
    })

    useEffect(() => {
      function handleResize() {
        setSize({
          width: window.innerWidth,
          height: window.innerHeight,
        })
      }

      console.log(`Width: ${window.innerWidth}px, Height: ${window.innerHeight}px`);
      
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
      }

    }, []);

    return {size}
  }

  const Dimensions = styled.p`
    font-size: 1.25rem;
    font-weight: 700;
  `;

  const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
  `;

export default WindowDimensions;