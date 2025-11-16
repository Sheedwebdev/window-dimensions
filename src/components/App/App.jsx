import React from 'react';
import styled from 'styled-components';
import WindowDimensions from '../WindowDimensions';

  function App() {
    return (
      <Wrapper>
        <WindowDimensions />
      </Wrapper>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
  `;

export default App;