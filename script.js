const heading = document.getElementsByClassName('heading');
console.log(heading);

const heading1 = document.getElementById('h1');
console.log(heading1);

const body = document.querySelector('body');
body.append('Hello Baby');

const newDiv = document.createElement('div');
newDiv.innerHTML = "<b>Hello Baby!</b>";
body.append(newDiv);

const para2 = document.getElementById('p2');
para2.remove();

const para1 = document.getElementById('p1');
para1.setAttribute('onclick', 'alert("Hello Baby!")'); 
para1.classList.add('para1');
para1.style.color = 'red';