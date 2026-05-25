   let marks = 78;
   if(marks <= 31){ 
    
     console.log("You are pass");
  }
  else{
     console.log("You are fail");
  }


  let mark = 78;
  let result = mark >= 31 ? "You are pass" : "You are fail";
  console.log(result);


  let day = 3;

   switch(day){
     case 1 : 
     console.log("sunday");
     break;

     case 2 : 
     console.log("Monday");
     break;

     case 3 : 
     console.log("Tuesday");
     break;

     default:
         console.log("invalid");
   }


  let date = new  Date();
   console.log(date);
   console.log(date.getFullYear());
   console.log(date.getMonth()+1);



   for(let a = 1; a <=5 ; a++){
    console.log(a);
  }

 
  let x = 1;

  while(x <= 6){
  console.log(x);
  x++;
}
  console.log(x);



  let i = 1;
  do{
  console.log(i);
  i++;
  }while(i < 7);


  for(let a = 1; a<=2; a++){
  for(let b = 1; b<=2; b++){
    console.log("a is " +a ,"b is " +b);
  }
  }

  let subjects = ["hindi","computer","english"];
  console.log(subjects);


   subjects.push("rajasthani");
   console.log(subjects);


  subjects.pop();
  console.log(subjects);


  subjects.shift();
  console.log(subjects);


  subjects.unshift("Jsc Tech");
  console.log(subjects);



  let arr = [1, 2, 3, 4, 5, 6, 7, 8];
  console.log(arr);
  console.log(arr.slice(2,5));


  let q = [11,12,13];
  let r = [14,15,16];
  console.log(q.concat(r));


  let z = [10,20,30,40,50,60];
  console.log(z.includes(70));//false


  let course = ["HTML" , "CSS" , "JS"];
  console.log(course.join("-"));
