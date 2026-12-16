import React, { FunctionComponent, useState, useRef } from 'react';
import styled from 'styled-components';
import { colors, media } from 'theme';
import { useOnResize } from 'lib/hooks';
import pillButtonGroup from 'components/buttons/PillButtonGroup';
import CareerForm from './forms/CareerForm';
import WorkForm from './forms/WorkForm';
import DefaultForm from './forms/DefaultForm';
import { contact } from 'content/copy';
export const TAB = {
  // Same order as the tab labels in content/copy.ts (contact.options)
  CAREER: 0, // Hiring for a role
  WORK: 1, // Freelance project
  DEFAULT: 2,
};
interface Props {
  onChangeTab?: Function;
  onDrag?: Function;
  hideTab?: boolean;
  editorColor?: string;
  onResizeLogo?: Function;
  exposeEditorBackground?: Function;
  className?: string;
}

interface PillButtonGroupProps {
  offset?: number;
  visible?: boolean;
}
const tabItems = contact.options;
const ContactOptions: FunctionComponent<Props> = ({ onChangeTab }) => {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragActive] = useState(false);
  const pillButtonGroupRef = useRef(null);
  useOnResize(pillButtonGroupRef, (pillButtonGroup: { offsetWidth: number }) =>
    setOffset(pillButtonGroup.offsetWidth / 2),
  );

  return (
    <Container>
      <HeaderContainer>
        <PillButtonGroup
          items={tabItems}
          selectedIndex={selectedTabIndex}
          ref={pillButtonGroupRef}
          onClickItem={(index: any) => {
            setSelectedTabIndex(index);
            onChangeTab && onChangeTab(index);
          }}
          offset={offset}
          visible={!isDragActive}
        />
      </HeaderContainer>
      <Wrapper>
        {selectedTabIndex === TAB.CAREER && <CareerForm />}
        {selectedTabIndex === TAB.WORK && <WorkForm />}
        {selectedTabIndex === TAB.DEFAULT && <DefaultForm />}
      </Wrapper>
    </Container>
  );
};
export default ContactOptions;

const Container = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  margin-top: 3rem;
  justify-content: center;
  ${media.mobile} {
    flex-direction: column;
    margin-top: 1rem;
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 65px;
  width: 100%;
  position: absolute;
  z-index: 15;
  ${media.mobile} {
    position: relative;
    min-height: 40px;
    margin-bottom: 1.5rem;
  }
`;
const Wrapper = styled.section`
  display: flex;
  height: 100%;
  z-index: 10;
  width: 100%;
  align-items: center;
  justify-content: center;
  ${media.mobile} {
    align-items: flex-start;
    overflow-y: visible;
  }

  overflow-x: hidden;
  overflow-y: scroll;
  -ms-overflow-style: none !important;
  color: ${colors.white};
  ::-webkit-scrollbar {
    display: none !important;
  }
`;
const PillButtonGroup = styled(pillButtonGroup)<PillButtonGroupProps>`
  position: absolute;
  top: 15px;

  opacity: ${({ visible }) => (visible ? 1 : 0)};
  ${media.mobile} {
    position: relative;
    top: 0;
  }
`;
