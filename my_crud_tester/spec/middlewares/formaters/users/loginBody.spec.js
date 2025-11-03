const { formatLoginBody } = require("../../../../middlewares/formaters/users/loginBody");

describe("Middleware: formatLoginBody", () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {} };
    res = {};
    next = jasmine.createSpy("next");
  });

  it("should lowercase and trim email when it is a string", () => {
    req.body = { email: "  TEST@Email.COM  ", password: "pass123" };

    formatLoginBody(req, res, next);

    expect(req.body.email).toBe("test@email.com");
    expect(req.body.password).toBe("pass123");
    expect(next).toHaveBeenCalled();
  });

  it("should leave email unchanged if it is not a string", () => {
    req.body = { email: 12345, password: "abc" };

    formatLoginBody(req, res, next);

    expect(req.body.email).toBe(12345);
    expect(req.body.password).toBe("abc");
    expect(next).toHaveBeenCalled();
  });

  it("should not crash if email is missing", () => {
    req.body = { password: "secret" };

    expect(() => formatLoginBody(req, res, next)).not.toThrow();
    expect(req.body.email).toBeUndefined();
    expect(next).toHaveBeenCalled();
  });

  it("should preserve password as is", () => {
    req.body = { email: "user@test.com", password: "MyPassword!" };

    formatLoginBody(req, res, next);

    expect(req.body.password).toBe("MyPassword!");
    expect(next).toHaveBeenCalled();
  });
});
