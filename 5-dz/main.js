let num = prompt("Введите число");

  num = Number(num);

  switch (num % 2) {
    case 0:{
      alert("четное");
      break
    }
    case 1:{
      alert("нечетное");
      break;
    }
    default:{
      alert("введите только числа");
    }}

