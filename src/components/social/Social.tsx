import * as React from 'react';
import {
  MailOutlined,
  LinkedinOutlined,
  DribbbleOutlined,
  GithubOutlined,
} from '@ant-design/icons';
import { SocialList } from './Social.style';

export interface ISocialProps {}

export default class Social extends React.Component<ISocialProps, any> {
  public render() {
    return (
      <SocialList>
        <ul className="home-social">
          <li>
            <a href="mailto:hello@madlab.design" title="email me">
              <i aria-hidden="true">
                <MailOutlined />
              </i>
              <span>Contact</span>
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/blaine-lingard-55247436/"
              target="_blank"
              rel="noopener noreferrer"
              title="linkedin"
            >
              <i aria-hidden="true">
                <LinkedinOutlined />
              </i>
              <span>Linkedin</span>
            </a>
          </li>
          <li>
            <a
              href="https://dribbble.com/MadLabDesign"
              title="Dribbble"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i aria-hidden="true">
                <DribbbleOutlined />
              </i>
              <span>Dribbble</span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/MadLabDesign/"
              title="Github"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i aria-hidden="true">
                <GithubOutlined />
              </i>
              <span>Github</span>
            </a>
          </li>
        </ul>
        <div className="home-content__line" />
      </SocialList>
    );
  }
}
