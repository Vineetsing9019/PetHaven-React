// PetHaven has NO backend.
// All data starts from the lists below and is then saved in the browser (localStorage),
// so new animals, requests and users stay there even after a page refresh.
// The same users, animals and requests are in the Spring Boot PetHaven database (pethaven_db).

export const categories = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Fish'];

// Login pattern: name -> name@gmail.com -> name@123
const startUsers = [
  { id: 1, name: 'Vineet', email: 'vineet@gmail.com', password: 'vineet@123', phone: '9876543200', role: 'ROLE_ADMIN' },
  { id: 2, name: 'Amit', email: 'amit@gmail.com', password: 'amit@123', phone: '9876543201', role: 'ROLE_USER' },
  { id: 3, name: 'Priya', email: 'priya@gmail.com', password: 'priya@123', phone: '9876543202', role: 'ROLE_USER' },
  { id: 4, name: 'Sneha', email: 'sneha@gmail.com', password: 'sneha@123', phone: '9876543203', role: 'ROLE_USER' },
  { id: 5, name: 'Rohit', email: 'rohit@gmail.com', password: 'rohit@123', phone: '9876543204', role: 'ROLE_USER' },
  { id: 6, name: 'Pooja', email: 'pooja@gmail.com', password: 'pooja@123', phone: '9876543205', role: 'ROLE_USER' },
  { id: 7, name: 'Karan', email: 'karan@gmail.com', password: 'karan@123', phone: '9876543206', role: 'ROLE_USER' },
  { id: 8, name: 'Neha', email: 'neha@gmail.com', password: 'neha@123', phone: '9876543207', role: 'ROLE_USER' },
  { id: 9, name: 'Suresh', email: 'suresh@gmail.com', password: 'suresh@123', phone: '9876543208', role: 'ROLE_USER' },
  { id: 10, name: 'Anjali', email: 'anjali@gmail.com', password: 'anjali@123', phone: '9876543209', role: 'ROLE_USER' },
];

// status: AVAILABLE / PENDING / ADOPTED
const startAnimals = [
  { id: 1, name: 'Bruno', breed: 'Labrador Retriever', age: 2, gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'bruno.jpg', description: 'Friendly and playful, loves children and long walks.' },
  { id: 2, name: 'Sheru', breed: 'Indian Pariah', age: 3, gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'sheru.jpg', description: 'Healthy street dog, vaccinated and very loyal.' },
  { id: 3, name: 'Daisy', breed: 'Beagle', age: 1, gender: 'Female', category: 'Dog', status: 'PENDING', image: 'daisy.jpg', description: 'Curious and gentle, good with other pets.' },
  { id: 4, name: 'Rocky', breed: 'German Shepherd', age: 4, gender: 'Male', category: 'Dog', status: 'AVAILABLE', image: 'rocky.jpg', description: 'Trained guard dog, calm and obedient.' },
  { id: 5, name: 'Kitty', breed: 'Persian', age: 2, gender: 'Female', category: 'Cat', status: 'ADOPTED', image: 'kitty.jpg', description: 'Quiet indoor cat with a soft long coat.' },
  { id: 6, name: 'Simba', breed: 'Indian Cat', age: 1, gender: 'Male', category: 'Cat', status: 'AVAILABLE', image: 'simba.jpg', description: 'Active kitten, litter trained.' },
  { id: 7, name: 'Mithu', breed: 'Indian Parrot', age: 3, gender: 'Male', category: 'Bird', status: 'AVAILABLE', image: 'mithu.jpg', description: 'Talkative green parrot, can say a few words.' },
  { id: 8, name: 'Snowy', breed: 'Lovebird', age: 1, gender: 'Female', category: 'Bird', status: 'AVAILABLE', image: 'snowy.jpg', description: 'Colourful and cheerful, comes with a cage.' },
  { id: 9, name: 'Bunny', breed: 'Holland Lop', age: 1, gender: 'Female', category: 'Rabbit', status: 'PENDING', image: 'bunny.jpg', description: 'Soft and friendly rabbit, eats vegetables.' },
  { id: 10, name: 'Goldie', breed: 'Goldfish', age: 1, gender: 'Male', category: 'Fish', status: 'AVAILABLE', image: 'goldie.jpg', description: 'Easy to care for, comes with a small tank.' },
];

// status: PENDING / APPROVED / REJECTED
const startRequests = [
  { id: 1, userId: 2, animalId: 3, date: '2026-12-01', status: 'PENDING', message: 'I have a big house with a garden and would love to adopt Daisy.' },
  { id: 2, userId: 3, animalId: 5, date: '2026-11-25', status: 'APPROVED', message: 'I live in a flat and Kitty is perfect for me.' },
  { id: 3, userId: 4, animalId: 7, date: '2026-11-28', status: 'REJECTED', message: 'I want to adopt Mithu for my grandparents.' },
  { id: 4, userId: 5, animalId: 9, date: '2026-12-05', status: 'PENDING', message: 'My children want a rabbit, we will take good care of Bunny.' },
];

const startData = { users: startUsers, animals: startAnimals, requests: startRequests };

// Read a list ("users", "animals" or "requests").
// First time: the start list is copied into localStorage.
export function getList(key) {
  const saved = localStorage.getItem(key);
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem(key, JSON.stringify(startData[key]));
  return startData[key];
}

// Save a whole list back to localStorage
export function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

// Next id = biggest id + 1 (like AUTO_INCREMENT in MySQL)
export function nextId(list) {
  return list.length === 0 ? 1 : Math.max(...list.map(item => item.id)) + 1;
}

// Put the data back to how it started
export function resetData() {
  saveList('users', startUsers);
  saveList('animals', startAnimals);
  saveList('requests', startRequests);
}

// Full path of an animal photo. A new animal can also have a full https:// link.
export function imageUrl(image) {
  if (!image) return import.meta.env.BASE_URL + 'images/no-photo.svg';
  if (image.startsWith('http')) return image;
  return import.meta.env.BASE_URL + 'images/' + image;
}

// Who is logged in (saved by Login.jsx)
export function loggedInUser() {
  const userId = localStorage.getItem('userId');
  if (!userId) return null;
  return {
    id: +userId,
    name: localStorage.getItem('username'),
    role: localStorage.getItem('role'),
  };
}
