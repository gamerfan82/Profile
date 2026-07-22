import {formatFileSizeDisplay} from "./utils";

describe("formatFileSizeDisplay", () => {
  it("shows values below 1024 in KB", () => {
    expect(formatFileSizeDisplay(0)).toBe("0 KB");
    expect(formatFileSizeDisplay(1)).toBe("1 KB");
    expect(formatFileSizeDisplay(512)).toBe("512 KB");
    expect(formatFileSizeDisplay(1023)).toBe("1023 KB");
  });

  it("shows values of 1024 and above in MB", () => {
    expect(formatFileSizeDisplay(1024)).toBe("1 MB");
    expect(formatFileSizeDisplay(2048)).toBe("2 MB");
  });

  it("rounds MB values to a single decimal place", () => {
    // 1536 / 1024 = 1.5
    expect(formatFileSizeDisplay(1536)).toBe("1.5 MB");
    // 1587 / 1024 = 1.5498... -> 1.5
    expect(formatFileSizeDisplay(1587)).toBe("1.5 MB");
    // 1600 / 1024 = 1.5625 -> 1.6
    expect(formatFileSizeDisplay(1600)).toBe("1.6 MB");
  });

  it("drops a trailing zero decimal for whole MB values", () => {
    // parseFloat("2.0") === 2, so no ".0" suffix
    expect(formatFileSizeDisplay(2048)).toBe("2 MB");
  });
});
