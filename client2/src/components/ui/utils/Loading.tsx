import styled from 'styled-components';

const Loader = () => {
    return (
        <StyledWrapper>
            <div className="loader" />
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .loader {
    width: 4rem;
    height: 4rem;
    border-radius: 50%;
    box-sizing: border-box;
    border-top: 8px solid #000;
    border-left: 8px solid #000;
    border-right: 8px solid transparent;
    animation: loader .7s infinite linear;
    color: #000000;
  }

  @keyframes loader {
    to {
      transform: rotate(360deg);
    }
  }`;

export default Loader;
