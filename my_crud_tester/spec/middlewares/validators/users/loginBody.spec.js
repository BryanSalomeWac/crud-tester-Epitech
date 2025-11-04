const { validateLoginBody } = require("../../../../middlewares/validators/users/loginBody");

describe("Middleware: validateLoginBody", () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {} };
    res = {
      status: jasmine.createSpy("status").and.returnValue({
        send: jasmine.createSpy("send")
      })
    };
    next = jasmine.createSpy("next");
  });

  it("should return 400 if email or password is missing", () => {
    req.body = { email: null, password: "abc" };

    validateLoginBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Missing field(s)"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if password is invalid", () => {
    req.body = { email: "user@test.com", password: "" };

    validateLoginBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Password should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if email format is invalid", () => {
    req.body = { email: "invalid-email", password: "secret" };

    validateLoginBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Email should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should call next if email and password are valid", () => {
    req.body = { email: "valid@example.com", password: "secret123" };

    validateLoginBody(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });
});
