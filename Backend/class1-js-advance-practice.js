import { membersDetail } from './class1-js-data-practice.js';

class Members {
  constructor(data) {
    this.id = data.id;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.hobbies = [...data.hobbies];
    this.favoriteFoods = {
      breakfast: [...data.favoriteFoods.breakfast],
      lunch: [...data.favoriteFoods.lunch],
      dinner: [...data.favoriteFoods.dinner]
    };
    
    this.pets = [...data.pets];
  }

  get getId() {
    return this.id;
  }

  get getFirstName() {
    return this.firstName;
  }

  get getLastName() {
    return this.lastName;
  } 

  get getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  get getFavoriteFoods() {
    return this.favoriteFoods;
  }

  get getPets() {
    return this.pets;
  }

  get getSummaries(){
    return `${this.firstName} ${this.lastName} has ${this.hobbies.length} hobbies and ${this.pets.length} pets`;
  }

  set setFirstName(name) {        
    this.firstName = name;
  }

  set setLastName(name) {
    this.lastName = name;
  }

  set setPets(pets) {
    this.pets = pets;
  }

  set setFavoriteFoods(favoriteFoods) {
    this.favoriteFoods = favoriteFoods;
  }

  addPet(petType, petName) {
    this.pets.push({ type: petType, name: petName });
  }

  clearPets() {
    if (this.pets.length > 0) {
      this.pets = [];
      console.log("All pets have been removed.");
    } else {
      console.log("No existing pets to remove.");
    } 
    return;
  }

  clearPetsRecursive() {
    if (this.pets.length === 0) {
      console.log("No existing pets to remove anymore");
      return;
    } else {
      this.pets.pop();
      this.clearPetsRecursive();
    }
  }
}

// Create new instances
const membersList = membersDetail.map(member => new Members(member));

// Results:
console.log("Members List:", membersList);
console.log("=== Member Details ===");
for (const member of membersList) {
  console.log(`ID: ${member.getId}`);
  console.log(`Name: ${member.getFullName}`);

  console.log(`Hobbies: [${member.hobbies.join(", ")}]`);
  console.log(`Has Hobbies: ${member.hobbies.length > 0 ? "True" : "False"}`);

  console.log(`Favorite Foods: { Breakfast: [${member.getFavoriteFoods.breakfast?.join(", ") || "None"}], Lunch: [${member.getFavoriteFoods.lunch?.join(", ") || "None"}], Dinner: [${member.getFavoriteFoods.dinner?.join(", ") || "None"}] }`);
  console.log(`Pets: [${member.getPets.map(pet => `${pet.name} (${pet.type})`).join(", ")}]`);
  console.log("---");
}

// Add pets to a member
membersList[0].addPet("Parrot", "Polly");
console.log(`After adding a pet to ${membersList[0].getFullName}:`);
console.log(`Pets: [${membersList[0].getPets.map(pet => `${pet.name} (${pet.type})`).join(", ")}]`);
console.log("---");


// Clear pets for a member
// Regular methods
console.log("Regular Methods:");

membersList[3].clearPets();
console.log(`After clearing pets for ${membersList[3].getFullName}:`);
console.log(`Pets: [${membersList[3].getPets.map(pet => `${pet.name} (${pet.type})`).join(", ")}]`);
console.log("");

membersList[2].clearPets();
console.log(`After clearing pets for ${membersList[2].getFullName}:`);
console.log(`Pets: [${membersList[2].getPets.map(pet => `${pet.name} (${pet.type})`).join(", ")}]`);
console.log("---");

// Recursive methods
console.log("Recursive Methods:");
membersList[1].clearPetsRecursive();
console.log(`After clearing pets for ${membersList[1].getFullName}:`);
console.log(`Pets: [${membersList[1].getPets.map(pet => `${pet.name} (${pet.type})`).join(", ")}]`);
console.log("---");

// Summaries
for (const member of membersList) {
  console.log(member.getSummaries);
}

