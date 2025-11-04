//Keeps track of three lists of numbers:
//all numbers the user added (bank)
//odd numbers (odds)
//even numbers (evens)
//Lets the user:
//Add a new number to the bank.
//Sort just one number.
//Sort all numbers.
//Then it re-renders (redraws) the page each time something changes

//State variables store all the data which would be the bank of found numbers
//odds and evens. --↓↓↓↓↓↓↓--

const bank = [];
const odds = [];
const evens = [];

//adding a number to the bank (const bank =[])
// at the end the refresh everything on the screen to show
//----------↓↓↓↓↓↓↓----------

const addToBank = (number) => {
  bank.push(number);
  render();
};

//First define sort and call the parameter number to remove the first
//number the bank which is an array and returns the number that was pulled
//if statement is checking to see if the number is even
//evens.push and odds.push moves the numbers into the const bank =[]
//------↓↓↓↓↓↓↓--------

const sort = () => {
  const number = bank.shift();
  if (number % 2 === 0) {
    evens.push(number);
  } else {
    odds.push(number);
  }
};

//this function defines sortOne which basically just take one
//number out the bank and sort it into even or odd and update the screen
//---------↓↓↓↓------

const sortOne = () => {
  sort();
  render();
};

//this functions defines sortAll which sorts all
// all numbers in the the bank until empty
//------↓↓↓↓↓------

const sortAll = () => {
  while (bank.length) {
    sort();
  }
  render();
};

//making the form where the user interact with inputting the number
//adding buttons for submitting the answers from the input
//----↓↓↓↓↓↓-----

const NumberForm = () => {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
     Add a number to the bank
      <input name ="number" type="number" />
    </label>
    <button type="submit" data-action="add"> Add number</button>
    <button type="submit" data-action="sortOne"> Sort 1</button>
    <button type="submit" data-action="sortAll"> Sort All</button>
    `;

  //$form is the variable that holds the form element from this
  //const $form = document.createElement("form"); $from = <form> on the webpage
  //.addEventListener("submit", ...) is listening for the submit event
  //Basically when the form is submitted do something
  //(event) => { means this function will do something when the submit happens
  //event.preventDefault(); this is preventing the page from reloading
  //const action = event.submitter.dataset.action; means when action happens
  // from the button that was pushed. dataset .action comes from the button
  //-----↓↓↓↓↓↓--------
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    const data = new FormData($form);
    const number = data.get("number");

    //“If the user clicked the Add button,
    // go grab all the info from the form,
    // then get the value from the input named "number".”
    //------↓↓↓↓↓↓-----
    if (action === "add") {
      //this checks if the number variable has a value of null
      // or if the number has a empty array
      //“If number is null OR number is empty, do something.
      //So if the if condition is true, the function just ends there.
      //----↓↓↓↓↓----
      if (number === null || number === "") return;

      //This is calling a function which is going to add the user
      //input number to the bank and the +number just add the converted
      //number to the bank.
      //If the user clicked Add, add the number.
      // If they clicked Sort One, sort one number.
      // If they clicked Sort All, sort them all.”
      addToBank(+number);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
  });

  return $form;
};

const render = () => {
  document.body.innerHTML = ""; // clear everything

  // Add the form back
  document.body.appendChild(NumberForm());

  // Show the number bank
  const bankDiv = document.createElement("div");
  bankDiv.innerHTML = `<h3>Number Bank</h3><p>${bank.join(", ")}</p>`;
  document.body.appendChild(bankDiv);

  // Show odd numbers
  const oddDiv = document.createElement("div");
  oddDiv.innerHTML = `<h3>Odd Numbers</h3><p>${odds.join(", ")}</p>`;
  document.body.appendChild(oddDiv);

  // Show even numbers
  const evenDiv = document.createElement("div");
  evenDiv.innerHTML = `<h3>Even Numbers</h3><p>${evens.join(", ")}</p>`;
  document.body.appendChild(evenDiv);
};

render();
