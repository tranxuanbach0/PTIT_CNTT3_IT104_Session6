class Account {
  public id: string;
  public userName: string;
  private password: string;
  public isLogin: boolean;
  public role: string;

  constructor(id: string, userName: string, password: string, role: string) {
    this.id = id;
    this.userName = userName;
    this.password = password;
    this.isLogin = false;
    this.role = role;
  }

  public login(password: string): void {
    if (password === this.password) {
      this.isLogin = true;
      console.log("Đăng nhập thành công");
    } else {
      console.log("Sai mật khẩu");
    }
  }

  public logout(): void {
    if (this.isLogin) {
      this.isLogin = false;
      console.log("Đăng xuất thành công");
    }
  }
}

class userAcc extends Account {
  public status: "active" | "banned";

  constructor(
    id: string,
    userName: string,
    password: string,
    role: string,
    status: "active" | "banned"
  ) {
    super(id, userName, password, role);
    this.status = status;
  }

  public override login(password: string): void {
    if (this.status === "banned") {
      console.log("Tài khoản đã bị khóa");
      return;
    }
    super.login(password);
  }
}

// ===== Demo =====
const user1 = new userAcc("U001", "nguyenvana", "123456", "user", "active");
const user2 = new userAcc("U002", "tranthib", "abcdef", "user", "banned");

console.log("---- Kiểm tra user1 ----");
user1.login("123456");
user1.logout();

console.log("---- Kiểm tra user2 ----");
user2.login("abcdef");
user2.logout();
