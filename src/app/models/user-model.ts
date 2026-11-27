export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  avatar: string;
}

export interface UserGL {
  id: number;
  name: string;
  email: string;
  phone: string;
  username: string;
  address: Address;
}

interface Address {
  street: String;
  city: String;
  zipcode: String;
}
