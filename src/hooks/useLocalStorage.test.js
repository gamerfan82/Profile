import React from "react";
import {create, act} from "react-test-renderer";
import {useLocalStorage} from "./useLocalStorage";

// Exposes the hook's return value so tests can read and mutate it.
function HookProbe({hookKey, initialValue, onRender}) {
  const [value, setValue] = useLocalStorage(hookKey, initialValue);
  onRender({value, setValue});
  return null;
}

function renderHook(hookKey, initialValue) {
  const result = {current: {}};
  act(() => {
    create(
      <HookProbe
        hookKey={hookKey}
        initialValue={initialValue}
        onRender={api => {
          result.current = api;
        }}
      />
    );
  });
  return result;
}

describe("useLocalStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    jest.restoreAllMocks();
  });

  it("returns the initial value when nothing is stored", () => {
    const result = renderHook("count", 5);
    expect(result.current.value).toBe(5);
  });

  it("reads and parses an existing stored value", () => {
    window.localStorage.setItem("theme", JSON.stringify("dark"));
    const result = renderHook("theme", "light");
    expect(result.current.value).toBe("dark");
  });

  it("persists a new value to localStorage", () => {
    const result = renderHook("count", 0);
    act(() => {
      result.current.setValue(42);
    });
    expect(result.current.value).toBe(42);
    expect(window.localStorage.getItem("count")).toBe(JSON.stringify(42));
  });

  it("supports functional updates like useState", () => {
    const result = renderHook("count", 1);
    act(() => {
      result.current.setValue(prev => prev + 9);
    });
    expect(result.current.value).toBe(10);
    expect(window.localStorage.getItem("count")).toBe(JSON.stringify(10));
  });

  it("falls back to the initial value when stored JSON is invalid", () => {
    window.localStorage.setItem("broken", "{not valid json");
    jest.spyOn(console, "log").mockImplementation(() => {});
    const result = renderHook("broken", "fallback");
    expect(result.current.value).toBe("fallback");
    expect(console.log).toHaveBeenCalled();
  });

  it("swallows errors thrown while writing to localStorage", () => {
    const result = renderHook("count", 0);
    jest.spyOn(console, "log").mockImplementation(() => {});
    jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota exceeded");
    });
    act(() => {
      result.current.setValue(7);
    });
    // State still updates even though persistence failed.
    expect(result.current.value).toBe(7);
    expect(console.log).toHaveBeenCalled();
  });
});
