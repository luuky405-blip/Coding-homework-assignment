
var message = "Hello, JavaScript!";
var age = 20;
var isStudent = true;
var nothing;
var empty = null;

var person = {
    name: "An",
    age: 20
};

var colors = [
    "red",
    "green",
    "blue"
];

var bang = document.getElementById("bangKetQua");


document.getElementById("nutHienThi").onclick = function () {

    bang.innerHTML = "";

    themDong("message", message, message);
    themDong("age", age, age);
    themDong("isStudent", isStudent, isStudent);
    themDong("nothing", nothing, nothing);
    themDong("empty", empty, empty);
    themDong("person", JSON.stringify(person), person);
    themDong("colors", JSON.stringify(colors), colors);

};

function layMau(kieu) {

    if (kieu == "string") {
        return "mauString";
    }

    if (kieu == "number") {
        return "mauNumber";
    }

    if (kieu == "boolean") {
        return "mauBoolean";
    }

    if (kieu == "undefined") {
        return "mauUndefined";
    }

    if (kieu == "object") {
        return "mauObject";
    }

};

function themDong(tenBien, giaTriHienThi, giaTriGoc) {

    var kieu = typeof giaTriGoc;

    var dong = `
        <tr>
            <td>${tenBien}</td>
            <td>${giaTriHienThi}</td>
            <td class="${layMau(kieu)}">${kieu}</td>
        </tr>
    `;

    bang.innerHTML += dong;

};

document.getElementById("nutLamMoi").onclick = function () {

    bang.innerHTML = "";

};