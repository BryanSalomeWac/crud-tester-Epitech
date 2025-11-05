const bcrypt = require("bcrypt");
const { hashPassword } = require("../../../services/password/hashPassword");

describe("Service: hashPassword", () => {
  it("should return success and a hash when bcrypt works", async () => {
    spyOn(bcrypt, "hash").and.resolveTo("hashed_value");

    const result = await hashPassword("mypassword");

    expect(bcrypt.hash).toHaveBeenCalledWith("mypassword", 10);
    expect(result).toEqual({ success: true, hash: "hashed_value" });
  });

  it("should return error if bcrypt returns null or undefined", async () => {
    spyOn(bcrypt, "hash").and.resolveTo(null);

    const result = await hashPassword("mypassword");

    expect(result).toEqual({
      success: false,
      message: "Hashing password error"
    });
  });

  it("should throw error if bcrypt rejects", async () => {
    spyOn(bcrypt, "hash").and.rejectWith(new Error("bcrypt failure"));

    try {
      await hashPassword("mypassword");
      fail("Expected function to throw");
    } catch (error) {
      expect(error.message).toBe("bcrypt failure");
    }
  });
});
