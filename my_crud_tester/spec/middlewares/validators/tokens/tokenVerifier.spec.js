const jwt = require("jsonwebtoken");
const { tokenVerifier } = require("../../../../middlewares/validators/tokens/tokenVerifier");

describe("Middleware: tokenVerifier", () => {
  let req, res, next;

  beforeEach(() => {
    req = { headers: {} };
    res = {
      status: jasmine.createSpy("status").and.returnValue({
        send: jasmine.createSpy("send")
      })
    };
    next = jasmine.createSpy("next");
  });

  it("should return 401 if no authorization header", () => {
    tokenVerifier(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Invalid or missing token"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 401 if token is invalid", () => {
    req.headers.authorization = "Bearer invalidtoken";
    spyOn(jwt, "verify").and.throwError("Invalid token");

    tokenVerifier(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Invalid or missing token"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should decode token and call next if valid", () => {
    const fakeDecoded = { id: 123, email: "test@example.com" };
    req.headers.authorization = "Bearer validtoken";
    spyOn(jwt, "verify").and.returnValue(fakeDecoded);

    tokenVerifier(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith("validtoken", process.env.JWT_SECRET);
    expect(req.user).toEqual(fakeDecoded);
    expect(next).toHaveBeenCalled();
  });
});
