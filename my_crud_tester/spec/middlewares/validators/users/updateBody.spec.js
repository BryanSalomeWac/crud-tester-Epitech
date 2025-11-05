const { validateUpdateBody } = require("../../../../middlewares/validators/users/updateBody");

describe("Middleware: validateUpdateBody", () => {
  let req, res, next;

  beforeEach(() => {
    req = { 
      body: {}, 
      user: { email: "current@example.com" }
    };
    res = {
      status: jasmine.createSpy("status").and.returnValue({
        send: jasmine.createSpy("send")
      })
    };
    next = jasmine.createSpy("next");
  });

  it("should return 400 if username is invalid", () => {
    req.body = { username: "" };

    validateUpdateBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Username should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if password is invalid", () => {
    req.body = { password: "" };

    validateUpdateBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Password should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 if email format is invalid", () => {
    req.body = { email: "invalid-email" };

    validateUpdateBody(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Email should have a valid format"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should delete email if same as current user", () => {
    req.body = { email: "current@example.com" };

    validateUpdateBody(req, res, next);

    expect(req.body.email).toBeUndefined();
    expect(next).toHaveBeenCalled();
  });

  it("should call next if valid fields", () => {
    req.body = { email: "new@example.com", username: "John", password: "1234" };

    validateUpdateBody(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it("should allow partial update (no fields)", () => {
    req.body = {};

    validateUpdateBody(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });
});
