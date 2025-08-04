let textarea = document.querySelector('#json_objet')
console.log(textarea)
console.log(textarea.value)

let child1 = document.querySelector(".child1")

let string_btn = document.querySelector('#string')
let num_btn = document.querySelector('#number')
let obj_btn = document.querySelector('#object')
let array_btn = document.querySelector('#array')


string_btn.addEventListener('click', () => {
  console.log('string_btn')
  let string = JSON.stringify(textarea.value);
  console.log(string)
  console.log(typeof (string))

  let box = document.createElement('div');
  box.className = "box";
  box.innerHTML = `<h1>String</h1>${string}`

  child1.append(box)
})

num_btn.addEventListener('click', () => {
  console.log('number_btn')
  let json = JSON.parse(textarea.value);
  let values = Object.values(json);
  let numberRegex = /^\d+$/;
  let box = document.createElement('div');
  box.innerHTML=`<h1>Number</h1>`
  for (let keys in values) {
    if (numberRegex.test(values[keys])) {
      console.log(parseInt(values[keys]))
      console.log(typeof (number))
      box.className = "box";
      box.insertAdjacentHTML("beforeend", `${values[keys]}<br/>`)
    }
  }
  child1.append(box)
})

obj_btn.addEventListener('click', () => {
  console.log('object_btn')
  let object = JSON.parse(textarea.value);
  console.log(object);
  console.log(typeof (object));

  let box = document.createElement('div');
  box.className = "box";
  box.innerHTML = `<h1>Object</h1>${JSON.stringify(object, null, 2)}`;

  child1.append(box)
})
array_btn.addEventListener('click', () => {
  console.log('Array_btn')
  let json = JSON.parse(textarea.value);
  let arr = Object.values(json)
  console.log(arr)
  console.log(typeof (json));
  console.log(typeof (arr));

  let box = document.createElement('div');
  box.className = "box";
  box.innerHTML = `<h1>Array</h1>${arr}`

  child1.append(box)
})