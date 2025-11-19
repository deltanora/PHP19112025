const aEl = document.getElementById('a');
const bEl = document.getElementById('b');
const out = document.getElementById('out');

document.getElementById('mul').addEventListener('click', function (){
   out.innerHTML = Number(aEl.value) * Number(bEl.value);
});

document.getElementById('div').addEventListener('click', function(){
    out.innerHTML = Number(aEl.value) / Number(bEl.value);
});

document.getElementById('add').addEventListener('click', function (){
   out.innerHTML = Number(aEl.value) + Number(bEl.value);
});

document.getElementById('dep').addEventListener('click', function (){
   out.innerHTML = Number(aEl.value) - Number(bEl.value);
});