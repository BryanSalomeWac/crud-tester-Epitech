const { emailAlreadyUsed } = require("../../../../middlewares/validators/users/emailAlreadyUsed");
const db = require("../../../../db/db");

describe("Middleware: emailAlreadyUsed", () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: { email: "test@example.com" } };
    res = {
      status: jasmine.createSpy("status").and.returnValue({
        send: jasmine.createSpy("send")
      })
    };
    next = jasmine.createSpy("next");
  });

  it("should return 400 if email already used", async () => {
    spyOn(db, "findOne").and.resolveTo({ success: true, data: { id: 1 } });

    await emailAlreadyUsed(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.status().send).toHaveBeenCalledWith({
      success: false,
      message: "Email already used"
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should call next if email not used", async () => {
    spyOn(db, "findOne").and.resolveTo({ success: false, data: null });

    await emailAlreadyUsed(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });
});
