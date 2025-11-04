const { formatUpdateBody } = require("../../../../middlewares/formaters/users/updateBody");

describe("Middleware: formatUpdateBody", () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {} };
    res = {};
    next = jasmine.createSpy("next");
  });

  it("should lowercase and remove spaces/tabs from email if it is a string", () => {
    req.body = { email: "  TEST \t@Email.COM  ", username: "John", password: "1234" };

    formatUpdateBody(req, res, next);

    expect(req.body.email).toBe("test@email.com");
    expect(req.body.username).toBe("John");
    expect(req.body.password).toBe("1234");
    expect(next).toHaveBeenCalled();
  });

  it("should trim and clean username if it is a string", () => {
    req.body = { email: "user@test.com", username: "\t Alice \v ", password: "abc" };

    formatUpdateBody(req, res, next);

    expect(req.body.username).toBe("Alice");
    expect(next).toHaveBeenCalled();
  });

  it("should leave email and username unchanged if not strings", () => {
    req.body = { email: 123, username: 456, password: "secret" };

    formatUpdateBody(req, res, next);

    expect(req.body.email).toBe(123);
    expect(req.body.username).toBe(456);
    expect(req.body.password).toBe("secret");
    expect(next).toHaveBeenCalled();
  });

  it("should not crash if fields are missing", () => {
    req.body = {};

    expect(() => formatUpdateBody(req, res, next)).not.toThrow();
    expect(req.body.email).toBeUndefined();
    expect(req.body.username).toBeUndefined();
    expect(req.body.password).toBeUndefined();
    expect(next).toHaveBeenCalled();
  });
});
