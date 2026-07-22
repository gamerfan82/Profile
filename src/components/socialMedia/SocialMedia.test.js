import React from "react";
import {shallow} from "enzyme";

// Mock the portfolio config so the test does not depend on user content
// and can toggle individual links.
jest.mock("../../portfolio", () => ({
  socialMediaLinks: {
    display: true,
    github: "https://github.com/test",
    linkedin: "https://linkedin.com/in/test",
    gmail: "test@example.com",
    gitlab: "https://gitlab.com/test",
    facebook: "https://facebook.com/test",
    instagram: "https://instagram.com/test",
    twitter: "https://twitter.com/test",
    medium: "https://medium.com/@test",
    stackoverflow: "https://stackoverflow.com/users/test",
    kaggle: "https://kaggle.com/test"
  }
}));

// eslint-disable-next-line import/first
import SocialMedia from "./SocialMedia";
// eslint-disable-next-line import/first
import {socialMediaLinks} from "../../portfolio";

const ALL_LINKS = {...socialMediaLinks};

describe("SocialMedia", () => {
  afterEach(() => {
    // Restore the full config between tests.
    Object.assign(socialMediaLinks, ALL_LINKS);
    socialMediaLinks.display = true;
  });

  it("returns null when display is false", () => {
    socialMediaLinks.display = false;
    const wrapper = shallow(<SocialMedia />);
    expect(wrapper.isEmptyRender()).toBe(true);
  });

  it("renders one icon-button per configured link", () => {
    const wrapper = shallow(<SocialMedia />);
    expect(wrapper.find(".social-media-div").exists()).toBe(true);
    // github, linkedin, gmail, gitlab, facebook, instagram, twitter,
    // medium, stackoverflow, kaggle => 10 links.
    expect(wrapper.find("a.icon-button")).toHaveLength(10);
  });

  it("renders the container but no links when every link is empty", () => {
    Object.keys(socialMediaLinks).forEach(key => {
      if (key !== "display") {
        socialMediaLinks[key] = "";
      }
    });
    const wrapper = shallow(<SocialMedia />);
    expect(wrapper.find(".social-media-div").exists()).toBe(true);
    expect(wrapper.find("a.icon-button")).toHaveLength(0);
  });

  it("omits only the links that are not set", () => {
    socialMediaLinks.gitlab = "";
    socialMediaLinks.facebook = "";
    const wrapper = shallow(<SocialMedia />);
    expect(wrapper.find("a.gitlab").exists()).toBe(false);
    expect(wrapper.find("a.facebook").exists()).toBe(false);
    expect(wrapper.find("a.github").exists()).toBe(true);
    expect(wrapper.find("a.linkedin").exists()).toBe(true);
  });

  it("builds a mailto href for the gmail link", () => {
    const wrapper = shallow(<SocialMedia />);
    expect(wrapper.find("a.google").prop("href")).toBe(
      "mailto:test@example.com"
    );
  });
});
