import React from "react";
import {shallow} from "enzyme";
import Button from "./Button";

describe("Button", () => {
  it("renders the provided text inside the link", () => {
    const wrapper = shallow(<Button text="Contact Me" href="#contact" />);
    const link = wrapper.find("a.main-button");
    expect(link.text()).toBe("Contact Me");
    expect(link.prop("href")).toBe("#contact");
  });

  it("applies the wrapper className", () => {
    const wrapper = shallow(<Button text="Resume" className="download-link" />);
    expect(wrapper.find("div").hasClass("download-link")).toBe(true);
  });

  it("opens in a new tab when newTab is true", () => {
    const wrapper = shallow(<Button text="Open" href="#" newTab={true} />);
    expect(wrapper.find("a.main-button").prop("target")).toBe("_blank");
  });

  it("does not set a real target when newTab is falsy", () => {
    const wrapper = shallow(<Button text="Open" href="#" />);
    // `newTab && "_blank"` evaluates to undefined when newTab is undefined.
    expect(wrapper.find("a.main-button").prop("target")).toBeUndefined();
  });
});
