// 색상
const colors = [
  '#ef5777',
  '#575fcf',
  '#4bcffa',
  '#34e7e4',
  '#0be881',
  '#f53b57',
  '#3c40c6',
  '#0fbcf9',
  '#00d8d6',
  '#05c46b',
  '#ffc048',
  '#ffdd59',
  '#ff5e57',
  '#d2dae2',
  '#485460',
  '#ffa801',
  '#ffd32a',
  '#ff3f34',
];


// 요소 선택
const clock = document.getElementById("time");
const login = document.querySelector("#login");
const login_form = document.getElementById("login_form");
const todo_list = document.getElementById("todo_list");
const greeting = document.getElementById("greeting");
const savedName = localStorage.getItem("login_name");
const savedTodos = JSON.parse(localStorage.getItem("todos"));
const logout = document.getElementById("logout");
const add_todo = document.getElementById("add_todo");
const new_todo = document.getElementById("new_todo");
const apiKey = "479dff224451b6633148498ae3194360";
const weather = document.getElementById("weather");
const todosUl = document.getElementById("todos");

// 시간 업데이트
setInterval(function() {
    const date = new Date();
    const hour = String(date.getHours()).padStart(2, '0');
    date.getHours();
    const minute = String(date.getMinutes()).padStart(2, '0');
    date.getMinutes();
    const second = String(date.getSeconds()).padStart(2, '0');
    date.getSeconds();
    clock.innerText = `${hour}:${minute}:${second}`;
}, 1000);

// 로그인 로직
function handleLogin() {
    const name = document.querySelector("#name").value;
    if (name === '') {
        alert("이름을 입력해주세요.");
    } else {
        alert(`${name}님 환영합니다!`);
        localStorage.setItem("login_name", name);
        greeting.innerText = '안녕하세요, ' + name + '님~!';
        login_form.style.display = 'none';
        todo_list.style.display = 'block';
        logout.style.display = 'block';
    }
}

login.addEventListener("click", handleLogin);

document.querySelector("#name").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        handleLogin();
    }
});


// 페이지 로그인 상태 확인
if (savedName) {
    greeting.innerText = '안녕하세요, ' + savedName + '님~!';
    login_form.style.display = 'none';
    todo_list.style.display = 'block';
    logout.style.display = 'block';
} else {
};
if (savedTodos) {
    savedTodos.forEach(function(todo, index) {
    const li = document.createElement("li");
        todosUl.appendChild(li);
    const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.checked;
    const span = document.createElement("span");
        span.innerText = todo.text;
    if (todo.checked) {
        span.style.textDecoration = "line-through";
}
    checkbox.addEventListener("change", function() {
    if (checkbox.checked) {
        span.style.textDecoration = "line-through";
    } else {
        span.style.textDecoration = "none";
    }
    todos[index].checked = checkbox.checked;
    localStorage.setItem("todos", JSON.stringify(todos));
});
    li.appendChild(checkbox);
    li.appendChild(span);
    const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "✕";
        deleteBtn.addEventListener("click", function() {
    li.remove();
    todos = todos.filter(function(t) { return t.text !== todo.text; });
    localStorage.setItem("todos", JSON.stringify(todos));
});
li.appendChild(deleteBtn);
    }
)};


// 로그아웃 버튼 클릭 이벤트
logout.addEventListener("click", function() {
    localStorage.removeItem("login_name");
    greeting.innerText = '';
    login_form.style.display = 'block';
    todo_list.style.display = 'none';
    logout.style.display = 'none'
});


// todo 입력 이벤트
add_todo.addEventListener("click", function() {
    const todo_text = new_todo.value;
    if (todo_text === '') {
        alert("할 일을 입력해주세요.");
    } else {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        const span = document.createElement("span");
        span.innerText = todo_text;
        checkbox.addEventListener("change", function() {
    if (checkbox.checked) {
        span.style.textDecoration = "line-through";
    } else {
        span.style.textDecoration = "none";
    }
});
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "✕";
        deleteBtn.addEventListener("click", function() {
        li.remove();
        todos = todos.filter(function(t) { return t.text !== todo_text; });
        localStorage.setItem("todos", JSON.stringify(todos));
});
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todosUl.appendChild(li);
        new_todo.value = '';
        todos.push({ text: todo_text, checked: false });
        localStorage.setItem("todos", JSON.stringify(todos));
    }
});

// todo 목록 담기
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// 배경 색상 변경
const random = Math.floor(Math.random() * 18);
let random_2 = Math.floor(Math.random() * 18);
while (random_2 === random) {
    random_2 = Math.floor(Math.random() * 18);
}
const first_color = colors[random];
const second_color = colors[random_2];
document.body.style.background = `linear-gradient(${first_color}, ${second_color})`;

// 날씨 가져오기
navigator.geolocation.getCurrentPosition(function(position) {
    const lat = position.coords.latitude   // 위도
    const long = position.coords.longitude  // 경도
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${apiKey}&units=metric&lang=kr`)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        weather.innerText = `현재 위치의 날씨: ${data.weather[0].description}, 온도: ${data.main.temp}°C`;
        console.log(data);
  });
});