function xuLy() {
    alert("Đã bấm nút");
    let fullName = document.getElementById("fullName").value;
    let studentID = document.getElementById("studentId").value;
    let faculty = document.getElementById("faculty").value;

    let parts = fullName.toLowerCase().split(" ");
    let lastName = parts[parts.length - 1]; 
    let initials = "";
    for (let i = 0; i < parts.length - 1; i++) {
        initials += parts[i][0];
    }
    let email = lastName + initials + "." + studentID.toLowerCase() + "@hvnh.edu.vn"; 

    let coursePeriod = studentID.substring(0, 2);

    let last4 = studentID.slice(-4);
    let sum =0;
    for (let c of last4) {
        if (!isNaN(c)) {
            sum += parseInt(c);
        }
    }

    let output = `Email: ${email} <br>
    Xin chào ${fullName}, bạn là sinh viên khóa ${coursePeriod}, 
    khoa ${faculty}, tổng 4 số cuối trong mã sinh viên là ${sum}`;

    document.getElementById("result").innerHTML = output;
}