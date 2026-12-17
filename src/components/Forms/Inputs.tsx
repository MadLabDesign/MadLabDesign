import styled from 'styled-components';
import { Input } from 'antd';
import { colors } from 'theme';
export const InputField = styled(Input)`
  color: ${colors.white};
  border-radius: 0px;
  font-weight: 500;
  font-size: 18px;
  border-radius: 0px;
  line-height: 22px;
  background-color: transparent;
  border: none;
  border-bottom: 1px solid ${colors.secondary};
  transition: all 0.3s;
  padding: 13px;
  margin-top: 15px;
  width: 100%;
  min-width: 0;
  display: flex;
  box-sizing: border-box;
  outline: 0;
  &:focus-visible {
    outline: 2px solid ${colors.primaryText};
    outline-offset: 2px;
  }
  textarea {
    height: 150px;
    line-height: 150%;
    resize: vertical;
  }
`;
export const InputTextField = styled.textarea`
  color: ${colors.white};
  font-weight: 500;
  font-size: 18px;
  border-radius: 4px;
  background-color: transparent;
  border: 1px solid ${colors.secondary};
  transition: all 0.3s;
  padding: 13px;
  margin: 15px 0;
  width: 100%;
  display: flex;
  align-items: flex-start;
  box-sizing: border-box;
  outline: 0;
  &:focus-visible {
    outline: 2px solid ${colors.primaryText};
    outline-offset: 2px;
  }
  height: 150px;
  line-height: 150%;
  resize: vertical;
`;
