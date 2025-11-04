const { validateRegisterBody } = require("../../../../middlewares/validators/users/registerBody");

describe("Middleware: validateRegisterBody", () => {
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

  it("should return 400 if a required field is missing", () => {
    req.body = { email: "user@test.com", password: "1234" };

    validateRegisterBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Missing field(s)"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if username is invalid", () => {
    req.body = { email: "user@test.com", username: "", password: "1234" };

    validateRegisterBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Username should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if password is invalid", () => {
    req.body = { email: "user@test.com", username: "john", password: "" };

    validateRegisterBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Password should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if email is invalid", () => {
    req.body = { email: "invalid-email", username: "john", password: "1234" };

    validateRegisterBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Email should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should call next if all fields are valid", () => {
    req.body = { email: "john@test.com", username: "john", password: "1234" };

    validateRegisterBody(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });
});
