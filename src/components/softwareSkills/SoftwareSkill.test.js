import React from "react";
import {shallow} from "enzyme";
import SoftwareSkill from "./SoftwareSkill";
import {skillsSection} from "../../portfolio";

describe("SoftwareSkill", () => {
  it("renders one list item per configured software skill", () => {
    const wrapper = shallow(<SoftwareSkill />);
    expect(wrapper.find("li.software-skill-inline")).toHaveLength(
      skillsSection.softwareSkills.length
    );
  });

  it("renders each skill's icon and name", () => {
    const wrapper = shallow(<SoftwareSkill />);
    const firstSkill = skillsSection.softwareSkills[0];
    const firstItem = wrapper.find("li.software-skill-inline").at(0);
    expect(firstItem.prop("name")).toBe(firstSkill.skillName);
    expect(firstItem.find("i").prop("className")).toBe(
      firstSkill.fontAwesomeClassname
    );
    expect(firstItem.find("p").text()).toBe(firstSkill.skillName);
  });
});
