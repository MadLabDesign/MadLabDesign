import React, { useLayoutEffect, useState, forwardRef, Ref } from 'react';
import styled from 'styled-components';

import { colors, media } from 'theme';
interface Props {
  items: Array<string>;
  selectedIndex?: number;
  onClickItem?: Function;
  className?: string;
}

interface TabProps {
  selected?: boolean;
  width: number;
}

interface MovingTabProps {
  left: number;
  width: number;
}

const PillButtonGroup = forwardRef((props: Props, ref: Ref<any>) => {
  const { items, selectedIndex, onClickItem, className } = props;
  const [left, setLeft] = useState(0);
  const [width, setWidth] = useState(100);
  //Create fake refs
  const refs = items.map(() => {
    return { current: null };
  });
  useLayoutEffect(() => {
    //Move MovingTab to selected index
    const ref = refs[selectedIndex];
    if (ref && ref.current) setLeft(ref.current.offsetLeft);
  }, [selectedIndex, width, refs]);
  useLayoutEffect(() => {
    //Expand to fit max width (Does not shrink if expanded)
    const hasAllRefs = refs.every(({ current }) => current);
    if (hasAllRefs) {
      const max = Math.max(
        ...refs.map(({ current }: any) => current.offsetWidth),
      );
      if (width !== max) setWidth(max);
    }
  }, [refs, width]);
  //Only show the MovingTab if it is a valid index
  const isValidIndex =
    (selectedIndex !== null || selectedIndex !== undefined) &&
    selectedIndex >= 0 &&
    selectedIndex < items.length;
  return (
    <Container className={className} ref={ref}>
      {items.map((item, index) => {
        const selected = selectedIndex === index;
        return (
          <Tab
            key={index}
            selected={selected}
            ref={refs[index]}
            onClick={() => onClickItem && onClickItem(index, item)}
            width={width}
          >
            {item}
          </Tab>
        );
      })}
      {isValidIndex && <MovingTab left={left} width={width} />}
    </Container>
  );
});

export default PillButtonGroup;

const Container = styled.nav`
  width: fit-content;
  min-width: 160px;
  height: 36px;
  /* border-radius: 20px; */
  /* box-shadow: 0 1px 5px 0 ${colors.pillShadow}; */
  /* border: solid 1px ${colors.pillBorder}; */
  /* background-color: ${colors.white}; */
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 2px;
  position: relative;
  ${media.mobile} {
    width: 100%;
    min-width: 0;
    height: auto;
    align-items: stretch;
    gap: 4px;
  }
`;

const MovingTab = styled.div<MovingTabProps>`
	height: 32px;
	width: ${({ width }) => width}px;
	min-width: 80px;
	// background-color: ${colors.primarySolid};
    // border-radius: 20px;
    border-bottom: 1px solid ${colors.primary};
	position: absolute;
	left: ${({ left }) => left}px;
	top: 1px;
	transition: left 500ms ease;
	z-index: 0;
  ${media.mobile} {
    display: none; /* the selected tab draws its own underline on phones */
  }
`;

const Tab = styled.div<TabProps>`
  font-size: 15px;
  height: 32px;
  width: ${({ width }) => width}px;
  min-width: fit-content;
  padding-left: 20px;
  padding-right: 20px;
  text-transform: uppercase;
  line-height: 32px;
  // border-radius: 20px;
  cursor: pointer;
  transition: color 800ms ease-in-out, font-weight 800ms ease-in-out;
  text-align: center;
  white-space: nowrap;
  color: ${colors.grayLight};
  ${media.mobile} {
    width: auto;
    flex: 1 1 0;
    min-width: 0;
    height: auto;
    min-height: 44px; /* comfortable tap target */
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 4px;
    font-size: 12px;
    line-height: 1.25;
    letter-spacing: 0.04rem;
    white-space: normal; /* long labels wrap onto two lines instead of overlapping */
    overflow-wrap: anywhere;
    border-bottom: 1px solid
      ${({ selected }) => (selected ? colors.primary : 'transparent')};
  }
  ${({ selected }) =>
    selected
      ? `
        color: ${colors.primaryText};
        font-weight: 600;
    `
      : `
        &:hover {
            color: ${colors.white};
            border-bottom: 1px solid ${colors.slate};

        }
    `}
  z-index: 1;
`;
