


const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {
  console.log(xhr.response);
});

// 2 params - type of request, where to send message (URL)
// documentation - https://supersimplebackend.dev/documentation

xhr.open('GET', 'https://supersimplebackend.dev/hello');
xhr.send();







