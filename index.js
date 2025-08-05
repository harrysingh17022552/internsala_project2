//all field target value
const sname = document.getElementById("sname");
const sid = document.getElementById("sid");
const semail = document.getElementById("semail");
const scontact = document.getElementById("scontact");

//message section for error and info popup
const serror = document.getElementById("error");

//initially student list is empty
let students = [];
let error = "";

//will be used when edit is done on ay student details
let updating = false;

//regex to check email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//regex to check mobile
const mobileRegex = /^[6-9]\d{9}$/;
//regex to check name
const nameRegex = /^[A-Za-z\s]+$/;

//this function delete the student details by taking its id
const onDelete = (id) => {
  students = students.filter((stud) => stud.id != id);
  sessionStorage.setItem("newStud", JSON.stringify(students));
  addToTable(students);
};

//this function place all the student details to the form fetching from student list or taking from session storage
const onEdit = (id) => {
  const stud = students.filter((stu) => stu.id == id)[0];
  sname.value = stud.name;
  sid.value = stud.id;
  semail.value = stud.email;
  scontact.value = stud.contact;
  serror.style.fontSize = "32px";
  handleMsg("Make Changes here and submit it", "blue");
  updating = true;
};

//this function will be call every time when any operation like insert, delete or update is called it will create row in table for every student in a list
const addToTable = (list) => {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = list
    .map(
      (item, index) => `<tr id='tr/${index}'>
                    <td>${item.name}</td>
                    <td>${item.id}</td>
                    <td>${item.email}</td>
                    <td>${item.contact}</td>
                    <td><i class="icon fas fa-edit" style="color: blue;" onclick="onEdit(${item.id})"></i><i class="icon fas fa-trash-alt" onclick="onDelete(${item.id})" style="color: red;"></i></td>
                </tr>`
    )
    .join("");
};

//when page loads it check whether there is student list in its session storage or not if it is then student list will be updated from session list
const checkdata = JSON.parse(sessionStorage.getItem("newStud"));
if (checkdata && checkdata.length > 0) {
  students = checkdata;
  addToTable(students);
}

//this is related to popup message just to assign msg and color to show to user
const handleMsg = (msg, color) => {
  serror.style.display = "block";
  serror.style.color = color;
  serror.textContent = `${msg} !`;
  setTimeout(() => {
    serror.style.display = "none";
    serror.style.fontSize = "16px";
  }, 3000);
};

//this function submit the student details, and also checks the every condition for the input fields
const onSubmit = () => {
  const name = sname.value;
  let id = students.find((stud) => stud.id == sid.value) ? "exist" : sid.value;
  if (updating) {
    id = sid.value;
    onDelete(id);
    updating = false;
  }
  const email = semail.value;
  const contact = scontact.value;
  if (name.length > 2 && id > 0 && email.length > 2 && contact.length >= 10) {
    if (!emailRegex.test(semail.value)) {
      handleMsg("Invalid email address", "red");
    } else if (!mobileRegex.test(scontact.value)) {
      handleMsg(
        "Invalid mobile number. It should be 10 digits and start with 6-9.",
        "red"
      );
    } else if (!nameRegex.test(sname.value)) {
      handleMsg("Name should not contain numbers or special characters", "red");
    } else {
      const newStudent = {
        name: name,
        id: id,
        email: email,
        contact: contact,
      };
      students.push(newStudent);
      sessionStorage.setItem("newStud", JSON.stringify(students));
      sname.value = "";
      sid.value = null;
      semail.value = "";
      scontact.value = "";
      handleMsg("Successfully added student", "green");
      addToTable(students);
    }
  } else {
    if (id == "exist") {
      error = "Student ID already exist";
      handleMsg(error, "red");
    } else {
      error = `Missing ${
        name.length > 2
          ? id > 0
            ? email.length > 2
              ? contact.length >= 10
                ? ""
                : "Contact"
              : "Email"
            : "ID"
          : "Name"
      } Field`;
      handleMsg(error, "red");
    }
  }
};
