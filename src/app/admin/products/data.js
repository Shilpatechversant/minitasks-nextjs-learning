const PRODUCTS = [
  { id: "1", name: "Wireless Mouse", category: "Accessories", price: 29.99, status: "Active" },
  { id: "2", name: "Mechanical Keyboard", category: "Accessories", price: 89.99, status: "Active" },
  { id: "3", name: "USB-C Hub", category: "Accessories", price: 49.99, status: "Active" },
  { id: "4", name: '27" Monitor', category: "Displays", price: 299, status: "Active" },
  { id: "5", name: "Laptop Stand", category: "Furniture", price: 39.99, status: "Active" },
  { id: "6", name: "Webcam HD", category: "Accessories", price: 59.99, status: "Inactive" },
  { id: "7", name: "Desk Lamp", category: "Furniture", price: 24.5, status: "Active" },
  { id: "8", name: "Bluetooth Speaker", category: "Audio", price: 79.99, status: "Active" },
];

export async function getProducts() {
  return PRODUCTS;
}
