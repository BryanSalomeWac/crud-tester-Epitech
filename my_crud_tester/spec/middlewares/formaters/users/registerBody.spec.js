const { formatRegisterBody } = require("../../../../middlewares/formaters/users/registerBody");

describe("Middleware: formatRegisterBody", () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {} };
    res = {};
    next = jasmine.createSpy("next");
  });

  it("should lowercase and trim email if it is a string", () => {
    req.body = { email: "  TEST@Email.COM  ", username: "John", password: "1234" };

    formatRegisterBody(req, res, next);

    expect(req.body.email).toBe("test@email.com");
    expect(req.body.username).toBe("John");
    expect(req.body.password).toBe("1234");
    expect(next).toHaveBeenCalled();
  });

  it("should trim username if it is a string", () => {
    req.body = { email: "user@test.com", username: "  Alice  ", password: "pass" };

    formatRegisterBody(req, res, next);

    expect(req.body.username).toBe("Alice");
    expect(next).toHaveBeenCalled();
  });

  it("should leave email and username unchanged if not strings", () => {
    req.body = { email: 12345, username: 6789, password: "secret" };

    formatRegisterBody(req, res, next);

    expect(req.body.email).toBe(12345);
    expect(req.body.username).toBe(6789);
    expect(req.body.password).toBe("secret");
    expect(next).toHaveBeenCalled();
  });

  it("should not crash if fields are missing", () => {
    req.body = {};

    expect(() => formatRegisterBody(req, res, next)).not.toThrow();
    expect(req.body.email).toBeUndefined();
    expect(req.body.username).toBeUndefined();
    expect(req.body.password).toBeUndefined();
    expect(next).toHaveBeenCalled();
  });

  it("should preserve password as is", () => {
    req.body = { email: "john@site.com", username: "johnny", password: "abc123" };

    formatRegisterBody(req, res, next);

    expect(req.body.password).toBe("abc123");
    expect(next).toHaveBeenCalled();
  });
});
