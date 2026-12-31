const nameInput = document.getElementById('name');
const passInput = document.getElementById('password');
const formContainer = document.getElementById('form-container');
const message = document.getElementById('message');

const account = JSON.parse(localStorage.getItem('dataAccount')) || [];
if (account.length > 0) {
  window.location.replace('mainPage.html');
}

const validateFormInput = (name, pass) => {
  const nameIn = name.trim();
  const passIn = pass.trim();

  if (!nameIn || !passIn) {
    message.textContent = 'Username and Password should be not empty';
    return false;
  }

  if (passIn.length < 8) {
    message.textContent = 'Password must be at least 8 Characters';
    return false;
  }

  message.textContent = '';
  return true;
};

const createNewAccount = () => {
  const getName = nameInput.value;
  const getPass = passInput.value;

  if (!validateFormInput(getName, getPass)) {
    return;
  }
  const data = {
    username: getName,
    password: getPass
  };
  account.push(data);
  localStorage.setItem('dataAccount', JSON.stringify(account));
  localStorage.setItem('currentUser', data.username);
  message.textContent = 'Account created!';
  window.location.replace('mainPage.html');
};


formContainer.addEventListener('submit', (e) => {
  e.preventDefault();
  createNewAccount();
});


