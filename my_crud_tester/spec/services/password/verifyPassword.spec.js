const bcrypt = require("bcrypt");
const { verifyPassword } = require("../../../services/password/verifyPassword");

describe("Service: verifyPassword", () => {
  it("should return success true when password matches hash", () => {
    spyOn(bcrypt, "compareSync").and.returnValue(true);

    const result = verifyPassword("mypassword", "hashed_value");

    expect(bcrypt.compareSync).toHaveBeenCalledWith("mypassword", "hashed_value");
    expect(result).toEqual({ success: true });
  });

  it("should return success false when password does not match hash", () => {
    spyOn(bcrypt, "compareSync").and.returnValue(false);

    const result = verifyPassword("wrongpass", "hashed_value");

    expect(bcrypt.compareSync).toHaveBeenCalledWith("wrongpass", "hashed_value");
    expect(result).toEqual({ success: false });
  });

  it("should handle unexpected errors gracefully", () => {
    spyOn(bcrypt, "compareSync").and.throwError("bcrypt failed");

    expect(() => verifyPassword("test", "hash")).toThrowError("bcrypt failed");
  });
});
