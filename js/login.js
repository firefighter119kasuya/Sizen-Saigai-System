function login() {

    const id =
        document.getElementById("userid").value;

    const password =
        document.getElementById("password").value;

    if (
        id === "admin" &&
        password === "119119"
    ) {

        localStorage.setItem(
            "login",
            "true"
        );

        alert("ログイン成功");

        location.href = "dashboard.html";

    } else {

        alert(
            "ユーザーIDまたはパスワードが違います"
        );

    }

}