import * as React from 'react';
import styled from 'styled-components';
import { slideInLeft, slideOutLeft } from '../../components/slider/Slider';

export interface ILoadingProps {
  children?: JSX.Element | string;
  bgColor?: string;
  spinnerColor?: string;
  textColor?: string;
  loading?: any;
  logoSrc?: string;
  text?: string;
}

// `loading` is a valid HTML attribute, so styled-components forwards it to the DOM.
// Use a non-DOM prop name for styling.
interface IStyleProps {
  isLoading?: boolean;
}

const ScreenWrapper = styled.div<IStyleProps>`
  position: absolute;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  text-align: center;

  opacity: ${props => (props.isLoading ? 1 : 0)};
  visibility: ${props => (props.isLoading ? 'visible' : 'hidden')};
  transition: opacity 0.4s, visibility -0.3s linear 0.5s;
  &.page-enter {
    animation: ${slideInLeft} 0.2s forwards;
  }
  &.page-exit {
    animation: ${slideOutLeft} 0.2s forwards;
  }
`;

const LoadingComponents = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const LoadableData = styled.div<IStyleProps>`
  display: ${props => (props.isLoading ? 'none' : 'block')};
`;

export default class Loader extends React.Component<ILoadingProps, any> {
  public render() {
    const { loading, children } = this.props;
    return (
      <>
        <ScreenWrapper isLoading={!!loading}>
          <LoadingComponents>
            <div id="preloader">
              <div id="loader">
                <div className="line-scale-pulse-out">
                  <div />
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </div>
          </LoadingComponents>
        </ScreenWrapper>

        <LoadableData isLoading={!!loading}>{children}</LoadableData>
      </>
    );
  }
}
